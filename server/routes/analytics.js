const express = require('express');
const Analytics = require('../models/Analytics');
const News = require('../models/News');
const User = require('../models/User');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const router = express.Router();

// Track page view
router.post('/page-view', async (req, res) => {
  try {
    const { page, referrer, userAgent, sessionId, newsId } = req.body;
    
    const analyticsData = {
      page,
      referrer: referrer || null,
      userAgent: userAgent || req.get('User-Agent'),
      sessionId: sessionId || null,
      newsId: newsId || null,
      timestamp: new Date(),
      ip: req.ip || req.connection.remoteAddress
    };

    // If user is logged in, associate with user
    if (req.user && req.user.id) {
      analyticsData.userId = req.user.id;
    }

    const analytics = new Analytics(analyticsData);
    await analytics.save();

    // If it's a news page view, increment news views
    if (newsId) {
      await News.findByIdAndUpdate(newsId, { $inc: { views: 1 } });
    }

    res.json({ success: true, message: 'Page view tracked' });
  } catch (error) {
    console.error('Analytics tracking error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error tracking page view' 
    });
  }
});

// Track user interaction
router.post('/interaction', async (req, res) => {
  try {
    const { type, targetId, metadata } = req.body;
    
    const analyticsData = {
      page: 'interaction',
      userAgent: req.get('User-Agent'),
      timestamp: new Date(),
      ip: req.ip || req.connection.remoteAddress,
      metadata: {
        interactionType: type,
        targetId,
        ...metadata
      }
    };

    if (req.user && req.user.id) {
      analyticsData.userId = req.user.id;
    }

    const analytics = new Analytics(analyticsData);
    await analytics.save();

    res.json({ success: true, message: 'Interaction tracked' });
  } catch (error) {
    console.error('Interaction tracking error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error tracking interaction' 
    });
  }
});

// Get analytics dashboard data (Admin only)
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const { period = '7d' } = req.query;
    
    let startDate = new Date();
    switch (period) {
      case '1d':
        startDate.setDate(startDate.getDate() - 1);
        break;
      case '7d':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case '30d':
        startDate.setDate(startDate.getDate() - 30);
        break;
      case '90d':
        startDate.setDate(startDate.getDate() - 90);
        break;
      default:
        startDate.setDate(startDate.getDate() - 7);
    }

    // Page views over time
    const pageViews = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            date: { $dateToString: { format: "%Y-%m-%d", date: "$timestamp" } },
            page: "$page"
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { "_id.date": 1 }
      }
    ]);

    // Top pages
    const topPages = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: "$page",
          views: { $sum: 1 },
          uniqueUsers: { $addToSet: "$userId" }
        }
      },
      {
        $project: {
          page: "$_id",
          views: 1,
          uniqueUsers: { $size: "$uniqueUsers" }
        }
      },
      {
        $sort: { views: -1 }
      },
      {
        $limit: 10
      }
    ]);

    // User statistics
    const totalUsers = await User.countDocuments({ isActive: true });
    const newUsers = await User.countDocuments({
      createdAt: { $gte: startDate },
      isActive: true
    });

    // News statistics
    const totalNews = await News.countDocuments({ status: 'published' });
    const newNews = await News.countDocuments({
      createdAt: { $gte: startDate },
      status: 'published'
    });

    // Top news articles
    const topNews = await News.find({ status: 'published' })
      .sort({ views: -1 })
      .limit(10)
      .select('title slug views category createdAt');

    // Device and browser analytics
    const deviceStats = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: {
            $cond: {
              if: { $regexMatch: { input: "$userAgent", regex: /Mobile|Android|iPhone/i } },
              then: "Mobile",
              else: "Desktop"
            }
          },
          count: { $sum: 1 }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        pageViews,
        topPages,
        statistics: {
          totalUsers,
          newUsers,
          totalNews,
          newNews
        },
        topNews,
        deviceStats
      }
    });
  } catch (error) {
    console.error('Analytics dashboard error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching analytics data' 
    });
  }
});

// Get real-time analytics (Admin only)
router.get('/realtime', adminAuth, async (req, res) => {
  try {
    const last24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    // Active users in last 24 hours
    const activeUsers = await Analytics.distinct('userId', {
      timestamp: { $gte: last24Hours },
      userId: { $ne: null }
    });

    // Page views in last hour
    const lastHour = new Date(Date.now() - 60 * 60 * 1000);
    const recentViews = await Analytics.countDocuments({
      timestamp: { $gte: lastHour }
    });

    // Current top pages
    const currentTopPages = await Analytics.aggregate([
      {
        $match: {
          timestamp: { $gte: last24Hours }
        }
      },
      {
        $group: {
          _id: "$page",
          views: { $sum: 1 }
        }
      },
      {
        $sort: { views: -1 }
      },
      {
        $limit: 5
      }
    ]);

    res.json({
      success: true,
      data: {
        activeUsers: activeUsers.length,
        recentViews,
        currentTopPages
      }
    });
  } catch (error) {
    console.error('Real-time analytics error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching real-time analytics' 
    });
  }
});

// Export analytics data (Admin only)
router.get('/export', adminAuth, async (req, res) => {
  try {
    const { startDate, endDate, format = 'json' } = req.query;
    
    const query = {};
    if (startDate && endDate) {
      query.timestamp = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const analytics = await Analytics.find(query)
      .populate('userId', 'name email')
      .populate('newsId', 'title slug')
      .sort({ timestamp: -1 });

    if (format === 'csv') {
      // Convert to CSV format
      const csvData = analytics.map(item => ({
        timestamp: item.timestamp,
        page: item.page,
        userId: item.userId ? item.userId._id : '',
        userName: item.userId ? item.userId.name : '',
        newsId: item.newsId ? item.newsId._id : '',
        newsTitle: item.newsId ? item.newsId.title : '',
        referrer: item.referrer,
        userAgent: item.userAgent,
        ip: item.ip
      }));

      res.setHeader('Content-Type', 'text/csv');
      res.setHeader('Content-Disposition', 'attachment; filename=analytics.csv');
      
      // Simple CSV conversion (in production, use a proper CSV library)
      const csv = [
        Object.keys(csvData[0]).join(','),
        ...csvData.map(row => Object.values(row).join(','))
      ].join('\n');
      
      res.send(csv);
    } else {
      res.json({
        success: true,
        data: analytics
      });
    }
  } catch (error) {
    console.error('Analytics export error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error exporting analytics data' 
    });
  }
});

module.exports = router;