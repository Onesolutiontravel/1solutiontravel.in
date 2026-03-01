import Admin from '../models/admin.model.js';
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

// @desc    Admin login with email/phone and password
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

      // Build query to find admin by email or phone
      const query = {};
      if (email) query.email = email;
      if (phone) query.phone = phone;

      // Find admin with password field
      const admin = await Admin.findOne({
         $or: [{ email }, { phone }]
      }).select('+password +accessToken');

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

      // Generate new token (this invalidates old session - one-time login)
      const token = await admin.saveAccessToken();

      // Set cookie
      res.cookie('adminToken', token, {
         httpOnly: true,
         secure: true, // Required for sameSite: 'none'
         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'none' for cross-domain
         maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      // Remove sensitive data
      const adminResponse = admin.toJSON();

      res.status(200).json({
         success: true,
         message: 'Admin login successful',
         token,
         admin: adminResponse,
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

// @desc    Change admin password
// @route   PUT /api/admin/change-password
// @access  Private (Admin)
export const changeAdminPassword = async (req, res) => {
   try {
      const { currentPassword, newPassword } = req.body;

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

      // Get admin with password
      const admin = await Admin.findById(req.admin._id).select('+password');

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

      // Update password
      admin.password = newPassword;
      await admin.save();

      // Generate new token (invalidate old session)
      const token = await admin.saveAccessToken();

      // Set new cookie
      res.cookie('adminToken', token, {
         httpOnly: true,
         secure: true, // Required for sameSite: 'none'
         sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax', // 'none' for cross-domain
         maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      res.status(200).json({
         success: true,
         message: 'Password changed successfully',
         token,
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
         { key: 'affiliation', label: 'Pending Affiliation Requests', count: val(affiliationPending), link: '/admin/affiliations' },
         { key: 'phone', label: 'Pending Call Requests', count: val(phonePending), link: '/admin/phone-submissions' },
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

// @desc    Admin logout
// @route   POST /api/admin/logout
// @access  Private (Admin)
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
