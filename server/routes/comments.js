const express = require('express');
const passport = require('passport');
const { body, validationResult, query } = require('express-validator');
const Comment = require('../models/Comment');
const News = require('../models/News');

const router = express.Router();

// Get comments for a news article
router.get('/:newsId', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { newsId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Verify news exists
    const news = await News.findById(newsId);
    if (!news) {
      return res.status(404).json({ message: 'News article not found' });
    }

    // Get top-level comments (not replies)
    const comments = await Comment.find({
      newsId,
      parentComment: null,
      isApproved: true
    })
    .populate('author', 'name avatar')
    .populate({
      path: 'replies',
      populate: {
        path: 'author',
        select: 'name avatar'
      },
      match: { isApproved: true }
    })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

    const total = await Comment.countDocuments({
      newsId,
      parentComment: null,
      isApproved: true
    });

    res.json({
      comments,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        hasNext: skip + limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add comment
router.post('/:newsId',
  passport.authenticate('jwt', { session: false }),
  [
    body('content').trim().isLength({ min: 1, max: 1000 }).withMessage('Comment must be 1-1000 characters'),
    body('parentComment').optional().isMongoId()
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { newsId } = req.params;
      const { content, parentComment } = req.body;

      // Verify news exists
      const news = await News.findById(newsId);
      if (!news) {
        return res.status(404).json({ message: 'News article not found' });
      }

      // If replying to a comment, verify parent exists
      if (parentComment) {
        const parent = await Comment.findById(parentComment);
        if (!parent || parent.newsId.toString() !== newsId) {
          return res.status(400).json({ message: 'Invalid parent comment' });
        }
      }

      const comment = new Comment({
        content,
        author: req.user._id,
        newsId,
        parentComment: parentComment || null,
        isApproved: true // Auto-approve for now, can add moderation later
      });

      await comment.save();

      // If this is a reply, add it to parent's replies array
      if (parentComment) {
        await Comment.findByIdAndUpdate(
          parentComment,
          { $push: { replies: comment._id } }
        );
      }

      // Populate author details
      await comment.populate('author', 'name avatar');

      res.status(201).json({
        message: 'Comment added successfully',
        comment
      });
    } catch (error) {
      console.error('Add comment error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Like/Unlike comment
router.post('/:commentId/like',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const comment = await Comment.findById(req.params.commentId);
      
      if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
      }

      const existingLike = comment.likes.find(
        like => like.user.toString() === req.user._id.toString()
      );

      if (existingLike) {
        // Unlike
        comment.likes = comment.likes.filter(
          like => like.user.toString() !== req.user._id.toString()
        );
      } else {
        // Like
        comment.likes.push({ user: req.user._id });
      }

      await comment.save();

      res.json({
        message: existingLike ? 'Comment unliked' : 'Comment liked',
        likesCount: comment.likes.length,
        isLiked: !existingLike
      });
    } catch (error) {
      console.error('Like comment error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Report comment
router.post('/:commentId/report',
  passport.authenticate('jwt', { session: false }),
  [
    body('reason').isIn(['spam', 'inappropriate', 'harassment', 'hate_speech', 'other']),
    body('description').optional().isLength({ max: 500 })
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { reason, description } = req.body;
      const comment = await Comment.findById(req.params.commentId);

      if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
      }

      // Check if user already reported this comment
      const existingReport = comment.reports.find(
        report => report.user.toString() === req.user._id.toString()
      );

      if (existingReport) {
        return res.status(400).json({ message: 'You have already reported this comment' });
      }

      comment.reports.push({
        user: req.user._id,
        reason,
        description
      });

      comment.isReported = true;
      await comment.save();

      res.json({ message: 'Comment reported successfully' });
    } catch (error) {
      console.error('Report comment error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Delete comment (author or admin only)
router.delete('/:commentId',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const comment = await Comment.findById(req.params.commentId);

      if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
      }

      // Check if user is the author or admin
      if (comment.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to delete this comment' });
      }

      // Remove from parent's replies if it's a reply
      if (comment.parentComment) {
        await Comment.findByIdAndUpdate(
          comment.parentComment,
          { $pull: { replies: comment._id } }
        );
      }

      // Delete all replies to this comment
      await Comment.deleteMany({ parentComment: comment._id });

      await Comment.findByIdAndDelete(req.params.commentId);

      res.json({ message: 'Comment deleted successfully' });
    } catch (error) {
      console.error('Delete comment error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;