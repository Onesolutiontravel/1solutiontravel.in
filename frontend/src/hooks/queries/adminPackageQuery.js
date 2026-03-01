import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   adminGetAllPackages,
   adminGetPackageById,
} from '@/services/admin';

// ============================================
// ADMIN PACKAGE QUERY HOOKS
// ============================================

/**
 * Get all packages (Admin) query hook
 * @param {Object} params - Query parameters (filters, pagination)
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllPackages = (params = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGES, params],
      queryFn: () => adminGetAllPackages(params),
      staleTime: 2 * 60 * 1000, // 2 minutes
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      ...options,
   });
};

/**
 * Get package by ID (Admin) query hook
 * @param {string} packageId - Package ID
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetPackageById = (packageId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_PACKAGE_BY_ID, packageId],
      queryFn: () => adminGetPackageById(packageId),
      staleTime: 2 * 60 * 1000, // 2 minutes
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      enabled: !!packageId, // Only run query if packageId exists
      ...options,
   });
};
