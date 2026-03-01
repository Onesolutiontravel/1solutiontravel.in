import axiosInstance from '../config/axios';

// ============================================
// USER PROFILE API SERVICES
// ============================================

/**
 * Get user profile
 * @returns {Promise} API response
 */
export const getUserProfile = async () => {
   try {
      const response = await axiosInstance.get('/user/profile');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update user profile
 * @param {Object} profileData - Profile data to update
 * @returns {Promise} API response
 */
export const updateUserProfile = async profileData => {
   try {
      const response = await axiosInstance.put('/user/profile', profileData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get available students list
 * @returns {Promise} API response
 */
export const getAvailableStudents = async () => {
   try {
      const response = await axiosInstance.get('/user/available');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get user bookings (all types: flight, car, bus, train, hotel)
 * @param {Object} params - Query parameters (page, limit, sortBy, sortOrder, type)
 * @returns {Promise} API response
 */
export const getUserBookings = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/user/bookings', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};
