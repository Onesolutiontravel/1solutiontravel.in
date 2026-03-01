import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   registerUser,
   verifyOTP,
   loginUser,
   logoutUser,
   forgotPassword,
   resetPassword,
   resendOTP,
   changePassword,
} from '@/services/auth';

// ============================================
// AUTHENTICATION MUTATION HOOKS
// ============================================

/**
 * Register user mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useRegisterUser = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.REGISTER_USER],
      mutationFn: registerUser,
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

/**
 * Verify OTP mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useVerifyOTP = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.VERIFY_OTP],
      mutationFn: verifyOTP,
      onSuccess: (data, variables, context) => {
         // Invalidate current user query after successful verification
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

/**
 * Login user mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useLoginUser = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.LOGIN_USER],
      mutationFn: loginUser,
      onSuccess: (data, variables, context) => {
         // Invalidate current user query after successful login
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

/**
 * Logout user mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useLogoutUser = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.LOGOUT_USER],
      mutationFn: logoutUser,
      onSuccess: (data, variables, context) => {
         // Clear all cached queries after logout
         queryClient.clear();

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

/**
 * Forgot password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useForgotPassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.FORGOT_PASSWORD],
      mutationFn: forgotPassword,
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

/**
 * Reset password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useResetPassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.RESET_PASSWORD],
      mutationFn: resetPassword,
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

/**
 * Resend OTP mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useResendOTP = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.RESEND_OTP],
      mutationFn: resendOTP,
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

/**
 * Change password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useChangePassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.CHANGE_PASSWORD],
      mutationFn: changePassword,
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
