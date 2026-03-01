// ============================================
// CENTRALIZED API SERVICES EXPORT
// ============================================

// Authentication services
export {
   registerUser,
   verifyOTP,
   loginUser,
   logoutUser,
   forgotPassword,
   resetPassword,
   resendOTP,
   getCurrentUser,
   changePassword,
} from './auth';

// User profile services
export {
   getUserProfile,
   updateUserProfile,
   getAvailableStudents,
} from './user';

// Admin authentication & management services
export {
   adminLogin,
   getAdminProfile,
   changeAdminPassword,
   adminLogout,
   adminCreatePackage,
   adminGetAllPackages,
   adminGetPackageById,
   adminUpdatePackage,
   adminDeletePackage,
   adminGetAllFlightBookings,
   adminGetFlightBookingById,
   adminGetAllCarBookings,
   adminGetCarBookingById,
   adminGetAllBusBookings,
   adminGetBusBookingById,
   adminGetAllTrainBookings,
   adminGetTrainBookingById,
   adminGetAllHotelBookings,
   adminGetHotelBookingById,
} from './admin';

// Affiliation services
export {
   submitAffiliationRequest,
} from './affiliation';

// Trip planning services
export {
   submitTripRequest,
} from './trip';

// Booking services
export {
   createFlightBooking,
   createCarBooking,
   createBusBooking,
   createTrainBooking,
   createHotelBooking,
} from './booking';

// Gallery services (Public)
export {
   getAllGalleryItems,
   getGalleryItemById,
   getGalleryCategories,
   getGalleryBatches,
} from './gallery';

// Re-export axios instance for custom API calls
export { default as axiosInstance } from '../config/axios';

// Note: Cookie utilities removed - backend now handles all authentication
// via secure httpOnly cookies automatically. No manual cookie manipulation needed.
