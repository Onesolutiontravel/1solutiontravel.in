import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { adminGetPaymentSettings } from '@/services/admin';
import { getActiveQRCode } from '@/services/payment';

// ============================================
// ADMIN PAYMENT QUERY HOOKS
// ============================================

/**
 * Get payment settings (Admin) query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetPaymentSettings = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_PAYMENT_SETTINGS],
      queryFn: () => adminGetPaymentSettings(),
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

// ============================================
// PUBLIC PAYMENT QUERY HOOKS
// ============================================

/**
 * Get active QR code (Public) query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetActiveQRCode = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_ACTIVE_QR_CODE],
      queryFn: () => getActiveQRCode(),
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      retry: 2, // Retry failed requests twice
      ...options,
   });
};
