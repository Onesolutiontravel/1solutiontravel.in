import axiosInstance from '../config/axios';

// ============================================
// PACKAGE REQUEST API SERVICES
// ============================================

// ==================== CLIENT SIDE (PUBLIC) ====================

/**
 * Submit new package request (Client Side)
 * @param {Object} requestData - Package request form data
 * @returns {Promise} API response
 */
export const submitPackageRequest = async requestData => {
   try {
      const response = await axiosInstance.post('/package-request/create', requestData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

// ==================== ADMIN SIDE (PROTECTED) ====================

/**
 * Get all package requests with filters (Admin only)
 * @param {Object} params - Query parameters (filters, pagination)
 * @returns {Promise} API response
 */
export const getAllPackageRequests = async params => {
   try {
      const response = await axiosInstance.get('/admin/package-requests', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package request by ID (Admin only)
 * @param {string} requestId - Package request ID
 * @returns {Promise} API response
 */
export const getPackageRequestById = async requestId => {
   try {
      const response = await axiosInstance.get(`/admin/package-requests/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update package request (Admin only)
 * @param {string} requestId - Package request ID
 * @param {Object} updateData - Data to update (totalEstimatedPrice, adminNotes)
 * @returns {Promise} API response
 */
export const updatePackageRequest = async (requestId, updateData) => {
   try {
      const response = await axiosInstance.put(`/admin/package-requests/${requestId}`, updateData);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Update package request status (Admin only)
 * @param {string} requestId - Package request ID
 * @param {string} status - New status (pending, contacted, confirmed, cancelled, completed)
 * @returns {Promise} API response
 */
export const updatePackageRequestStatus = async (requestId, status) => {
   try {
      const response = await axiosInstance.patch(`/admin/package-requests/${requestId}/status`, { status });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Delete package request (Admin only)
 * @param {string} requestId - Package request ID
 * @returns {Promise} API response
 */
export const deletePackageRequest = async requestId => {
   try {
      const response = await axiosInstance.delete(`/admin/package-requests/${requestId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Bulk delete package requests (Admin only)
 * @param {string[]} requestIds - Array of package request IDs
 * @returns {Promise} API response
 */
export const bulkDeletePackageRequests = async requestIds => {
   try {
      const response = await axiosInstance.post('/admin/package-requests/bulk-delete', { ids: requestIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package request statistics (Admin only)
 * @returns {Promise} API response with stats
 */
export const getPackageRequestStats = async () => {
   try {
      const response = await axiosInstance.get('/admin/package-requests/stats');
      return response.data;
   } catch (error) {
      throw error;
   }
};
