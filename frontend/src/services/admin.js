import axiosInstance from '../config/axios';

// ============================================
// ADMIN AUTHENTICATION API SERVICES
// ============================================

/**
 * Admin login with email/phone and password
 * @param {Object} credentials - Login credentials (email or phone, password)
 * @returns {Promise} API response
 */
export const adminLogin = async credentials => {
   try {
      const response = await axiosInstance.post('/admin/login', credentials);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Verify admin OTP (2FA step 2)
 * @param {Object} data - { adminId, otp }
 * @returns {Promise} API response
 */
export const adminVerifyOTP = async data => {
   try {
      const response = await axiosInstance.post('/admin/verify-otp', data);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Resend admin OTP
 * @param {Object} data - { adminId }
 * @returns {Promise} API response
 */
export const adminResendOTP = async data => {
   try {
      const response = await axiosInstance.post('/admin/resend-otp', data);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Admin forgot password — sends OTP to registered email
 * @param {string} email - Admin's registered email
 * @returns {Promise} API response
 */
export const adminForgotPassword = async email => {
   try {
      const response = await axiosInstance.post('/admin/forgot-password', { email });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Admin reset password — verifies OTP and sets new password
 * @param {Object} data - { adminId, otp, newPassword }
 * @returns {Promise} API response
 */
export const adminResetPassword = async data => {
   try {
      const response = await axiosInstance.post('/admin/reset-password', data);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get admin dashboard statistics (all counts in one request)
 * @returns {Promise} API response
 */
export const adminGetDashboardStats = async () => {
   try {
      const response = await axiosInstance.get('/admin/dashboard/stats');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get current authenticated admin profile
 * @returns {Promise} API response
 */
export const getAdminProfile = async () => {
   try {
      const response = await axiosInstance.get('/admin/me');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Change admin password
 * @param {Object} passwordData - Password data (currentPassword, newPassword)
 * @returns {Promise} API response
 */
export const changeAdminPassword = async passwordData => {
   try {
      const response = await axiosInstance.put('/admin/change-password', passwordData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Admin logout
 * @returns {Promise} API response
 */
export const adminLogout = async () => {
   try {
      const response = await axiosInstance.post('/admin/logout');
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN PACKAGE MANAGEMENT API SERVICES
// ============================================

/**
 * Create a new package (Admin only)
 * @param {Object} packageData - Package data
 * @returns {Promise} API response
 */
export const adminCreatePackage = async packageData => {
   try {
      const response = await axiosInstance.post('/admin/packages', packageData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all packages (Admin only)
 * @param {Object} params - Query parameters (filters, pagination)
 * @returns {Promise} API response
 */
export const adminGetAllPackages = async params => {
   try {
      const response = await axiosInstance.get('/admin/packages', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package by ID (Admin only)
 * @param {string} packageId - Package ID
 * @returns {Promise} API response
 */
export const adminGetPackageById = async packageId => {
   try {
      const response = await axiosInstance.get(`/admin/packages/${packageId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update package (Admin only)
 * @param {string} packageId - Package ID
 * @param {Object} packageData - Updated package data
 * @returns {Promise} API response
 */
export const adminUpdatePackage = async (packageId, packageData) => {
   try {
      const response = await axiosInstance.put(`/admin/packages/${packageId}`, packageData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete package (Admin only)
 * @param {string} packageId - Package ID
 * @returns {Promise} API response
 */
export const adminDeletePackage = async packageId => {
   try {
      const response = await axiosInstance.delete(`/admin/packages/${packageId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete packages (Admin only)
 * @param {string[]} packageIds - Array of package IDs
 * @returns {Promise} API response
 */
export const adminBulkDeletePackages = async packageIds => {
   try {
      const response = await axiosInstance.post('/admin/packages/bulk-delete', { packageIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN BOOKING MANAGEMENT API SERVICES
// ============================================

/**
 * Get all flight bookings (Admin only)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @returns {Promise} API response
 */
export const adminGetAllFlightBookings = async (queryParams = {}) => {
   try {
      const response = await axiosInstance.get('/admin/bookings/flight', { params: queryParams });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get flight booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @returns {Promise} API response
 */
export const adminGetFlightBookingById = async bookingId => {
   try {
      const response = await axiosInstance.get(`/admin/bookings/flight/${bookingId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all car bookings (Admin only)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @returns {Promise} API response
 */
export const adminGetAllCarBookings = async (queryParams = {}) => {
   try {
      const response = await axiosInstance.get('/admin/bookings/car', { params: queryParams });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get car booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @returns {Promise} API response
 */
export const adminGetCarBookingById = async bookingId => {
   try {
      const response = await axiosInstance.get(`/admin/bookings/car/${bookingId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all bus bookings (Admin only)
 * @returns {Promise} API response
 */
export const adminGetAllBusBookings = async (queryParams = {}) => {
   try {
      const response = await axiosInstance.get('/admin/bookings/bus', { params: queryParams });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get bus booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @returns {Promise} API response
 */
export const adminGetBusBookingById = async bookingId => {
   try {
      const response = await axiosInstance.get(`/admin/bookings/bus/${bookingId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all train bookings (Admin only)
 * @returns {Promise} API response
 */
export const adminGetAllTrainBookings = async (queryParams = {}) => {
   try {
      const response = await axiosInstance.get('/admin/bookings/train', { params: queryParams });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get train booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @returns {Promise} API response
 */
export const adminGetTrainBookingById = async bookingId => {
   try {
      const response = await axiosInstance.get(`/admin/bookings/train/${bookingId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all hotel bookings (Admin only)
 * @returns {Promise} API response
 */
export const adminGetAllHotelBookings = async (queryParams = {}) => {
   try {
      const response = await axiosInstance.get('/admin/bookings/hotel', { params: queryParams });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get hotel booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @returns {Promise} API response
 */
export const adminGetHotelBookingById = async bookingId => {
   try {
      const response = await axiosInstance.get(`/admin/bookings/hotel/${bookingId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update booking status (Admin only)
 * @param {string} bookingType - Type of booking (flight, car, bus, train, hotel)
 * @param {string} bookingId - Booking ID
 * @param {string} status - New status (pending, confirmed, cancelled, completed)
 * @returns {Promise} API response
 */
export const adminUpdateBookingStatus = async (bookingType, bookingId, status) => {
   try {
      const response = await axiosInstance.put(`/admin/bookings/${bookingType}/${bookingId}/status`, { status });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete flight bookings (Admin only)
 * @param {string[]} bookingIds - Array of flight booking IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteFlightBookings = async bookingIds => {
   try {
      const response = await axiosInstance.post('/admin/bookings/flight/bulk-delete', { bookingIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete car bookings (Admin only)
 * @param {string[]} bookingIds - Array of car booking IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteCarBookings = async bookingIds => {
   try {
      const response = await axiosInstance.post('/admin/bookings/car/bulk-delete', { bookingIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete bus bookings (Admin only)
 * @param {string[]} bookingIds - Array of bus booking IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteBusBookings = async bookingIds => {
   try {
      const response = await axiosInstance.post('/admin/bookings/bus/bulk-delete', { bookingIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete train bookings (Admin only)
 * @param {string[]} bookingIds - Array of train booking IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteTrainBookings = async bookingIds => {
   try {
      const response = await axiosInstance.post('/admin/bookings/train/bulk-delete', { bookingIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete hotel bookings (Admin only)
 * @param {string[]} bookingIds - Array of hotel booking IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteHotelBookings = async bookingIds => {
   try {
      const response = await axiosInstance.post('/admin/bookings/hotel/bulk-delete', { bookingIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN GALLERY API SERVICES
// ============================================

/**
 * Get all gallery items (Admin) with filters and pagination
 * @param {Object} params - Query parameters
 * @returns {Promise} API response
 */
export const adminGetAllGalleryItems = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/admin/gallery', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get single gallery item by ID (Admin)
 * @param {string} itemId - Gallery item ID
 * @returns {Promise} API response
 */
export const adminGetGalleryItemById = async itemId => {
   try {
      const response = await axiosInstance.get(`/admin/gallery/${itemId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create new gallery item (Admin)
 * @param {Object} itemData - Gallery item data
 * @returns {Promise} API response
 */
export const adminCreateGalleryItem = async itemData => {
   try {
      const response = await axiosInstance.post('/admin/gallery', itemData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update gallery item (Admin)
 * @param {string} itemId - Gallery item ID
 * @param {Object} itemData - Updated gallery item data
 * @returns {Promise} API response
 */
export const adminUpdateGalleryItem = async (itemId, itemData) => {
   try {
      const response = await axiosInstance.put(`/admin/gallery/${itemId}`, itemData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete gallery item (Admin)
 * @param {string} itemId - Gallery item ID
 * @returns {Promise} API response
 */
export const adminDeleteGalleryItem = async itemId => {
   try {
      const response = await axiosInstance.delete(`/admin/gallery/${itemId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete gallery items (Admin)
 * @param {Array} ids - Array of gallery item IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteGalleryItems = async ids => {
   try {
      const response = await axiosInstance.post('/admin/gallery/bulk-delete', { ids });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Toggle gallery item active status (Admin)
 * @param {string} itemId - Gallery item ID
 * @returns {Promise} API response
 */
export const adminToggleGalleryItemActive = async itemId => {
   try {
      const response = await axiosInstance.patch(`/admin/gallery/${itemId}/toggle-active`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get gallery statistics (Admin)
 * @returns {Promise} API response
 */
export const adminGetGalleryStats = async () => {
   try {
      const response = await axiosInstance.get('/admin/gallery/stats');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete single image from Cloudinary (Admin)
 * @param {string} imageUrl - Cloudinary image URL to delete
 * @returns {Promise} API response
 */
export const adminDeleteCloudinaryImage = async imageUrl => {
   try {
      const response = await axiosInstance.delete('/gallery/admin/cloudinary/image', {
         data: { url: imageUrl }
      });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete images from Cloudinary (Admin)
 * @param {Array<string>} imageUrls - Array of Cloudinary image URLs to delete
 * @returns {Promise} API response
 */
export const adminBulkDeleteCloudinaryImages = async imageUrls => {
   try {
      const response = await axiosInstance.post('/gallery/admin/cloudinary/bulk-delete', {
         urls: imageUrls
      });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN ENQUIRY MANAGEMENT API SERVICES
// ============================================

/**
 * Get all enquiries (Admin) with filters and pagination
 * @param {Object} params - Query parameters (status, search, startDate, endDate, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllEnquiries = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/enquiry/all', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update enquiry status (Admin)
 * @param {string} enquiryId - Enquiry ID
 * @param {Object} statusData - Status data (status, assignedTo, note)
 * @returns {Promise} API response
 */
export const adminUpdateEnquiryStatus = async (enquiryId, statusData) => {
   try {
      const response = await axiosInstance.put(`/enquiry/${enquiryId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete enquiries (Admin)
 * @param {string[]} ids - Array of enquiry IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteEnquiries = async ids => {
   try {
      const response = await axiosInstance.delete('/enquiry/bulk', { data: { ids } });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN TRIP REQUEST MANAGEMENT API SERVICES
// ============================================

/**
 * Get all trip requests (Admin) with filters and pagination
 * @param {Object} params - Query parameters (status, search, startDate, endDate, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllTripRequests = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/trip/all', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update trip request status (Admin)
 * @param {string} tripId - Trip request ID
 * @param {Object} statusData - Status data (status, adminNotes)
 * @returns {Promise} API response
 */
export const adminUpdateTripRequestStatus = async (tripId, statusData) => {
   try {
      const response = await axiosInstance.put(`/trip/${tripId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete trip requests (Admin)
 * @param {string[]} ids - Array of trip request IDs
 * @returns {Promise} API response
 */
export const adminBulkDeleteTripRequests = async ids => {
   try {
      const response = await axiosInstance.delete('/trip/bulk', { data: { ids } });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN PHONE SUBMISSION MANAGEMENT API SERVICES
// ============================================

/**
 * Get all phone submissions (Admin) with filters and pagination
 * @param {Object} params - Query parameters (status, campaignId, search, startDate, endDate, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllPhoneSubmissions = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/phone/all', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update phone submission status (Admin)
 * @param {string} submissionId - Phone submission ID
 * @param {Object} statusData - Status data (status)
 * @returns {Promise} API response
 */
export const adminUpdatePhoneSubmissionStatus = async (submissionId, statusData) => {
   try {
      const response = await axiosInstance.put(`/phone/${submissionId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete phone submissions (Admin)
 * @param {string[]} ids - Array of phone submission IDs
 * @returns {Promise} API response
 */
export const adminBulkDeletePhoneSubmissions = async ids => {
   try {
      const response = await axiosInstance.delete('/phone/bulk', { data: { ids } });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN AFFILIATION REQUEST MANAGEMENT API SERVICES
// ============================================

/**
 * Get all affiliation requests (Admin) with filters and pagination
 * @param {Object} params - Query parameters (status, businessType, search, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllAffiliationRequests = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/affiliation/all', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get affiliation request by ID (Admin)
 * @param {string} requestId - Affiliation request ID
 * @returns {Promise} API response
 */
export const adminGetAffiliationRequestById = async requestId => {
   try {
      const response = await axiosInstance.get(`/affiliation/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update affiliation request status (Admin)
 * @param {string} requestId - Affiliation request ID
 * @param {Object} statusData - Status data (status, adminNotes)
 * @returns {Promise} API response
 */
export const adminUpdateAffiliationStatus = async (requestId, statusData) => {
   try {
      const response = await axiosInstance.put(`/affiliation/${requestId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update affiliation request details (Admin)
 * @param {string} requestId - Affiliation request ID
 * @param {Object} updateData - Updated affiliation data
 * @returns {Promise} API response
 */
export const adminUpdateAffiliationRequest = async (requestId, updateData) => {
   try {
      const response = await axiosInstance.put(`/affiliation/${requestId}`, updateData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete affiliation request (Admin)
 * @param {string} requestId - Affiliation request ID
 * @returns {Promise} API response
 */
export const adminDeleteAffiliationRequest = async requestId => {
   try {
      const response = await axiosInstance.delete(`/affiliation/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get affiliation statistics (Admin)
 * @returns {Promise} API response
 */
export const adminGetAffiliationStats = async () => {
   try {
      const response = await axiosInstance.get('/affiliation/stats');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete affiliation requests (Admin)
 * @param {Array} requestIds - Array of affiliation request IDs to delete
 * @returns {Promise} API response
 */
export const adminBulkDeleteAffiliationRequests = async requestIds => {
   try {
      const response = await axiosInstance.delete('/affiliation/bulk', {
         data: { ids: requestIds }
      });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN PACKAGE REQUEST MANAGEMENT API SERVICES
// ============================================

/**
 * Get all package requests (Admin) with filters and pagination
 * @param {Object} params - Query parameters (status, packageId, search, startDate, endDate, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllPackageRequests = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/admin/package-requests', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package request by ID (Admin)
 * @param {string} requestId - Package request ID
 * @returns {Promise} API response
 */
export const adminGetPackageRequestById = async requestId => {
   try {
      const response = await axiosInstance.get(`/admin/package-requests/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update package request (Admin)
 * @param {string} requestId - Package request ID
 * @param {Object} updateData - Updated package request data
 * @returns {Promise} API response
 */
export const adminUpdatePackageRequest = async (requestId, updateData) => {
   try {
      const response = await axiosInstance.put(`/admin/package-requests/${requestId}`, updateData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update package request status (Admin)
 * @param {string} requestId - Package request ID
 * @param {Object} statusData - Status data (status, adminNotes, totalEstimatedPrice)
 * @returns {Promise} API response
 */
export const adminUpdatePackageRequestStatus = async (requestId, statusData) => {
   try {
      const response = await axiosInstance.patch(`/admin/package-requests/${requestId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete package request (Admin)
 * @param {string} requestId - Package request ID
 * @returns {Promise} API response
 */
export const adminDeletePackageRequest = async requestId => {
   try {
      const response = await axiosInstance.delete(`/admin/package-requests/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete package requests (Admin)
 * @param {Array} requestIds - Array of package request IDs to delete
 * @returns {Promise} API response
 */
export const adminBulkDeletePackageRequests = async requestIds => {
   try {
      const response = await axiosInstance.post('/admin/package-requests/bulk-delete', {
         ids: requestIds
      });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package request statistics (Admin)
 * @returns {Promise} API response
 */
export const adminGetPackageRequestStats = async () => {
   try {
      const response = await axiosInstance.get('/admin/package-requests/stats');
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN USER MANAGEMENT API SERVICES
// ============================================

/**
 * Get all users with pagination and filtering (Admin)
 * @param {Object} params - Query parameters (search, status, startDate, endDate, page, limit, sortBy, order)
 * @returns {Promise} API response
 */
export const adminGetAllUsers = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/admin/users', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ============================================
// ADMIN PAYMENT MANAGEMENT API SERVICES
// ============================================

/**
 * Get payment settings (Admin only)
 * @returns {Promise} API response
 */
export const adminGetPaymentSettings = async () => {
   try {
      const response = await axiosInstance.get('/payment/admin');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update payment settings (Admin only)
 * @param {Object} paymentData - Payment settings data (qrCodeUrl, isEnabled, upiId, instructions, reason)
 * @returns {Promise} API response
 */
export const adminUpdatePaymentSettings = async paymentData => {
   try {
      const response = await axiosInstance.put('/payment/admin', paymentData);
      return response.data;
   } catch (error) {
      throw error;
   }
};
