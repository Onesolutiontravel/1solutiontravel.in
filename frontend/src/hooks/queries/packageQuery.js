import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { getAllPackages, getPackageById } from '@/services/package';

// ============================================
// PACKAGE QUERY HOOKS
// ============================================

/**
 * Get all packages query hook
 * @param {Object} params - Query parameters (filters, pagination)
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetAllPackages = (params = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_ALL_PACKAGES, params],
      queryFn: () => getAllPackages(params),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      ...options,
   });
};

/**
 * Get package by ID query hook
 * @param {string} packageId - Package ID
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetPackageById = (packageId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_PACKAGE_BY_ID, packageId],
      queryFn: () => getPackageById(packageId),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      enabled: !!packageId, // Only run query if packageId exists
      ...options,
   });
};
