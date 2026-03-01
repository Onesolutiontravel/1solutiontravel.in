import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { adminUpdatePaymentSettings } from '@/services/admin';

// ============================================
// ADMIN PAYMENT MUTATION HOOKS
// ============================================

/**
 * Update payment settings mutation hook (Admin only)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdatePaymentSettings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_PAYMENT_SETTINGS],
      mutationFn: adminUpdatePaymentSettings,
      onSuccess: (data, variables, context) => {
         // Invalidate payment settings query to refetch
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_PAYMENT_SETTINGS] });

         // Also invalidate public QR code query in case it's cached
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ACTIVE_QR_CODE] });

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
