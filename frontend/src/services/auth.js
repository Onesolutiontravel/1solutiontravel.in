import axiosInstance from '../config/axios';

// ============================================
// AUTHENTICATION API SERVICES
// ============================================

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise} API response
 */
export const registerUser = async userData => {
   try {
      const response = await axiosInstance.post('/user/register', userData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Verify OTP after registration
 * @param {Object} otpData - OTP verification data (userId, otp)
 * @returns {Promise} API response
 */
export const verifyOTP = async otpData => {
   try {
      const response = await axiosInstance.post('/user/verify-otp', otpData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Login user
 * @param {Object} credentials - Login credentials (email, password)
 * @returns {Promise} API response
 */
export const loginUser = async credentials => {
   try {
      const response = await axiosInstance.post('/user/login', credentials);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Logout user
 * @returns {Promise} API response
 */
export const logoutUser = async () => {
   try {
      const response = await axiosInstance.post('/user/logout');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Request password reset (send OTP)
 * @param {string} email - User email
 * @returns {Promise} API response
 */
export const forgotPassword = async email => {
   try {
      const response = await axiosInstance.post('/user/forgot-password', { email });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Reset password with OTP
 * @param {Object} resetData - Reset data (email, otp, newPassword)
 * @returns {Promise} API response
 */
export const resetPassword = async resetData => {
   try {
      const response = await axiosInstance.post('/user/reset-password', resetData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Resend OTP for verification
 * @param {string} userId - User ID
 * @returns {Promise} API response
 */
export const resendOTP = async userId => {
   try {
      const response = await axiosInstance.post('/user/resend-otp', { userId });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get current authenticated user
 * @returns {Promise} API response
 */
export const getCurrentUser = async () => {
   try {
      const response = await axiosInstance.get('/user/me');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Change user password
 * @param {Object} passwordData - Password data (currentPassword, newPassword)
 * @returns {Promise} API response
 */
export const changePassword = async passwordData => {
   try {
      const response = await axiosInstance.put('/user/change-password', passwordData);
      return response.data;
   } catch (error) {
      throw error;
   }
};