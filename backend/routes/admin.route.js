import express from 'express';
import {
   adminLogin,
   adminVerifyOTP,
   adminResendOTP,
   adminForgotPassword,
   adminResetPassword,
   getAdminProfile,
   changeAdminPassword,
   adminLogout,
   getDashboardStats,
   getAllUsers,
} from '../controllers/admin.controller.js';
import { adminAuthLimiter } from '../middleware/rateLimiters.js';
import {
   createPackage,
   getAllPackages,
   getPackageById,
   updatePackage,
   deletePackage,
   bulkDeletePackages
} from '../controllers/package.controller.js';
import {
   getAllFlightBookings,
   getFlightBookingById,
   getAllCarBookings,
   getCarBookingById,
   getAllBusBookings,
   getBusBookingById,
   getAllTrainBookings,
   getTrainBookingById,
   getAllHotelBookings,
   getHotelBookingById,
   updateBookingStatus,
   bulkDeleteFlightBookings,
   bulkDeleteCarBookings,
   bulkDeleteBusBookings,
   bulkDeleteTrainBookings,
   bulkDeleteHotelBookings
} from '../controllers/booking.controller.js';
import {
   createGalleryItem,
   getAllGalleryItemsAdmin,
   getGalleryItemByIdAdmin,
   updateGalleryItem,
   deleteGalleryItem,
   bulkDeleteGalleryItems,
   toggleGalleryItemActive,
   getGalleryStats
} from '../controllers/gallery.controller.js';
import {
   getAllPackageRequests,
   getPackageRequestById,
   updatePackageRequest,
   updatePackageRequestStatus,
   deletePackageRequest,
   bulkDeletePackageRequests,
   getPackageRequestStats
} from '../controllers/packagerequest.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.post('/login', adminAuthLimiter, adminLogin);
router.post('/verify-otp', adminVerifyOTP);
router.post('/resend-otp', adminAuthLimiter, adminResendOTP);
router.post('/forgot-password', adminAuthLimiter, adminForgotPassword);
router.post('/reset-password', adminResetPassword);

// Protected routes (require admin authentication)
router.get('/dashboard/stats', isAuthenticatedAdmin, getDashboardStats);
router.get('/me', isAuthenticatedAdmin, getAdminProfile);
router.put('/change-password', isAuthenticatedAdmin, changeAdminPassword);
router.post('/logout', isAuthenticatedAdmin, adminLogout);

// User Management routes (Admin only)
router.get('/users', isAuthenticatedAdmin, getAllUsers);

// Package CRUD routes (Admin only)
router.post('/packages', isAuthenticatedAdmin, createPackage);
router.post('/packages/bulk-delete', isAuthenticatedAdmin, bulkDeletePackages);
router.get('/packages', isAuthenticatedAdmin, getAllPackages);
router.get('/packages/:id', isAuthenticatedAdmin, getPackageById);
router.patch('/packages/:id', isAuthenticatedAdmin, updatePackage);
router.put('/packages/:id', isAuthenticatedAdmin, updatePackage);
router.delete('/packages/:id', isAuthenticatedAdmin, deletePackage);

// Booking Management routes (Admin only)
// Universal status update route for all booking types
router.put('/bookings/:type/:id/status', isAuthenticatedAdmin, updateBookingStatus);

// Flight Bookings
router.post('/bookings/flight/bulk-delete', isAuthenticatedAdmin, bulkDeleteFlightBookings);
router.get('/bookings/flight', isAuthenticatedAdmin, getAllFlightBookings);
router.get('/bookings/flight/:id', isAuthenticatedAdmin, getFlightBookingById);

// Car Bookings
router.post('/bookings/car/bulk-delete', isAuthenticatedAdmin, bulkDeleteCarBookings);
router.get('/bookings/car', isAuthenticatedAdmin, getAllCarBookings);
router.get('/bookings/car/:id', isAuthenticatedAdmin, getCarBookingById);

// Bus Bookings
router.post('/bookings/bus/bulk-delete', isAuthenticatedAdmin, bulkDeleteBusBookings);
router.get('/bookings/bus', isAuthenticatedAdmin, getAllBusBookings);
router.get('/bookings/bus/:id', isAuthenticatedAdmin, getBusBookingById);

// Train Bookings
router.post('/bookings/train/bulk-delete', isAuthenticatedAdmin, bulkDeleteTrainBookings);
router.get('/bookings/train', isAuthenticatedAdmin, getAllTrainBookings);
router.get('/bookings/train/:id', isAuthenticatedAdmin, getTrainBookingById);

// Hotel Bookings
router.post('/bookings/hotel/bulk-delete', isAuthenticatedAdmin, bulkDeleteHotelBookings);
router.get('/bookings/hotel', isAuthenticatedAdmin, getAllHotelBookings);
router.get('/bookings/hotel/:id', isAuthenticatedAdmin, getHotelBookingById);

// Gallery Management routes (Admin only)
router.get('/gallery/stats', isAuthenticatedAdmin, getGalleryStats);
router.post('/gallery', isAuthenticatedAdmin, createGalleryItem);
router.post('/gallery/bulk-delete', isAuthenticatedAdmin, bulkDeleteGalleryItems);
router.get('/gallery', isAuthenticatedAdmin, getAllGalleryItemsAdmin);
router.get('/gallery/:id', isAuthenticatedAdmin, getGalleryItemByIdAdmin);
router.put('/gallery/:id', isAuthenticatedAdmin, updateGalleryItem);
router.patch('/gallery/:id/toggle-active', isAuthenticatedAdmin, toggleGalleryItemActive);
router.delete('/gallery/:id', isAuthenticatedAdmin, deleteGalleryItem);

// Package Request Management routes (Admin only)
router.get('/package-requests/stats', isAuthenticatedAdmin, getPackageRequestStats);
router.post('/package-requests/bulk-delete', isAuthenticatedAdmin, bulkDeletePackageRequests);
router.get('/package-requests', isAuthenticatedAdmin, getAllPackageRequests);
router.get('/package-requests/:id', isAuthenticatedAdmin, getPackageRequestById);
router.put('/package-requests/:id', isAuthenticatedAdmin, updatePackageRequest);
router.patch('/package-requests/:id/status', isAuthenticatedAdmin, updatePackageRequestStatus);
router.delete('/package-requests/:id', isAuthenticatedAdmin, deletePackageRequest);

export default router;
