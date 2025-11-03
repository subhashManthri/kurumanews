const express = require('express');
const passport = require('passport');
const News = require('../models/News');
const User = require('../models/User');
const Comment = require('../models/Comment');
const Analytics = require('../models/Analytics');

const router = express.Router();

// Middleware to check admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Admin access required' });
};

// Get dashboard statistics
router.get('/stats',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

      // Count statistics
      const totalNews = await News.countDocuments();
      const publishedNews = await News.countDocuments({ status: 'published' });
      const pendingNews = await News.countDocuments({ status: 'pending_review' });
      const totalUsers = await User.countDocuments();
      const totalComments = await Comment.countDocuments();
      
      // Monthly stats
      const monthlyNews = await News.countDocuments({
        createdAt: { $gte: startOfMonth }
      });
      
      const monthlyUsers = await User.countDocuments({
        createdAt: { $gte: startOfMonth }
      });

      // Views statistics
      const totalViews = await News.aggregate([
        { $group: { _id: null, total: { $sum: '$views' } } }
      ]);

      // Top categories
      const topCategories = await News.aggregate([
        { $match: { status: 'published' } },
        { $group: { _id: '$category', count: { $sum: 1 }, views: { $sum: '$views' } } },
        { $sort: { count: -1 } },
        { $limit: 5 }
      ]);

      // Recent submissions
      const recentSubmissions = await News.find({ isSubmission: true, status: 'pending_review' })
        .sort({ createdAt: -1 })
        .limit(10)
        .select('title submissionData.submittedBy createdAt');

      res.json({
        overview: {
          totalNews,
          publishedNews,
          pendingNews,
          totalUsers,
          totalComments,
          monthlyNews,
          monthlyUsers,
          totalViews: totalViews[0]?.total || 0
        },
        topCategories,
        recentSubmissions
      });
    } catch (error) {
      console.error('Get admin stats error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get all news with admin details
router.get('/news',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;
      const status = req.query.status;
      const category = req.query.category;
      
      let query = {};
      if (status) query.status = status;
      if (category) query.category = category;

      const news = await News.find(query)
        .populate('author', 'name email')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      const total = await News.countDocuments(query);

      res.json({
        news,
        pagination: {
          current: page,
          total: Math.ceil(total / limit),
          hasNext: (page * limit) < total,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      console.error('Get admin news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Approve submitted news
router.patch('/news/:id/approve',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const news = await News.findById(req.params.id);
      
      if (!news) {
        return res.status(404).json({ message: 'News not found' });
      }

      news.status = 'published';
      news.author = req.user._id;
      news.authorName = req.user.name;
      news.publishedAt = new Date();
      
      await news.save();

      res.json({
        message: 'News approved and published',
        news
      });
    } catch (error) {
      console.error('Approve news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Reject submitted news
router.patch('/news/:id/reject',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const { reason } = req.body;
      
      const news = await News.findByIdAndUpdate(
        req.params.id,
        { 
          status: 'archived',
          'submissionData.moderationNotes': reason || 'Rejected by moderator'
        },
        { new: true }
      );

      if (!news) {
        return res.status(404).json({ message: 'News not found' });
      }

      res.json({
        message: 'News rejected',
        news
      });
    } catch (error) {
      console.error('Reject news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get all users
router.get('/users',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 20;
      
      const users = await User.find()
        .select('-password')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit);

      const total = await User.countDocuments();

      res.json({
        users,
        pagination: {
          current: page,
          total: Math.ceil(total / limit),
          hasNext: (page * limit) < total,
          hasPrev: page > 1
        }
      });
    } catch (error) {
      console.error('Get users error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Toggle user active status
router.patch('/users/:id/toggle-status',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const user = await User.findById(req.params.id);
      
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      if (user.role === 'admin' && req.user._id.toString() !== user._id.toString()) {
        return res.status(403).json({ message: 'Cannot modify another admin' });
      }

      user.isActive = !user.isActive;
      await user.save();

      res.json({
        message: `User ${user.isActive ? 'activated' : 'deactivated'}`,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          isActive: user.isActive
        }
      });
    } catch (error) {
      console.error('Toggle user status error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Get reported comments
router.get('/comments/reported',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const comments = await Comment.find({ isReported: true })
        .populate('author', 'name email')
        .populate('newsId', 'title')
        .sort({ createdAt: -1 });

      res.json({ comments });
    } catch (error) {
      console.error('Get reported comments error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Moderate comment (approve/reject)
router.patch('/comments/:id/moderate',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const { action, moderationNotes } = req.body; // action: 'approve' or 'delete'
      
      const comment = await Comment.findById(req.params.id);
      
      if (!comment) {
        return res.status(404).json({ message: 'Comment not found' });
      }

      if (action === 'approve') {
        comment.isReported = false;
        comment.isApproved = true;
        comment.moderationNotes = moderationNotes;
        await comment.save();
        
        res.json({ message: 'Comment approved', comment });
      } else if (action === 'delete') {
        await Comment.findByIdAndDelete(req.params.id);
        res.json({ message: 'Comment deleted' });
      } else {
        res.status(400).json({ message: 'Invalid action' });
      }
    } catch (error) {
      console.error('Moderate comment error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;