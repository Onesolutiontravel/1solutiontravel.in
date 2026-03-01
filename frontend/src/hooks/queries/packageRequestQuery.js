import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   getAllPackageRequests,
   getPackageRequestById,
   getPackageRequestStats,
} from '@/services/packageRequest';

// ============================================
// PACKAGE REQUEST QUERY HOOKS (ADMIN)
// ============================================

/**
 * Get all package requests query hook (Admin)
 * @param {Object} params - Query parameters (filters, pagination)
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetAllPackageRequests = (params = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGE_REQUESTS, params],
      queryFn: () => getAllPackageRequests(params),
      staleTime: 2 * 60 * 1000, // 2 minutes
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      ...options,
   });
};

/**
 * Get package request by ID query hook (Admin)
 * @param {string} requestId - Package request ID
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetPackageRequestById = (requestId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_BY_ID, requestId],
      queryFn: () => getPackageRequestById(requestId),
      staleTime: 2 * 60 * 1000, // 2 minutes
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      enabled: !!requestId, // Only run query if requestId exists
      ...options,
   });
};

/**
 * Get package request statistics query hook (Admin)
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetPackageRequestStats = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_REQUEST_STATS],
      queryFn: getPackageRequestStats,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: 30 * 60 * 1000, // Auto-refresh every 30 minutes
      refetchIntervalInBackground: false,
      ...options,
   });
};
