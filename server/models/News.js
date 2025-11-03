const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  titleEnglish: {
    type: String,
    trim: true
  },
  content: {
    type: String,
    required: true
  },
  contentEnglish: {
    type: String
  },
  summary: {
    type: String,
    required: true,
    maxLength: 500
  },
  category: {
    type: String,
    required: true,
    enum: [
      'breaking', 'politics', 'sports', 'entertainment', 
      'business', 'technology', 'health', 'education',
      'weather', 'local', 'international', 'other'
    ]
  },
  tags: [{
    type: String,
    trim: true
  }],
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  authorName: {
    type: String,
    required: true
  },
  media: {
    images: [{
      url: String,
      caption: String,
      captionEnglish: String,
      alt: String,
      thumbnail: String
    }],
    videos: [{
      url: String,
      thumbnail: String,
      caption: String,
      captionEnglish: String,
      duration: Number,
      size: Number
    }],
    newspaperClippings: [{
      url: String,
      caption: String,
      captionEnglish: String,
      newspaper: String,
      date: Date,
      thumbnail: String
    }]
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived', 'pending_review'],
    default: 'draft'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'breaking'],
    default: 'medium'
  },
  location: {
    city: String,
    state: String,
    country: {
      type: String,
      default: 'India'
    },
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  publishedAt: {
    type: Date
  },
  scheduledAt: {
    type: Date
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  shares: {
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
  seo: {
    metaTitle: String,
    metaDescription: String,
    keywords: [String],
    slug: {
      type: String,
      unique: true,
      sparse: true
    }
  },
  isSubmission: {
    type: Boolean,
    default: false
  },
  submissionData: {
    submittedBy: {
      name: String,
      email: String,
      phone: String
    },
    submittedAt: Date,
    moderationNotes: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Indexes for better query performance
newsSchema.index({ status: 1, publishedAt: -1 });
newsSchema.index({ category: 1, publishedAt: -1 });
newsSchema.index({ tags: 1 });
newsSchema.index({ 'seo.slug': 1 });
newsSchema.index({ title: 'text', content: 'text' });

// Pre-save middleware
newsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Generate slug if not provided
  if (!this.seo.slug && this.title) {
    this.seo.slug = this.title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/\s+/g, '-') // Replace spaces with hyphens
      .trim();
  }
  
  // Set publishedAt when status changes to published
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  
  next();
});

module.exports = mongoose.model('News', newsSchema);