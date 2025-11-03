const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  avatar: {
    type: String,
    default: ''
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  socialAccounts: {
    google: {
      id: String,
      email: String
    },
    facebook: {
      id: String,
      email: String
    },
    twitter: {
      id: String,
      username: String
    },
    instagram: {
      id: String,
      username: String
    }
  },
  preferences: {
    language: {
      type: String,
      default: 'te' // Telugu
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      comments: {
        type: Boolean,
        default: true
      }
    }
  },
  lastLogin: {
    type: Date,
    default: Date.now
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

userSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('User', userSchema);