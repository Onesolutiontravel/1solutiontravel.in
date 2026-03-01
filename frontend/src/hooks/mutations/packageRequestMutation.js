import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   submitPackageRequest,
   updatePackageRequest,
   updatePackageRequestStatus,
   deletePackageRequest,
   bulkDeletePackageRequests,
} from '@/services/packageRequest';

// ============================================
// PACKAGE REQUEST MUTATION HOOKS
// ============================================

// ==================== CLIENT SIDE (PUBLIC) ====================

/**
 * Submit package request mutation hook (Client Side)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useSubmitPackageRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.SUBMIT_PACKAGE_REQUEST],
      mutationFn: submitPackageRequest,
      onSuccess: (data, variables, context) => {
         // Invalidate admin package requests list
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_STATS] });

         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

// ==================== ADMIN SIDE (PROTECTED) ====================

/**
 * Update package request mutation hook (Admin)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useUpdatePackageRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_PACKAGE_REQUEST],
      mutationFn: ({ requestId, updateData }) => updatePackageRequest(requestId, updateData),
      onSuccess: (data, variables, context) => {
         // Invalidate specific request and list
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_BY_ID, variables.requestId] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS] });

         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Update package request status mutation hook (Admin)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useUpdatePackageRequestStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_PACKAGE_REQUEST_STATUS],
      mutationFn: ({ requestId, status }) => updatePackageRequestStatus(requestId, status),
      onSuccess: (data, variables, context) => {
         // Invalidate specific request, list, and stats
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_BY_ID, variables.requestId] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_STATS] });

         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Delete package request mutation hook (Admin)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useDeletePackageRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_DELETE_PACKAGE_REQUEST],
      mutationFn: deletePackageRequest,
      onSuccess: (data, variables, context) => {
         // Invalidate list and stats
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_STATS] });

         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Bulk delete package requests mutation hook (Admin)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useBulkDeletePackageRequests = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_PACKAGE_REQUESTS],
      mutationFn: bulkDeletePackageRequests,
      onSuccess: (data, variables, context) => {
         // Invalidate list and stats
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_STATS] });

         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};
