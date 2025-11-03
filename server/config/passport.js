const GoogleStrategy = require('passport-google-oauth20').Strategy;
const FacebookStrategy = require('passport-facebook').Strategy;
const TwitterStrategy = require('passport-twitter').Strategy;
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const User = require('../models/User');

module.exports = (passport) => {
  // JWT Strategy
  passport.use(new JwtStrategy({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: process.env.JWT_SECRET
  }, async (payload, done) => {
    try {
      const user = await User.findById(payload.userId);
      if (user && user.isActive) {
        return done(null, user);
      }
      return done(null, false);
    } catch (error) {
      return done(error, false);
    }
  }));

  // Google OAuth Strategy
  passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/api/auth/google/callback"
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user exists with Google ID
      let user = await User.findOne({ 'socialAccounts.google.id': profile.id });
      
      if (user) {
        // Update last login
        user.lastLogin = Date.now();
        await user.save();
        return done(null, user);
      }

      // Check if user exists with same email
      user = await User.findOne({ email: profile.emails[0].value });
      
      if (user) {
        // Link Google account to existing user
        user.socialAccounts.google = {
          id: profile.id,
          email: profile.emails[0].value
        };
        user.lastLogin = Date.now();
        await user.save();
        return done(null, user);
      }

      // Create new user
      user = new User({
        name: profile.displayName,
        email: profile.emails[0].value,
        avatar: profile.photos[0]?.value || '',
        socialAccounts: {
          google: {
            id: profile.id,
            email: profile.emails[0].value
          }
        }
      });

      await user.save();
      return done(null, user);
    } catch (error) {
      return done(error, null);
    }
  }));

  // Facebook Strategy
  passport.use(new FacebookStrategy({
    clientID: process.env.FACEBOOK_APP_ID,
    clientSecret: process.env.FACEBOOK_APP_SECRET,
    callbackURL: "/api/auth/facebook/callback",
    profileFields: ['id', 'displayName', 'email', 'photos']
  }, async (accessToken, refreshToken, profile, done) => {
    try {
      // Check if user exists with Facebook ID
      let user = await User.findOne({ 'socialAccounts.facebook.id': profile.id });
      
      if (user) {
        user.lastLogin = Date.now();
        await user.save();
        return done(null, user);
      }

      const email = profile.emails?.[0]?.value;
      if (email) {
        // Check if user exists with same email
        user = await User.findOne({ email });
        
        if (user) {
          // Link Facebook account to existing user
          user.socialAccounts.facebook = {
            id: profile.id,
            email
          };
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }
      }

      // Create new user
      user = new User({
        name: profile.displayName,
        email: email || `facebook_${profile.id}@temp.com`,
        avatar: profile.photos[0]?.value || '',
        socialAccounts: {
          facebook: {
            id: profile.id,
            email
          }
        }
      });

      await user.save();
      return done(null, user);
    } catch (error) {
      return done(error, null);
    }
  }));

  // Twitter Strategy
  passport.use(new TwitterStrategy({
    consumerKey: process.env.TWITTER_API_KEY,
    consumerSecret: process.env.TWITTER_API_SECRET,
    callbackURL: "/api/auth/twitter/callback"
  }, async (token, tokenSecret, profile, done) => {
    try {
      // Check if user exists with Twitter ID
      let user = await User.findOne({ 'socialAccounts.twitter.id': profile.id });
      
      if (user) {
        user.lastLogin = Date.now();
        await user.save();
        return done(null, user);
      }

      const email = profile.emails?.[0]?.value;
      if (email) {
        // Check if user exists with same email
        user = await User.findOne({ email });
        
        if (user) {
          // Link Twitter account to existing user
          user.socialAccounts.twitter = {
            id: profile.id,
            username: profile.username
          };
          user.lastLogin = Date.now();
          await user.save();
          return done(null, user);
        }
      }

      // Create new user
      user = new User({
        name: profile.displayName || profile.username,
        email: email || `twitter_${profile.id}@temp.com`,
        avatar: profile.photos[0]?.value || '',
        socialAccounts: {
          twitter: {
            id: profile.id,
            username: profile.username
          }
        }
      });

      await user.save();
      return done(null, user);
    } catch (error) {
      return done(error, null);
    }
  }));
};