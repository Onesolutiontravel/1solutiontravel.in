import axiosInstance from '../config/axios';

// ============================================
// TRIP PLANNING API SERVICES
// ============================================

/**
 * Submit trip planning request
 * @param {Object} tripData - Trip planning request form data
 * @returns {Promise} API response
 */
export const submitTripRequest = async tripData => {
   try {
      const response = await axiosInstance.post('/trip/request', tripData);
      return response.data;
   } catch (error) {
      throw error;
   }
};
