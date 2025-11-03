const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    index: true
  },
  pageViews: {
    total: {
      type: Number,
      default: 0
    },
    unique: {
      type: Number,
      default: 0
    },
    mobile: {
      type: Number,
      default: 0
    },
    desktop: {
      type: Number,
      default: 0
    },
    tablet: {
      type: Number,
      default: 0
    }
  },
  visitors: {
    total: {
      type: Number,
      default: 0
    },
    new: {
      type: Number,
      default: 0
    },
    returning: {
      type: Number,
      default: 0
    }
  },
  topPages: [{
    url: String,
    title: String,
    views: Number
  }],
  referrers: [{
    source: String,
    visits: Number
  }],
  socialShares: {
    facebook: {
      type: Number,
      default: 0
    },
    twitter: {
      type: Number,
      default: 0
    },
    whatsapp: {
      type: Number,
      default: 0
    },
    instagram: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      default: 0
    }
  },
  userEngagement: {
    comments: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    },
    averageTimeOnSite: {
      type: Number,
      default: 0
    },
    bounceRate: {
      type: Number,
      default: 0
    }
  },
  categories: [{
    name: String,
    views: Number,
    shares: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

analyticsSchema.index({ date: -1 });

module.exports = mongoose.model('Analytics', analyticsSchema);