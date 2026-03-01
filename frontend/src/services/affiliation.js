import axiosInstance from '../config/axios';

// ============================================
// AFFILIATION API SERVICES
// ============================================

/**
 * Submit affiliation request
 * @param {Object} affiliationData - Affiliation request form data
 * @returns {Promise} API response
 */
export const submitAffiliationRequest = async affiliationData => {
   try {
      const response = await axiosInstance.post('/affiliation/request', affiliationData);
      return response.data;
   } catch (error) {
      throw error;
   }
};