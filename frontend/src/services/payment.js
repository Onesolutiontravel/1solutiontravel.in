import axiosInstance from '../config/axios';

// ============================================
// PUBLIC PAYMENT API SERVICES
// ============================================

/**
 * Get active QR code for public display
 * @returns {Promise} API response
 */
export const getActiveQRCode = async () => {
   try {
      const response = await axiosInstance.get('/payment');
      return response.data;
   } catch (error) {
      throw error;
   }
};
