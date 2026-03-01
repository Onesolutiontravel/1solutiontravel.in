import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { createPackage, updatePackage, deletePackage, bulkDeletePackages } from '@/services/package';

// ============================================
// PACKAGE MUTATION HOOKS
// ============================================

/**
 * Create package mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useCreatePackage = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_PACKAGE],
      mutationFn: createPackage,
      onSuccess: (data, variables, context) => {
         // Invalidate packages list to refetch with new package
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_PACKAGES] });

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
 * Update package mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useUpdatePackage = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.UPDATE_PACKAGE],
      mutationFn: ({ packageId, packageData }) => updatePackage(packageId, packageData),
      onSuccess: (data, variables, context) => {
         // Invalidate both list and specific package queries
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_PACKAGES] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_PACKAGE_BY_ID, variables.packageId] });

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
 * Delete package mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useDeletePackage = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.DELETE_PACKAGE],
      mutationFn: deletePackage,
      onSuccess: (data, variables, context) => {
         // Invalidate packages list after deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_PACKAGES] });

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
 * Bulk delete packages mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useBulkDeletePackages = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.BULK_DELETE_PACKAGES],
      mutationFn: bulkDeletePackages,
      onSuccess: (data, variables, context) => {
         // Invalidate packages list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_PACKAGES] });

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
