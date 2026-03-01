import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';
import Admin from '../models/admin.model.js';

// Middleware to verify JWT token and enforce one-time login
export const isAuthenticated = async (req, res, next) => {
   try {
      // Get token from cookies or Authorization header
      let token = req.cookies?.token || req.header('Authorization')?.replace('Bearer ', '');

      if (!token) {
         return res.status(401).json({
            success: false,
            message: 'Authentication required. Please login.'
         });
      }

      // Verify token
      let decoded;
      try {
         decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
      } catch (err) {
         return res.status(401).json({
            success: false,
            message: 'Invalid or expired token. Please login again.'
         });
      }

      // Find user and check if token matches (one-time login check)
      const user = await User.findById(decoded._id).select('+accessToken');

      if (!user) {
         return res.status(401).json({
            success: false,
            message: 'User not found. Please login again.'
         });
      }

      // Verify token matches stored token (prevents multiple sessions)
      if (user.accessToken !== token) {
         return res.status(401).json({
            success: false,
            message: 'Session expired. You have logged in from another device.'
         });
      }

      // Attach user to request
      req.user = user;
      req.token = token;
      next();
   } catch (err) {
      console.error('Authentication error:', err);
      return res.status(500).json({
         success: false,
         message: 'Authentication failed. Please try again.'
      });
   }
};

// Alias for consistency with route definitions
export const isAuthenticatedUser = async (req, res) => {
   try {
      // User is already authenticated by isAuthenticated middleware
      const user = await User.findById(req.user._id);

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      res.status(200).json({
         success: true,
         user: user
      });
   } catch (error) {
      console.error('Get user error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch user details'
      });
   }
};

// Middleware to verify admin JWT token and enforce one-time login
export const isAuthenticatedAdmin = async (req, res, next) => {
   try {
      // Get token from cookies or Authorization header (adminToken for admin)
      let token = req.cookies?.adminToken || req.header('Authorization')?.replace('Bearer ', '');

      if (!token) {
         return res.status(401).json({
            success: false,
            message: 'Admin authentication required. Please login.'
         });
      }

      // Verify token
      let decoded;
      try {
         decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
      } catch (err) {
         return res.status(401).json({
            success: false,
            message: 'Invalid or expired admin token. Please login again.'
         });
      }

      // Find admin and check if token matches (one-time login check)
      const admin = await Admin.findById(decoded._id).select('+accessToken');

      if (!admin) {
         return res.status(401).json({
            success: false,
            message: 'Admin not found. Please login again.'
         });
      }

      // Verify token matches stored token (prevents multiple sessions)
      if (admin.accessToken !== token) {
         return res.status(401).json({
            success: false,
            message: 'Admin session expired. You have logged in from another device.'
         });
      }

      // Attach admin to request
      req.admin = admin;
      req.token = token;
      next();
   } catch (err) {
      console.error('Admin authentication error:', err);
      return res.status(500).json({
         success: false,
         message: 'Admin authentication failed. Please try again.'
      });
   }
};

// Optional authentication middleware - allows both authenticated and guest users
export const optionalAuth = async (req, res, next) => {
   try {
      // Get token from cookies or Authorization header
      let token = req.cookies?.token || req.header('Authorization')?.replace('Bearer ', '');

      // If no token, continue as guest
      if (!token) {
         req.user = null;
         return next();
      }

      // Verify token
      let decoded;
      try {
         decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key-change-in-production');
      } catch (err) {
         // Invalid token, continue as guest
         req.user = null;
         return next();
      }

      // Find user and check if token matches
      const user = await User.findById(decoded._id).select('+accessToken');

      if (!user || user.accessToken !== token) {
         // User not found or token mismatch, continue as guest
         req.user = null;
         return next();
      }

      // Attach user to request
      req.user = user;
      req.token = token;
      next();
   } catch (err) {
      console.error('Optional auth error:', err);
      // On error, continue as guest
      req.user = null;
      next();
   }
};

