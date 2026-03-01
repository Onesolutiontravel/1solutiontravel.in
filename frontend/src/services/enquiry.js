import axiosInstance from '../config/axios';

// ============================================
// ENQUIRY API SERVICES
// ============================================

/**
 * Submit new enquiry
 * @param {Object} enquiryData - Enquiry form data
 * @returns {Promise} API response
 */
export const submitEnquiry = async enquiryData => {
   try {
      const response = await axiosInstance.post('/enquiry/create', enquiryData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all enquiries (Admin only)
 * @param {Object} params - Query parameters (filters, pagination)
 * @returns {Promise} API response
 */
export const getAllEnquiries = async params => {
   try {
      const response = await axiosInstance.get('/enquiries', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get enquiry by ID
 * @param {string} enquiryId - Enquiry ID
 * @returns {Promise} API response
 */
export const getEnquiryById = async enquiryId => {
   try {
      const response = await axiosInstance.get(`/enquiries/${enquiryId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update enquiry status (Admin only)
 * @param {string} enquiryId - Enquiry ID
 * @param {Object} statusData - Status update data
 * @returns {Promise} API response
 */
export const updateEnquiryStatus = async (enquiryId, statusData) => {
   try {
      const response = await axiosInstance.put(`/enquiries/${enquiryId}/status`, statusData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete enquiry (Admin only)
 * @param {string} enquiryId - Enquiry ID
 * @returns {Promise} API response
 */
export const deleteEnquiry = async enquiryId => {
   try {
      const response = await axiosInstance.delete(`/enquiries/${enquiryId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};
