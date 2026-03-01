import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { getCurrentUser } from '@/services/auth';

// ============================================
// AUTHENTICATION QUERY HOOKS
// ============================================

/**
 * Get current authenticated user query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetCurrentUser = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_CURRENT_USER],
      queryFn: getCurrentUser,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      retry: 1,
      ...options,
   });
};
