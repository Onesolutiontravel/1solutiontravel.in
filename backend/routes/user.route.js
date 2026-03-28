import express from 'express';
import {
   register,
   verifyOTP,
   login,
   forgotPassword,
   resetPassword,
   resendOTP,
   getProfile,
   updateProfile,
   changePassword,
   logout,
   getAvailableStudents,
   getUserBookings
} from '../controllers/user.controller.js';
import { isAuthenticated, isAuthenticatedUser } from '../middleware/auth.middleware.js';
import {
   otpLimiter,
   resendOtpLimiter,
   forgotPasswordLimiter,
} from '../middleware/rateLimiters.js';

const router = express.Router();

// Public routes
router.post('/register', otpLimiter, register);
router.post('/verify-otp', verifyOTP);
router.post('/login', login);
router.post('/forgot-password', forgotPasswordLimiter, forgotPassword);
router.post('/reset-password', resetPassword);
router.post('/resend-otp', resendOtpLimiter, resendOTP);

// Protected routes (require authentication)
router.get('/me', isAuthenticated, isAuthenticatedUser);
router.get('/profile', isAuthenticated, getProfile);
router.get('/bookings', isAuthenticated, getUserBookings);
router.get('/available', isAuthenticated, getAvailableStudents);
router.put('/profile', isAuthenticated, updateProfile);
router.put('/change-password', isAuthenticated, changePassword);
router.post('/logout', isAuthenticated, logout);

export default router;
