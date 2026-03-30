import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { getAllPackages, getPackageById } from '@/services/package';

/**
 * Hook to fetch all packages with filters and pagination
 * @param {Object} params - Query parameters (category, search, page, limit, etc.)
 * @param {Object} options - Extra React Query options (enabled, placeholderData, etc.)
 * @returns {Object} React Query result
 */
export const usePackages = (params = {}, options = {}) => {
   return useQuery({
      queryKey: ['packages', params],
      queryFn: () => getAllPackages(params),
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
      ...options,
   });
};

/**
 * Hook to fetch packages with infinite scrolling
 * @param {Object} params - Base query parameters (category, search, limit, etc.)
 * @param {Object} options - Extra React Query options
 * @returns {Object} React Query infinite result
 */
export const useInfinitePackages = (params = {}, options = {}) => {
   return useInfiniteQuery({
      queryKey: ['packages-infinite', params],
      initialPageParam: null,
      queryFn: ({ pageParam }) => getAllPackages({
         ...params,
         ...(pageParam !== null ? { cursor: pageParam } : {}),
      }),
      getNextPageParam: (lastPage) => {
         const pagination = lastPage?.data?.pagination;

         if (!pagination?.hasNextPage || pagination?.nextCursor == null) {
            return undefined;
         }

         return pagination.nextCursor;
      },
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,
      ...options,
   });
};

/**
 * Hook to fetch a single package by ID
 * @param {string} packageId - Package ID
 * @returns {Object} React Query result
 */
export const usePackage = (packageId) => {
   return useQuery({
      queryKey: ['package', packageId],
      queryFn: () => getPackageById(packageId),
      enabled: !!packageId, // Only fetch if packageId exists
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes
      retry: 2,
   });
};
