import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { submitAffiliationRequest } from '@/services/affiliation';

// ============================================
// AFFILIATION MUTATION HOOKS
// ============================================

/**
 * Submit affiliation request mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useSubmitAffiliationRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.SUBMIT_AFFILIATION_REQUEST],
      mutationFn: submitAffiliationRequest,
      onSuccess: (data, variables, context) => {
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
