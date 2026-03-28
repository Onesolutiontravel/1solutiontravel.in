import User from '../models/user.model.js';
import { sendOTPEmail, sendWelcomeEmail, sendPasswordResetSuccessEmail } from '../utils/emailQueue.js';
import FlightBooking from '../models/flightbooking.model.js';
import CarBooking from '../models/carbooking.model.js';
import BusBooking from '../models/busbooking.model.js';
import TrainBooking from '../models/trainbooking.model.js';
import HotelBooking from '../models/hotelbooking.model.js';
import PackageRequest from '../models/pakagerequest.model.js';

// @desc    Register a new user with OTP verification
// @route   POST /api/user/register
// @access  Public
export const register = async (req, res) => {
   try {
      const { name, email, phone, password } = req.body;

      // Validate required fields
      if (!name || !email || !phone || !password) {
         return res.status(400).json({
            success: false,
            message: 'All fields are required'
         });
      }

      // Validate email format
      const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!emailRegex.test(email)) {
         return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
         });
      }

      // Validate phone format (international with country code)
      const phoneRegex = /^\+?[1-9]\d{9,14}$/;
      if (!phoneRegex.test(phone)) {
         return res.status(400).json({
            success: false,
            message: 'Please provide a valid phone number with country code'
         });
      }

      // Validate password length
      if (password.length < 6) {
         return res.status(400).json({
            success: false,
            message: 'Password must be at least 6 characters long'
         });
      }

      // Check if email already exists (only email is unique)
      const existingUser = await User.findOne({ email }).select('+otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (existingUser) {
         // If user exists but not verified
         if (!existingUser.isVerified) {
            // Check rate limiting
            const rateLimitCheck = existingUser.canRequestOTP();
            if (!rateLimitCheck.allowed) {
               return res.status(429).json({
                  success: false,
                  message: rateLimitCheck.message,
                  timeRemaining: rateLimitCheck.timeRemaining
               });
            }

            // Generate new OTP for existing unverified user
            const otp = existingUser.generateOTP();
            existingUser.incrementOTPRequest();

            // Update user details if provided
            existingUser.name = name;
            existingUser.phone = phone;
            existingUser.password = password;

            await existingUser.save();

            // Send OTP email (fire-and-forget — non-blocking)
            sendOTPEmail(email, name, otp, 'register');

            if (process.env.NODE_ENV === 'development') {
               console.log(`📧 [DEV] OTP for ${email}: ${otp}`);
            }

            return res.status(200).json({
               success: true,
               needsVerification: true,
               message: 'Account exists but not verified. New OTP sent to your email.',
               userId: existingUser._id,
               ...(process.env.NODE_ENV === 'development' && { otp })
            });
         }

         // User exists and is verified
         return res.status(409).json({
            success: false,
            message: 'Email already registered'
         });
      }

      // Create new user
      const user = new User({
         name,
         email,
         phone,
         password,
         isVerified: false
      });

      // Generate OTP
      const otp = user.generateOTP();
      user.incrementOTPRequest();
      await user.save();

      // Send OTP email (fire-and-forget — non-blocking)
      sendOTPEmail(email, name, otp, 'register');

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] OTP for ${email}: ${otp}`);
      }

      res.status(201).json({
         success: true,
         message: 'Registration successful. OTP sent to your email.',
         userId: user._id,
         // In production, don't send OTP in response
         ...(process.env.NODE_ENV === 'development' && { otp })
      });

   } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({
         success: false,
         message: 'Registration failed',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Verify OTP after registration
// @route   POST /api/user/verify-otp
// @access  Public
export const verifyOTP = async (req, res) => {
   try {
      const { userId, otp } = req.body;

      if (!userId || !otp) {
         return res.status(400).json({
            success: false,
            message: 'User ID and OTP are required'
         });
      }

      // Validate userId format
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid user ID format'
         });
      }

      // Validate OTP format (6 digits)
      if (!otp.match(/^[0-9]{6}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid OTP format. OTP must be 6 digits'
         });
      }

      // Find user with OTP data
      const user = await User.findById(userId).select('+otp +otpExpiry +otpAttempts');

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Check if already verified
      if (user.isVerified) {
         return res.status(400).json({
            success: false,
            message: 'Account already verified. Please login.'
         });
      }

      // Check attempts limit (max 5 attempts)
      if (user.otpAttempts >= 5) {
         return res.status(429).json({
            success: false,
            message: 'Maximum verification attempts exceeded. Please request a new OTP.'
         });
      }

      // Verify OTP
      if (!user.verifyOTP(otp)) {
         // Increment failed attempts
         user.otpAttempts += 1;
         await user.save();

         return res.status(400).json({
            success: false,
            message: 'Invalid or expired OTP',
            attemptsRemaining: 5 - user.otpAttempts
         });
      }

      // OTP verified successfully
      user.isVerified = true;
      user.verifiedAt = new Date();

      // Clear OTP and reset rate limiting
      await user.clearOTP();
      user.resetOTPAttempts();

      // Send welcome email (fire-and-forget — non-blocking)
      sendWelcomeEmail(user.email, user.name);

      // Generate access token
      const token = await user.saveAccessToken();

      // Set cookie
      res.cookie('token', token, {
         httpOnly: true,
         secure: true, // Required for sameSite: 'none'
         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'none' for cross-domain
         maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      // Remove sensitive data
      const userResponse = user.toJSON();

      res.status(200).json({
         success: true,
         message: 'Account verified successfully. You are now logged in.',
         token,
         user: userResponse
      });

   } catch (error) {
      console.error('Verify OTP error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to verify OTP',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Login user with credentials
// @route   POST /api/user/login
// @access  Public
export const login = async (req, res) => {
   try {
      const { email, phone, password } = req.body;

      // Validate input (only email is supported for login)
      if (!email || !password) {
         return res.status(400).json({
            success: false,
            message: 'Please provide email and password'
         });
      }

      // Find user with password field and rate-limit fields
      const user = await User.findOne({ email }).select('+password +accessToken +otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!user) {
         return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
         });
      }

      // Check password first (security: don't reveal verification status if password is wrong)
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
         return res.status(401).json({
            success: false,
            message: 'Invalid credentials'
         });
      }

      // Now check if user is verified
      if (!user.isVerified) {
         // Check rate limiting for resending OTP
         const rateLimitCheck = user.canRequestOTP();

         if (!rateLimitCheck.allowed) {
            return res.status(403).json({
               success: false,
               needsVerification: true,
               message: 'Account not verified. OTP request limit reached.',
               userId: user._id,
               timeRemaining: rateLimitCheck.timeRemaining
            });
         }

         // Generate new OTP
         const otp = user.generateOTP();
         user.incrementOTPRequest();
         await user.save();

         // Send OTP email (fire-and-forget — non-blocking)
         sendOTPEmail(email, user.name, otp, 'login');

         if (process.env.NODE_ENV === 'development') {
            console.log(`📧 [DEV] Login OTP for ${email}: ${otp}`);
         }

         return res.status(403).json({
            success: false,
            needsVerification: true,
            message: 'Account not verified. OTP sent to your email.',
            userId: user._id,
            ...(process.env.NODE_ENV === 'development' && { otp })
         });
      }

      // Generate new token (this invalidates old session - one-time login)
      const token = await user.saveAccessToken();

      // Set cookie
      res.cookie('token', token, {
         httpOnly: true,
         secure: true, // Required for sameSite: 'none'
         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'none' for cross-domain
         maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      // Remove sensitive data
      const userResponse = user.toJSON();

      res.status(200).json({
         success: true,
         message: 'Login successful',
         token,
         user: userResponse
      });

   } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({
         success: false,
         message: 'Login failed',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Forgot password - send OTP
// @route   POST /api/user/forgot-password
// @access  Public
export const forgotPassword = async (req, res) => {
   try {
      const { email, phone } = req.body;

      if (!email && !phone) {
         return res.status(400).json({
            success: false,
            message: 'Please provide email or phone number'
         });
      }

      // Find user with rate limiting fields
      const user = await User.findOne({
         $or: [{ email }, { phone }]
      }).select('+otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Check rate limiting (5 OTP requests per hour)
      const rateLimitCheck = user.canRequestOTP();
      if (!rateLimitCheck.allowed) {
         return res.status(429).json({
            success: false,
            message: rateLimitCheck.message,
            timeRemaining: rateLimitCheck.timeRemaining
         });
      }

      // Generate OTP
      const otp = user.generateOTP();
      user.incrementOTPRequest();
      await user.save();

      // Send OTP email (fire-and-forget — non-blocking)
      sendOTPEmail(user.email, user.name, otp, 'forgot-password');

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] Password Reset OTP for ${user.email}: ${otp}`);
      }

      res.status(200).json({
         success: true,
         message: 'OTP sent to your registered phone number',
         userId: user._id,
         // In production, don't send OTP in response
         ...(process.env.NODE_ENV === 'development' && { otp })
      });

   } catch (error) {
      console.error('Forgot password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to process request',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Resend OTP
// @route   POST /api/user/resend-otp
// @access  Public
export const resendOTP = async (req, res) => {
   try {
      const { userId } = req.body;

      if (!userId) {
         return res.status(400).json({
            success: false,
            message: 'User ID is required'
         });
      }

      // Validate userId format
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid user ID format'
         });
      }

      // Find user with rate limiting fields
      const user = await User.findById(userId).select('+otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Check if already verified
      if (user.isVerified) {
         return res.status(400).json({
            success: false,
            message: 'Account already verified. Please login.'
         });
      }

      // Check rate limiting (5 OTP requests per hour)
      const rateLimitCheck = user.canRequestOTP();
      if (!rateLimitCheck.allowed) {
         return res.status(429).json({
            success: false,
            message: rateLimitCheck.message,
            timeRemaining: rateLimitCheck.timeRemaining
         });
      }

      // Generate new OTP
      const otp = user.generateOTP();
      user.incrementOTPRequest();

      // Reset attempts counter when new OTP is sent
      user.otpAttempts = 0;

      await user.save();

      // Send OTP email (fire-and-forget — non-blocking)
      sendOTPEmail(user.email, user.name, otp, 'register');

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] Resend OTP for ${user.email}: ${otp}`);
      }

      res.status(200).json({
         success: true,
         message: 'OTP resent successfully to your email',
         requestsRemaining: 5 - user.otpRequestCount,
         // In production, don't send OTP in response
         ...(process.env.NODE_ENV === 'development' && { otp })
      });

   } catch (error) {
      console.error('Resend OTP error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to resend OTP',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Verify OTP and reset password
// @route   POST /api/user/reset-password
// @access  Public
export const resetPassword = async (req, res) => {
   try {
      const { userId, otp, newPassword } = req.body;

      if (!userId || !otp || !newPassword) {
         return res.status(400).json({
            success: false,
            message: 'User ID, OTP, and new password are required'
         });
      }

      // Validate userId format
      if (!userId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid user ID format'
         });
      }

      // Validate new password length
      if (newPassword.length < 6) {
         return res.status(400).json({
            success: false,
            message: 'Password must be at least 6 characters long'
         });
      }

      // Validate OTP format (6 digits)
      if (!otp.match(/^[0-9]{6}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid OTP format. OTP must be 6 digits'
         });
      }

      // Find user with OTP data and accessToken to invalidate all sessions on success
      const user = await User.findById(userId).select('+otp +otpExpiry +otpAttempts +accessToken');

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Check attempts limit (max 5 attempts)
      if (user.otpAttempts >= 5) {
         return res.status(429).json({
            success: false,
            message: 'Maximum attempts exceeded. Please request a new OTP.'
         });
      }

      // Verify OTP
      if (!user.verifyOTP(otp)) {
         user.otpAttempts += 1;
         await user.save();

         return res.status(400).json({
            success: false,
            message: 'Invalid or expired OTP',
            attemptsRemaining: 5 - user.otpAttempts
         });
      }

      // Update password and invalidate all existing sessions
      user.password = newPassword;
      user.accessToken = undefined; // Kills all active logins
      await user.clearOTP(); // Clears OTP fields and saves

      // Send password changed confirmation email (fire-and-forget)
      sendPasswordResetSuccessEmail(user.email, user.name);

      res.clearCookie('token');

      res.status(200).json({
         success: true,
         message: 'Password reset successful. Please login with your new password.'
      });

   } catch (error) {
      console.error('Reset password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to reset password',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Get current user profile
// @route   GET /api/user/me
// @access  Private
export const getProfile = async (req, res) => {
   try {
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
      console.error('Get profile error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch profile',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
export const updateProfile = async (req, res) => {
   try {
      const { name, email, phone } = req.body;

      // Validate at least one field is provided
      if (!name && !email && !phone) {
         return res.status(400).json({
            success: false,
            message: 'At least one field (name, email, or phone) is required to update'
         });
      }

      // Validate email format if provided
      if (email && !email.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/)) {
         return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
         });
      }

      // Validate phone format if provided (international with country code)
      if (phone && !phone.match(/^\+?[1-9]\d{9,14}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Please provide a valid phone number with country code'
         });
      }

      const user = await User.findById(req.user._id);

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Check if email or phone already exists (excluding current user)
      if (email && email !== user.email) {
         const emailExists = await User.findOne({ email, _id: { $ne: user._id } });
         if (emailExists) {
            return res.status(409).json({
               success: false,
               message: 'Email already in use'
            });
         }
         user.email = email;
      }

      if (phone && phone !== user.phone) {
         const phoneExists = await User.findOne({ phone, _id: { $ne: user._id } });
         if (phoneExists) {
            return res.status(409).json({
               success: false,
               message: 'Phone number already in use'
            });
         }
         user.phone = phone;
      }

      if (name) user.name = name;

      await user.save();

      res.status(200).json({
         success: true,
         message: 'Profile updated successfully',
         user: user
      });

   } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to update profile',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Change password
// @route   PUT /api/user/change-password
// @access  Private
export const changePassword = async (req, res) => {
   try {
      const { currentPassword, newPassword } = req.body;

      if (!currentPassword || !newPassword) {
         return res.status(400).json({
            success: false,
            message: 'Current password and new password are required'
         });
      }

      // Validate new password length
      if (newPassword.length < 6) {
         return res.status(400).json({
            success: false,
            message: 'New password must be at least 6 characters long'
         });
      }

      // Prevent using same password
      if (currentPassword === newPassword) {
         return res.status(400).json({
            success: false,
            message: 'New password must be different from current password'
         });
      }

      const user = await User.findById(req.user._id).select('+password');

      if (!user) {
         return res.status(404).json({
            success: false,
            message: 'User not found'
         });
      }

      // Verify current password
      const isPasswordValid = await user.comparePassword(currentPassword);
      if (!isPasswordValid) {
         return res.status(401).json({
            success: false,
            message: 'Current password is incorrect'
         });
      }

      // Update password
      user.password = newPassword;
      await user.save();

      // Invalidate current session by generating new token
      const token = await user.saveAccessToken();

      res.status(200).json({
         success: true,
         message: 'Password changed successfully',
         token
      });

   } catch (error) {
      console.error('Change password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to change password',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Logout user
// @route   POST /api/user/logout
// @access  Private
export const logout = async (req, res) => {
   try {
      const user = await User.findById(req.user._id).select('+accessToken');

      if (user) {
         // Clear access token (invalidates session)
         user.accessToken = undefined;
         await user.save();
      }

      // Clear cookie
      res.clearCookie('token');

      res.status(200).json({
         success: true,
         message: 'Logged out successfully'
      });

   } catch (error) {
      console.error('Logout error:', error);
      res.status(500).json({
         success: false,
         message: 'Logout failed',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Get available students (placeholder)
// @route   GET /api/user/available
// @access  Private
export const getAvailableStudents = async (req, res) => {
   try {
      // This is a placeholder - implement your logic
      const users = await User.find({ _id: { $ne: req.user._id } })
         .select('name email phone')
         .limit(50);

      res.status(200).json({
         success: true,
         count: users.length,
         users: users
      });

   } catch (error) {
      console.error('Get available students error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch users',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
   }
};

// @desc    Get all booking requests for authenticated user
// @route   GET /api/user/bookings
// @access  Private (User)
export const getUserBookings = async (req, res) => {
   try {
      const userId = req.user._id;
      const userEmail = req.user.email;
      const userPhone = req.user.phone;
      const {
         page = 1,
         limit = 20,
         sortBy = 'createdAt',
         sortOrder = 'desc',
         type = '', // Filter by booking type: flight, car, bus, train, hotel, package
      } = req.query;

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Calculate pagination
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);
      const skip = (pageNum - 1) * limitNum;

      // Determine which booking types to fetch
      const bookingTypes = type ? [type] : ['flight', 'car', 'bus', 'train', 'hotel', 'package'];

      // Fetch bookings in parallel using Promise.all for efficiency
      const bookingPromises = [];

      if (bookingTypes.includes('flight')) {
         bookingPromises.push(
            FlightBooking.find({ userId })
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'flight' })))
         );
      }

      if (bookingTypes.includes('car')) {
         bookingPromises.push(
            CarBooking.find({ userId })
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'car' })))
         );
      }

      if (bookingTypes.includes('bus')) {
         bookingPromises.push(
            BusBooking.find({ userId })
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'bus' })))
         );
      }

      if (bookingTypes.includes('train')) {
         bookingPromises.push(
            TrainBooking.find({ userId })
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'train' })))
         );
      }

      if (bookingTypes.includes('hotel')) {
         bookingPromises.push(
            HotelBooking.find({ userId })
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'hotel' })))
         );
      }

      if (bookingTypes.includes('package')) {
         bookingPromises.push(
            PackageRequest.find({
               $or: [
                  { email: userEmail },
                  { phone: userPhone }
               ]
            })
               .populate('packageId', 'title category startingPrice images')
               .sort(sort)
               .lean()
               .then(bookings => bookings.map(b => ({ ...b, bookingType: 'package' })))
         );
      }

      // Execute all queries in parallel
      const results = await Promise.all(bookingPromises);

      // Flatten and combine all bookings
      const allBookings = results.flat();

      // Sort combined results by the specified field
      allBookings.sort((a, b) => {
         const aValue = a[sortBy];
         const bValue = b[sortBy];

         if (sortOrder === 'asc') {
            return aValue > bValue ? 1 : -1;
         } else {
            return aValue < bValue ? 1 : -1;
         }
      });

      // Apply pagination to combined results
      const totalBookings = allBookings.length;
      const paginatedBookings = allBookings.slice(skip, skip + limitNum);
      const totalPages = Math.ceil(totalBookings / limitNum);

      // Group bookings by type for summary
      const bookingSummary = {
         flight: allBookings.filter(b => b.bookingType === 'flight').length,
         car: allBookings.filter(b => b.bookingType === 'car').length,
         bus: allBookings.filter(b => b.bookingType === 'bus').length,
         train: allBookings.filter(b => b.bookingType === 'train').length,
         hotel: allBookings.filter(b => b.bookingType === 'hotel').length,
         package: allBookings.filter(b => b.bookingType === 'package').length,
         total: totalBookings,
      };

      res.status(200).json({
         success: true,
         bookings: paginatedBookings,
         summary: bookingSummary,
         pagination: {
            total: totalBookings,
            currentPage: pageNum,
            totalPages,
            limit: limitNum,
            hasMore: pageNum < totalPages,
         },
      });

   } catch (error) {
      console.error('Get user bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};
