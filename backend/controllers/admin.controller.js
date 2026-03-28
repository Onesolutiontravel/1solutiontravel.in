import Admin from '../models/admin.model.js';
import { sendAdminOTPEmail, sendAdminForgotPasswordOTPEmail, sendAdminPasswordChangedEmail, sendAdminChangePasswordOTPEmail } from '../utils/emailQueue.js';
import Package from '../models/package.model.js';
import User from '../models/user.model.js';
import FlightBooking from '../models/flightbooking.model.js';
import CarBooking from '../models/carbooking.model.js';
import BusBooking from '../models/busbooking.model.js';
import TrainBooking from '../models/trainbooking.model.js';
import HotelBooking from '../models/hotelbooking.model.js';
import PackageRequest from '../models/pakagerequest.model.js';
import AffiliationRequest from '../models/affiliationrequest.js';
import PhoneSubmission from '../models/phonesubmission.model.js';
import Enquiry from '../models/enquiry.model.js';
import TripRequest from '../models/triprequest.js';

// @desc    Admin login — validates credentials and sends OTP (2FA)
// @route   POST /api/admin/login
// @access  Public
export const adminLogin = async (req, res) => {
   try {
      const { email, phone, password } = req.body;

      // Validate input - require either email or phone
      if ((!email && !phone) || !password) {
         return res.status(400).json({
            success: false,
            message: 'Please provide email or phone and password',
         });
      }

      // Find admin with password + OTP rate-limit fields
      const admin = await Admin.findOne({
         $or: [{ email }, { phone }]
      }).select('+password +otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!admin) {
         return res.status(401).json({
            success: false,
            message: 'Invalid credentials',
         });
      }

      // Check password
      const isPasswordValid = await admin.comparePassword(password);
      if (!isPasswordValid) {
         return res.status(401).json({
            success: false,
            message: 'Invalid credentials',
         });
      }

      // Password valid — now send OTP for 2FA
      const rateLimitCheck = admin.canRequestOTP();
      if (!rateLimitCheck.allowed) {
         return res.status(429).json({
            success: false,
            message: rateLimitCheck.message,
            timeRemaining: rateLimitCheck.timeRemaining,
         });
      }

      const otp = admin.generateOTP();
      admin.incrementOTPRequest();
      await admin.save();

      // Send OTP email (fire-and-forget)
      sendAdminOTPEmail(admin.email, otp);

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] Admin OTP for ${admin.email}: ${otp}`);
      }

      res.status(200).json({
         success: true,
         needsOTP: true,
         adminId: admin._id,
         message: 'OTP sent to your registered email',
      });

   } catch (error) {
      console.error('Admin login error:', error);
      res.status(500).json({
         success: false,
         message: 'Login failed',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Verify admin OTP (2FA step 2) — issues token on success
// @route   POST /api/admin/verify-otp
// @access  Public
export const adminVerifyOTP = async (req, res) => {
   try {
      const { adminId, otp } = req.body;

      if (!adminId || !otp) {
         return res.status(400).json({
            success: false,
            message: 'Admin ID and OTP are required',
         });
      }

      // Validate adminId format
      if (!adminId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid admin ID format',
         });
      }

      // Validate OTP format (6 digits)
      if (!otp.match(/^[0-9]{6}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid OTP format. OTP must be 6 digits',
         });
      }

      // Find admin with OTP data
      const admin = await Admin.findById(adminId).select('+otp +otpExpiry +otpAttempts');

      if (!admin) {
         return res.status(404).json({
            success: false,
            message: 'Admin not found',
         });
      }

      // Check attempts limit (max 5)
      if (admin.otpAttempts >= 5) {
         return res.status(429).json({
            success: false,
            message: 'Maximum verification attempts exceeded. Please request a new OTP.',
         });
      }

      // Verify OTP
      if (!admin.verifyOTP(otp)) {
         admin.otpAttempts += 1;
         await admin.save();

         return res.status(400).json({
            success: false,
            message: 'Invalid or expired OTP',
            attemptsRemaining: 5 - admin.otpAttempts,
         });
      }

      // OTP verified — clear OTP and reset rate limiting
      await admin.clearOTP();
      admin.resetOTPAttempts();

      // Generate token (invalidates old session — single active login)
      const token = await admin.saveAccessToken();

      // Set cookie
      res.cookie('adminToken', token, {
         httpOnly: true,
         secure: true,
         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
         maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      const adminResponse = admin.toJSON();

      res.status(200).json({
         success: true,
         message: 'Admin login successful',
         token,
         admin: adminResponse,
      });

   } catch (error) {
      console.error('Admin verify OTP error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to verify OTP',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Resend admin OTP
// @route   POST /api/admin/resend-otp
// @access  Public
export const adminResendOTP = async (req, res) => {
   try {
      const { adminId } = req.body;

      if (!adminId) {
         return res.status(400).json({
            success: false,
            message: 'Admin ID is required',
         });
      }

      if (!adminId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid admin ID format',
         });
      }

      // Find admin with rate-limit fields
      const admin = await Admin.findById(adminId).select('+otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!admin) {
         return res.status(404).json({
            success: false,
            message: 'Admin not found',
         });
      }

      // Check rate limiting
      const rateLimitCheck = admin.canRequestOTP();
      if (!rateLimitCheck.allowed) {
         return res.status(429).json({
            success: false,
            message: rateLimitCheck.message,
            timeRemaining: rateLimitCheck.timeRemaining,
         });
      }

      // Generate new OTP
      const otp = admin.generateOTP();
      admin.incrementOTPRequest();
      admin.otpAttempts = 0; // Reset attempts on new OTP
      await admin.save();

      // Send OTP email (fire-and-forget)
      sendAdminOTPEmail(admin.email, otp);

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] Admin resend OTP for ${admin.email}: ${otp}`);
      }

      res.status(200).json({
         success: true,
         message: 'OTP resent successfully',
         requestsRemaining: 5 - admin.otpRequestCount,
      });

   } catch (error) {
      console.error('Admin resend OTP error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to resend OTP',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get current admin profile
// @route   GET /api/admin/me
// @access  Private (Admin)
export const getAdminProfile = async (req, res) => {
   try {
      // Admin is already authenticated and attached to req.admin
      const admin = await Admin.findById(req.admin._id);

      if (!admin) {
         return res.status(404).json({
            success: false,
            message: 'Admin not found',
         });
      }

      res.status(200).json({
         success: true,
         admin: admin.toJSON(),
      });

   } catch (error) {
      console.error('Get admin profile error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch admin profile',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Change admin password (2-step OTP flow)
// @route   PUT /api/admin/change-password
// @access  Private (Admin)
//
// Step 1: Send { currentPassword, newPassword }        → returns { needsOTP: true, adminId }
// Step 2: Send { currentPassword, newPassword, otp }   → changes password, invalidates session
export const changeAdminPassword = async (req, res) => {
   try {
      const { currentPassword, newPassword, otp } = req.body;

      // Validate input
      if (!currentPassword || !newPassword) {
         return res.status(400).json({
            success: false,
            message: 'Please provide current password and new password',
         });
      }

      // Validate new password length
      if (newPassword.length < 6) {
         return res.status(400).json({
            success: false,
            message: 'New password must be at least 6 characters long',
         });
      }

      // Check if new password is same as current
      if (currentPassword === newPassword) {
         return res.status(400).json({
            success: false,
            message: 'New password must be different from current password',
         });
      }

      // Get admin with all required fields
      const admin = await Admin.findById(req.admin._id).select(
         '+password +otp +otpExpiry +otpAttempts +otpRequestCount +otpRequestsResetAt +lastOTPSent +accessToken'
      );

      if (!admin) {
         return res.status(404).json({
            success: false,
            message: 'Admin not found',
         });
      }

      // Verify current password
      const isPasswordValid = await admin.comparePassword(currentPassword);
      if (!isPasswordValid) {
         return res.status(401).json({
            success: false,
            message: 'Current password is incorrect',
         });
      }

      // ─── Step 1: No OTP provided → generate and send OTP ─────────────
      if (!otp) {
         // Check rate limiting
         const rateLimitCheck = admin.canRequestOTP();
         if (!rateLimitCheck.allowed) {
            return res.status(429).json({
               success: false,
               message: rateLimitCheck.message,
               timeRemaining: rateLimitCheck.timeRemaining,
            });
         }

         const generatedOTP = admin.generateOTP();
         admin.incrementOTPRequest();
         await admin.save();

         // Send OTP email (fire-and-forget)
         sendAdminChangePasswordOTPEmail(admin.email, generatedOTP);

         if (process.env.NODE_ENV === 'development') {
            console.log(`📧 [DEV] Admin change-password OTP for ${admin.email}: ${generatedOTP}`);
         }

         return res.status(200).json({
            success: true,
            needsOTP: true,
            adminId: admin._id,
            message: 'OTP sent to your registered email. Please verify to complete password change.',
         });
      }

      // ─── Step 2: OTP provided → verify and change password ────────────

      // Validate OTP format (6 digits)
      if (!otp.match(/^[0-9]{6}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid OTP format. OTP must be 6 digits',
         });
      }

      // Check attempts limit (max 5)
      if (admin.otpAttempts >= 5) {
         return res.status(429).json({
            success: false,
            message: 'Maximum verification attempts exceeded. Please request a new OTP.',
         });
      }

      // Verify OTP
      if (!admin.verifyOTP(otp)) {
         admin.otpAttempts += 1;
         await admin.save();

         return res.status(400).json({
            success: false,
            message: 'Invalid or expired OTP',
            attemptsRemaining: 5 - admin.otpAttempts,
         });
      }

      // OTP verified — update password
      admin.password = newPassword;

      // Invalidate all existing sessions
      admin.accessToken = undefined;

      // Clear OTP data
      await admin.clearOTP();
      admin.resetOTPAttempts();

      await admin.save();

      // Send password changed confirmation email (fire-and-forget)
      sendAdminPasswordChangedEmail(admin.email);

      // Clear cookie
      res.clearCookie('adminToken');

      res.status(200).json({
         success: true,
         message: 'Password changed successfully. Please login with your new password.',
      });

   } catch (error) {
      console.error('Change admin password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to change password',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get admin dashboard stats (all counts in one request)
// @route   GET /api/admin/dashboard/stats
// @access  Private (Admin)
export const getDashboardStats = async (req, res) => {
   try {
      // Run all countDocuments queries in parallel using Promise.allSettled
      // so a single collection failure doesn't crash the whole response
      const [
         packagesTotal,
         usersTotal,
         flightTotal, flightNew,
         carTotal, carNew,
         busTotal, busNew,
         trainTotal, trainNew,
         hotelTotal, hotelNew,
         pkgReqTotal, pkgReqPending,
         affiliationTotal, affiliationPending,
         phoneTotal, phonePending,
         enquiryTotal, enquiryPending,
         tripTotal, tripPending,
      ] = await Promise.allSettled([
         Package.countDocuments(),
         User.countDocuments({ isVerified: true }),
         FlightBooking.countDocuments(),
         FlightBooking.countDocuments({ status: 'new' }),
         CarBooking.countDocuments(),
         CarBooking.countDocuments({ status: 'new' }),
         BusBooking.countDocuments(),
         BusBooking.countDocuments({ status: 'new' }),
         TrainBooking.countDocuments(),
         TrainBooking.countDocuments({ status: 'new' }),
         HotelBooking.countDocuments(),
         HotelBooking.countDocuments({ status: 'new' }),
         PackageRequest.countDocuments(),
         PackageRequest.countDocuments({ status: 'pending' }),
         AffiliationRequest.countDocuments(),
         AffiliationRequest.countDocuments({ status: 'pending' }),
         PhoneSubmission.countDocuments(),
         PhoneSubmission.countDocuments({ status: 'pending' }),
         Enquiry.countDocuments(),
         Enquiry.countDocuments({ status: 'pending' }),
         TripRequest.countDocuments(),
         TripRequest.countDocuments({ status: 'pending' }),
      ]);

      // Helper to safely extract value
      const val = (result) => (result.status === 'fulfilled' ? result.value : 0);

      const bookings = {
         flight: { total: val(flightTotal), new: val(flightNew) },
         car: { total: val(carTotal), new: val(carNew) },
         bus: { total: val(busTotal), new: val(busNew) },
         train: { total: val(trainTotal), new: val(trainNew) },
         hotel: { total: val(hotelTotal), new: val(hotelNew) },
      };

      const totalBookings =
         bookings.flight.total + bookings.car.total + bookings.bus.total +
         bookings.train.total + bookings.hotel.total;

      // Notifications: items that need admin attention (new/pending)
      const notificationItems = [
         { key: 'flight', label: 'New Flight Bookings', count: bookings.flight.new, link: '/admin/bookings/flight' },
         { key: 'car', label: 'New Car Bookings', count: bookings.car.new, link: '/admin/bookings/car' },
         { key: 'bus', label: 'New Bus Bookings', count: bookings.bus.new, link: '/admin/bookings/bus' },
         { key: 'train', label: 'New Train Bookings', count: bookings.train.new, link: '/admin/bookings/train' },
         { key: 'hotel', label: 'New Hotel Bookings', count: bookings.hotel.new, link: '/admin/bookings/hotel' },
         { key: 'packageReq', label: 'Pending Package Requests', count: val(pkgReqPending), link: '/admin/package-requests' },
         { key: 'affiliation', label: 'Pending Affiliation Requests', count: val(affiliationPending), link: '/admin/affiliation-requests' },
         { key: 'phone', label: 'Pending Call Requests', count: val(phonePending), link: '/admin/phones-requests' },
         { key: 'enquiry', label: 'Pending Enquiries', count: val(enquiryPending), link: '/admin/enquiries' },
         { key: 'trip', label: 'Pending Trip Requests', count: val(tripPending), link: '/admin/trip-requests' },
      ].filter((item) => item.count > 0);

      const totalNotifications = notificationItems.reduce((sum, item) => sum + item.count, 0);

      res.status(200).json({
         success: true,
         data: {
            packages: { total: val(packagesTotal) },
            users: { total: val(usersTotal) },
            bookings,
            totalBookings,
            packageRequests: { total: val(pkgReqTotal), pending: val(pkgReqPending) },
            affiliationRequests: { total: val(affiliationTotal), pending: val(affiliationPending) },
            phoneSubmissions: { total: val(phoneTotal), pending: val(phonePending) },
            enquiries: { total: val(enquiryTotal), pending: val(enquiryPending) },
            tripRequests: { total: val(tripTotal), pending: val(tripPending) },
            notifications: {
               total: totalNotifications,
               items: notificationItems,
            },
            generatedAt: new Date().toISOString(),
         },
      });

   } catch (error) {
      console.error('Get dashboard stats error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch dashboard stats',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Admin forgot password — sends OTP to registered email
// @route   POST /api/admin/forgot-password
// @access  Public
export const adminForgotPassword = async (req, res) => {
   try {
      const { email } = req.body;

      // Validate input
      if (!email) {
         return res.status(400).json({
            success: false,
            message: 'Please provide your email address',
         });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         return res.status(400).json({
            success: false,
            message: 'Please provide a valid email address',
         });
      }

      // Find admin by email with rate-limit fields
      const admin = await Admin.findOne({ email: email.toLowerCase() })
         .select('+otpRequestCount +otpRequestsResetAt +lastOTPSent');

      if (!admin) {
         // Return generic success to prevent email enumeration
         return res.status(200).json({
            success: true,
            message: 'If an account exists with this email, an OTP has been sent',
         });
      }

      // Check rate limiting
      const rateLimitCheck = admin.canRequestOTP();
      if (!rateLimitCheck.allowed) {
         return res.status(429).json({
            success: false,
            message: rateLimitCheck.message,
            timeRemaining: rateLimitCheck.timeRemaining,
         });
      }

      // Generate OTP and increment request counter
      const otp = admin.generateOTP();
      admin.incrementOTPRequest();
      admin.otpAttempts = 0; // Reset attempts for new OTP
      await admin.save();

      // Send forgot password OTP email (fire-and-forget)
      sendAdminForgotPasswordOTPEmail(admin.email, otp);

      if (process.env.NODE_ENV === 'development') {
         console.log(`📧 [DEV] Admin forgot password OTP for ${admin.email}: ${otp}`);
      }

      res.status(200).json({
         success: true,
         adminId: admin._id,
         message: 'OTP sent to your registered email',
      });

   } catch (error) {
      console.error('Admin forgot password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to process forgot password request',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Admin reset password — verifies OTP and sets new password
// @route   POST /api/admin/reset-password
// @access  Public
export const adminResetPassword = async (req, res) => {
   try {
      const { adminId, otp, newPassword } = req.body;

      // Validate input
      if (!adminId || !otp || !newPassword) {
         return res.status(400).json({
            success: false,
            message: 'Admin ID, OTP, and new password are required',
         });
      }

      // Validate adminId format
      if (!adminId.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid admin ID format',
         });
      }

      // Validate OTP format (6 digits)
      if (!otp.match(/^[0-9]{6}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid OTP format. OTP must be 6 digits',
         });
      }

      // Validate new password length
      if (newPassword.length < 6) {
         return res.status(400).json({
            success: false,
            message: 'New password must be at least 6 characters long',
         });
      }

      // Find admin with OTP data and access token
      const admin = await Admin.findById(adminId)
         .select('+otp +otpExpiry +otpAttempts +accessToken');

      if (!admin) {
         return res.status(404).json({
            success: false,
            message: 'Admin not found',
         });
      }

      // Check attempts limit (max 5)
      if (admin.otpAttempts >= 5) {
         return res.status(429).json({
            success: false,
            message: 'Maximum verification attempts exceeded. Please request a new OTP.',
         });
      }

      // Verify OTP
      if (!admin.verifyOTP(otp)) {
         admin.otpAttempts += 1;
         await admin.save();

         return res.status(400).json({
            success: false,
            message: 'Invalid or expired OTP',
            attemptsRemaining: 5 - admin.otpAttempts,
         });
      }

      // OTP verified — update password
      admin.password = newPassword;

      // Invalidate all existing sessions
      admin.accessToken = undefined;

      // Clear OTP data
      await admin.clearOTP();
      admin.resetOTPAttempts();

      await admin.save();

      // Send password changed confirmation email (fire-and-forget)
      sendAdminPasswordChangedEmail(admin.email);

      // Clear cookie
      res.clearCookie('adminToken');

      res.status(200).json({
         success: true,
         message: 'Password reset successful. Please login with your new password.',
      });

   } catch (error) {
      console.error('Admin reset password error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to reset password',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Admin logout
// @route   POST /api/admin/logout
// @access  Private (Admin)
// @desc    Get all users with pagination, search, and filtering (Admin)
// @route   GET /api/admin/users
// @access  Private (Admin)
export const getAllUsers = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         status,
         search,
         startDate,
         endDate,
         sortBy = 'createdAt',
         order = 'desc',
      } = req.query;

      const query = {};

      // Filter by verification status
      if (status === 'verified') {
         query.isVerified = true;
      } else if (status === 'unverified') {
         query.isVerified = false;
      }

      // Search across name, email, phone
      if (search) {
         const regex = { $regex: search, $options: 'i' };
         query.$or = [
            { name: regex },
            { email: regex },
            { phone: regex },
         ];
      }

      // Date range filtering on createdAt
      if (startDate || endDate) {
         query.createdAt = {};

         if (startDate) {
            const parsedStart = new Date(startDate);
            if (Number.isNaN(parsedStart.getTime())) {
               return res.status(400).json({
                  success: false,
                  message: 'Invalid startDate. Use a valid date string.',
               });
            }
            query.createdAt.$gte = parsedStart;
         }

         if (endDate) {
            const parsedEnd = new Date(endDate);
            if (Number.isNaN(parsedEnd.getTime())) {
               return res.status(400).json({
                  success: false,
                  message: 'Invalid endDate. Use a valid date string.',
               });
            }
            parsedEnd.setHours(23, 59, 59, 999);
            query.createdAt.$lte = parsedEnd;
         }
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const sortOrder = order === 'asc' ? 1 : -1;
      const sort = { [sortBy]: sortOrder };

      const [users, total] = await Promise.all([
         User.find(query)
            .select('-password -otp -otpExpiry -otpAttempts -lastOTPSent -otpRequestCount -otpRequestsResetAt -accessToken')
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit)),
         User.countDocuments(query),
      ]);

      res.status(200).json({
         success: true,
         data: users,
         pagination: {
            currentPage: parseInt(page),
            totalItems: total,
            itemsPerPage: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
         },
      });
   } catch (error) {
      console.error('Get all users error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch users',
      });
   }
};

export const adminLogout = async (req, res) => {
   try {
      // Clear access token from database
      const admin = await Admin.findById(req.admin._id).select('+accessToken');

      if (admin) {
         admin.accessToken = undefined;
         await admin.save();
      }

      // Clear cookie
      res.clearCookie('adminToken');

      res.status(200).json({
         success: true,
         message: 'Logout successful',
      });

   } catch (error) {
      console.error('Admin logout error:', error);
      res.status(500).json({
         success: false,
         message: 'Logout failed',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};
