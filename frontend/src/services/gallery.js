import axiosInstance from '@/config/axios';

// ============================================
// PUBLIC GALLERY API SERVICES
// ============================================

/**
 * Get all gallery items (Public) with filters and pagination
 * @param {Object} params - Query parameters (search, category, batch, page, limit, sortBy, sortOrder)
 * @returns {Promise} API response with gallery items
 */
export const getAllGalleryItems = async (params = {}) => {
   try {
      const response = await axiosInstance.get('/gallery', { params });
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get single gallery item by ID (Public)
 * @param {string} itemId - Gallery item ID
 * @returns {Promise} API response with gallery item details
 */
export const getGalleryItemById = async (itemId) => {
   try {
      const response = await axiosInstance.get(`/gallery/${itemId}`);
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all gallery categories with counts
 * @returns {Promise} API response with categories list
 */
export const getGalleryCategories = async () => {
   try {
      const response = await axiosInstance.get('/gallery/categories/list');
      return response.data;
   } catch (error) {
      throw error;
   }
};

/**
 * Get all gallery batches
 * @returns {Promise} API response with batches list
 */
export const getGalleryBatches = async () => {
   try {
      const response = await axiosInstance.get('/gallery/batches/list');
      return response.data;
   } catch (error) {
      throw error;
   }
};
