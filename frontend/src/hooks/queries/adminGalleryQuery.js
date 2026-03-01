import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   adminGetAllGalleryItems,
   adminGetGalleryItemById,
   adminGetGalleryStats,
} from '@/services/admin';

// ============================================
// ADMIN GALLERY QUERY HOOKS
// ============================================

/**
 * Get all gallery items (Admin) query hook
 * @param {Object} params - Query parameters (filters, pagination)
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllGalleryItems = (params = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS, params],
      queryFn: () => adminGetAllGalleryItems(params),
      staleTime: 2 * 60 * 1000, // 2 minutes
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      ...options,
   });
};

/**
 * Get single gallery item by ID (Admin) query hook
 * @param {string} itemId - Gallery item ID
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetGalleryItemById = (itemId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_ITEM_BY_ID, itemId],
      queryFn: () => adminGetGalleryItemById(itemId),
      enabled: !!itemId,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      refetchOnReconnect: true,
      refetchInterval: false,
      ...options,
   });
};

/**
 * Get gallery statistics (Admin) query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetGalleryStats = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_STATS],
      queryFn: () => adminGetGalleryStats(),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      ...options,
   });
};
