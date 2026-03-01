import axiosInstance from '../config/axios';

// ============================================
// PACKAGE API SERVICES
// ============================================

/**
 * Get all packages
 * @param {Object} params - Query parameters (filters, pagination)
 * @returns {Promise} API response
 */
export const getAllPackages = async params => {
   try {
      const response = await axiosInstance.get('/packages', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get package by ID
 * @param {string} packageId - Package ID
 * @returns {Promise} API response
 */
export const getPackageById = async packageId => {
   try {
      const response = await axiosInstance.get(`/packages/${packageId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Create new package (Admin only)
 * @param {Object} packageData - Package data
 * @returns {Promise} API response
 */
export const createPackage = async packageData => {
   try {
      const response = await axiosInstance.post('/packages', packageData);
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
export const updatePackage = async (packageId, packageData) => {
   try {
      const response = await axiosInstance.put(`/packages/${packageId}`, packageData);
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
export const deletePackage = async packageId => {
   try {
      const response = await axiosInstance.delete(`/packages/${packageId}`);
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
export const bulkDeletePackages = async packageIds => {
   try {
      const response = await axiosInstance.post('/packages/bulk-delete', { packageIds });
      return response.data;
   } catch (error) {
      throw error;
   }
};
