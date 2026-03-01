import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { getUserProfile, getAvailableStudents } from '@/services/user';

// ============================================
// USER QUERY HOOKS
// ============================================

/**
 * Get user profile query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetUserProfile = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_USER_PROFILE],
      queryFn: getUserProfile,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      ...options,
   });
};

/**
 * Get available students query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetAvailableStudents = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_AVAILABLE_STUDENTS],
      queryFn: getAvailableStudents,
      staleTime: 3 * 60 * 1000, // 3 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: false,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      ...options,
   });
};
