import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   adminCreateGalleryItem,
   adminUpdateGalleryItem,
   adminDeleteGalleryItem,
   adminBulkDeleteGalleryItems,
   adminToggleGalleryItemActive,
} from '@/services/admin';

// ============================================
// ADMIN GALLERY MUTATION HOOKS
// ============================================

/**
 * Create gallery item mutation hook (Admin)
 * @param {Object} options - Mutation options
 * @returns {Object} Mutation object
 */
export const useAdminCreateGalleryItem = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (itemData) => adminCreateGalleryItem(itemData),
      onSuccess: (data, variables, context) => {
         // Invalidate all gallery queries to refetch
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_STATS],
         });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: options.onError,
      onSettled: options.onSettled,
   });
};

/**
 * Update gallery item mutation hook (Admin)
 * @param {Object} options - Mutation options
 * @returns {Object} Mutation object
 */
export const useAdminUpdateGalleryItem = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: ({ itemId, itemData }) => adminUpdateGalleryItem(itemId, itemData),
      onSuccess: (data, variables, context) => {
         // Invalidate all gallery queries
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_ITEM_BY_ID, variables.itemId],
         });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: options.onError,
      onSettled: options.onSettled,
   });
};

/**
 * Delete gallery item mutation hook (Admin)
 * @param {Object} options - Mutation options
 * @returns {Object} Mutation object
 */
export const useAdminDeleteGalleryItem = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (itemId) => adminDeleteGalleryItem(itemId),
      onSuccess: (data, variables, context) => {
         // Invalidate all gallery queries
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_STATS],
         });

         // Remove specific gallery item from cache
         queryClient.removeQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_ITEM_BY_ID, variables],
         });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: options.onError,
      onSettled: options.onSettled,
   });
};

/**
 * Bulk delete gallery items mutation hook (Admin)
 * @param {Object} options - Mutation options
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteGalleryItems = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (ids) => adminBulkDeleteGalleryItems(ids),
      onSuccess: (data, variables, context) => {
         // Invalidate all gallery queries
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_STATS],
         });

         // Remove specific gallery items from cache
         variables.forEach((itemId) => {
            queryClient.removeQueries({
               queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_ITEM_BY_ID, itemId],
            });
         });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: options.onError,
      onSettled: options.onSettled,
   });
};

/**
 * Toggle gallery item active status mutation hook (Admin)
 * @param {Object} options - Mutation options
 * @returns {Object} Mutation object
 */
export const useAdminToggleGalleryItemActive = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (itemId) => adminToggleGalleryItemActive(itemId),
      onSuccess: (data, variables, context) => {
         // Invalidate all gallery queries
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_ALL_GALLERY_ITEMS],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_ITEM_BY_ID, variables],
         });
         queryClient.invalidateQueries({
            queryKey: [QUERY_KEYS.ADMIN_GET_GALLERY_STATS],
         });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: options.onError,
      onSettled: options.onSettled,
   });
};
