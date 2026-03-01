import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
   adminGetAllPackageRequests,
   adminGetPackageRequestById,
   adminUpdatePackageRequest,
   adminUpdatePackageRequestStatus,
   adminDeletePackageRequest,
   adminBulkDeletePackageRequests,
   adminGetPackageRequestStats
} from '@/services/admin';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';

// ============================================
// QUERY HOOKS
// ============================================

/**
 * Get all package requests with filters and pagination
 * @param {Object} params - Query parameters
 * @param {Object} options - React Query options
 */
export const useAdminGetAllPackageRequests = (params = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_PACKAGE_REQUESTS, params],
      queryFn: () => adminGetAllPackageRequests(params),
      staleTime: 30000, // 30 seconds
      ...options
   });
};

/**
 * Get package request by ID
 * @param {string} requestId - Package request ID
 * @param {Object} options - React Query options
 */
export const useAdminGetPackageRequestById = (requestId, options = {}) => {
   return useQuery({
      queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST, requestId],
      queryFn: () => adminGetPackageRequestById(requestId),
      enabled: !!requestId,
      staleTime: 60000, // 1 minute
      ...options
   });
};

/**
 * Get package request statistics
 * @param {Object} options - React Query options
 */
export const useAdminGetPackageRequestStats = (options = {}) => {
   return useQuery({
      queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST_STATS],
      queryFn: adminGetPackageRequestStats,
      staleTime: 60000, // 1 minute
      ...options
   });
};

// ============================================
// MUTATION HOOKS
// ============================================

/**
 * Update package request
 * @param {Object} options - React Query mutation options
 */
export const useAdminUpdatePackageRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: ({ requestId, updateData }) => adminUpdatePackageRequest(requestId, updateData),
      onSuccess: (data, variables) => {
         // Invalidate and refetch related queries
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST, variables.requestId] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST_STATS] });
      },
      ...options
   });
};

/**
 * Update package request status
 * @param {Object} options - React Query mutation options
 */
export const useAdminUpdatePackageRequestStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: ({ requestId, statusData }) => adminUpdatePackageRequestStatus(requestId, statusData),
      onSuccess: (data, variables) => {
         // Invalidate and refetch related queries
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST, variables.requestId] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST_STATS] });
      },
      ...options
   });
};

/**
 * Delete package request
 * @param {Object} options - React Query mutation options
 */
export const useAdminDeletePackageRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (requestId) => adminDeletePackageRequest(requestId),
      onSuccess: () => {
         // Invalidate and refetch related queries
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST_STATS] });
      },
      ...options
   });
};

/**
 * Bulk delete package requests
 * @param {Object} options - React Query mutation options
 */
export const useAdminBulkDeletePackageRequests = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationFn: (requestIds) => adminBulkDeletePackageRequests(requestIds),
      onSuccess: () => {
         // Invalidate and refetch related queries
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QueryKeys.ADMIN_PACKAGE_REQUEST_STATS] });
      },
      ...options
   });
};
