import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { submitEnquiry } from '@/services/enquiry';

// ============================================
// ENQUIRY MUTATION HOOKS
// ============================================

/**
 * Submit enquiry mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useSubmitEnquiry = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.SUBMIT_ENQUIRY],
      mutationFn: submitEnquiry,
      onSuccess: (data, variables, context) => {
         // Invalidate enquiries list if admin
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ALL_ENQUIRIES] });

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
