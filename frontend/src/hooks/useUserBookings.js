import { useQuery } from '@tanstack/react-query';
import { getUserBookings } from '@/services/user';

/**
 * Custom hook to fetch user bookings using React Query
 * @param {Object} params - Query parameters (page, limit, sortBy, sortOrder, type)
 * @returns {Object} Query result with bookings data, loading state, and error
 */
export const useUserBookings = (params = {}) => {
   return useQuery({
      queryKey: ['userBookings', params],
      queryFn: () => getUserBookings(params),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      refetchOnWindowFocus: false,
      retry: 2,
   });
};
