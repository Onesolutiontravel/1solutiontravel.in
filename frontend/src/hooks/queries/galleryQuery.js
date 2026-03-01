import { useQuery } from '@tanstack/react-query';
import { getAllGalleryItems, getGalleryItemById, getGalleryCategories, getGalleryBatches } from '@/services';

/**
 * Hook to fetch all gallery items with filters and pagination
 * @param {Object} params - Query parameters (search, category, batch, page, limit, sortBy, sortOrder)
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 */
export const useGetAllGalleryItems = (params = {}, options = {}) => {
   return useQuery({
      queryKey: ['gallery', 'items', params],
      queryFn: () => getAllGalleryItems(params),
      staleTime: 5 * 60 * 1000, // 5 minutes
      ...options,
   });
};

/**
 * Hook to fetch single gallery item by ID
 * @param {string} itemId - Gallery item ID
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 */
export const useGetGalleryItemById = (itemId, options = {}) => {
   return useQuery({
      queryKey: ['gallery', 'item', itemId],
      queryFn: () => getGalleryItemById(itemId),
      enabled: !!itemId,
      staleTime: 5 * 60 * 1000, // 5 minutes
      ...options,
   });
};

/**
 * Hook to fetch all gallery categories with counts
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 */
export const useGetGalleryCategories = (options = {}) => {
   return useQuery({
      queryKey: ['gallery', 'categories'],
      queryFn: () => getGalleryCategories(),
      staleTime: 10 * 60 * 1000, // 10 minutes
      ...options,
   });
};

/**
 * Hook to fetch all gallery batches
 * @param {Object} options - React Query options
 * @returns {Object} React Query result
 */
export const useGetGalleryBatches = (options = {}) => {
   return useQuery({
      queryKey: ['gallery', 'batches'],
      queryFn: () => getGalleryBatches(),
      staleTime: 10 * 60 * 1000, // 10 minutes
      ...options,
   });
};
