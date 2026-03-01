import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import { updateUserProfile } from '@/services/user';

// ============================================
// USER MUTATION HOOKS
// ============================================

/**
 * Update user profile mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useUpdateUserProfile = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.UPDATE_USER_PROFILE],
      mutationFn: updateUserProfile,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch user profile
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_PROFILE] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_CURRENT_USER] });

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
