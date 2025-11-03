const express = require('express');
const passport = require('passport');
const { body, validationResult, query } = require('express-validator');
const News = require('../models/News');
const User = require('../models/User');
const Analytics = require('../models/Analytics');

const router = express.Router();

// Middleware to check admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({ message: 'Admin access required' });
};

// Get published news (public)
router.get('/', [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 }),
  query('category').optional().isString(),
  query('search').optional().isString()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    
    let query = { status: 'published' };
    
    // Add category filter
    if (req.query.category && req.query.category !== 'all') {
      query.category = req.query.category;
    }
    
    // Add search filter
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    const news = await News.find(query)
      .populate('author', 'name avatar')
      .select('-content -contentEnglish') // Exclude full content for list view
      .sort({ publishedAt: -1, priority: -1 })
      .skip(skip)
      .limit(limit);

    const total = await News.countDocuments(query);

    res.json({
      news,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        hasNext: skip + limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get news error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single news article by slug or ID
router.get('/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params;
    
    let news;
    if (identifier.match(/^[0-9a-fA-F]{24}$/)) {
      // MongoDB ObjectId
      news = await News.findById(identifier);
    } else {
      // Slug
      news = await News.findOne({ 'seo.slug': identifier, status: 'published' });
    }

    if (!news) {
      return res.status(404).json({ message: 'News article not found' });
    }

    // Increment view count
    news.views += 1;
    await news.save();

    // Populate author details
    await news.populate('author', 'name avatar email');

    res.json({ news });
  } catch (error) {
    console.error('Get news by ID error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get trending news (most viewed in last 7 days)
router.get('/trending/articles', async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    
    const news = await News.find({
      status: 'published',
      publishedAt: { $gte: sevenDaysAgo }
    })
    .populate('author', 'name avatar')
    .select('-content -contentEnglish')
    .sort({ views: -1, 'shares.total': -1 })
    .limit(10);

    res.json({ news });
  } catch (error) {
    console.error('Get trending news error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create news (admin only)
router.post('/', 
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  [
    body('title').trim().isLength({ min: 5 }).withMessage('Title must be at least 5 characters'),
    body('content').trim().isLength({ min: 50 }).withMessage('Content must be at least 50 characters'),
    body('summary').trim().isLength({ min: 10, max: 500 }).withMessage('Summary must be between 10-500 characters'),
    body('category').isIn([
      'breaking', 'politics', 'sports', 'entertainment', 
      'business', 'technology', 'health', 'education',
      'weather', 'local', 'international', 'other'
    ]).withMessage('Invalid category')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const newsData = {
        ...req.body,
        author: req.user._id,
        authorName: req.user.name
      };

      const news = new News(newsData);
      await news.save();

      res.status(201).json({
        message: 'News created successfully',
        news
      });
    } catch (error) {
      console.error('Create news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Update news (admin only)
router.put('/:id',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const news = await News.findByIdAndUpdate(
        req.params.id,
        { $set: req.body },
        { new: true, runValidators: true }
      );

      if (!news) {
        return res.status(404).json({ message: 'News article not found' });
      }

      res.json({
        message: 'News updated successfully',
        news
      });
    } catch (error) {
      console.error('Update news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Delete news (admin only)
router.delete('/:id',
  passport.authenticate('jwt', { session: false }),
  isAdmin,
  async (req, res) => {
    try {
      const news = await News.findByIdAndDelete(req.params.id);

      if (!news) {
        return res.status(404).json({ message: 'News article not found' });
      }

      res.json({ message: 'News deleted successfully' });
    } catch (error) {
      console.error('Delete news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Like/Unlike news
router.post('/:id/like',
  passport.authenticate('jwt', { session: false }),
  async (req, res) => {
    try {
      const news = await News.findById(req.params.id);
      
      if (!news) {
        return res.status(404).json({ message: 'News article not found' });
      }

      const existingLike = news.likes.find(
        like => like.user.toString() === req.user._id.toString()
      );

      if (existingLike) {
        // Unlike
        news.likes = news.likes.filter(
          like => like.user.toString() !== req.user._id.toString()
        );
      } else {
        // Like
        news.likes.push({ user: req.user._id });
      }

      await news.save();

      res.json({
        message: existingLike ? 'News unliked' : 'News liked',
        likesCount: news.likes.length,
        isLiked: !existingLike
      });
    } catch (error) {
      console.error('Like news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Track social media share
router.post('/:id/share',
  [body('platform').isIn(['facebook', 'twitter', 'whatsapp', 'instagram'])],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { platform } = req.body;
      const news = await News.findById(req.params.id);

      if (!news) {
        return res.status(404).json({ message: 'News article not found' });
      }

      // Increment share count
      news.shares[platform] += 1;
      news.shares.total += 1;
      
      await news.save();

      res.json({
        message: 'Share tracked successfully',
        shares: news.shares
      });
    } catch (error) {
      console.error('Track share error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

// Submit news (public users)
router.post('/submit',
  [
    body('title').trim().isLength({ min: 5 }),
    body('content').trim().isLength({ min: 50 }),
    body('submittedBy.name').trim().isLength({ min: 2 }),
    body('submittedBy.email').isEmail(),
    body('submittedBy.phone').optional().isMobilePhone()
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const newsData = {
        ...req.body,
        status: 'pending_review',
        isSubmission: true,
        submissionData: {
          submittedBy: req.body.submittedBy,
          submittedAt: Date.now()
        },
        author: null, // Will be assigned by admin
        authorName: 'User Submission'
      };

      const news = new News(newsData);
      await news.save();

      res.status(201).json({
        message: 'News submitted successfully. It will be reviewed by our team.',
        submissionId: news._id
      });
    } catch (error) {
      console.error('Submit news error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;