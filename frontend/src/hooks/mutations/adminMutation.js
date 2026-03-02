import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   adminLogin,
   adminVerifyOTP,
   adminResendOTP,
   adminLogout,
   changeAdminPassword,
   adminForgotPassword,
   adminResetPassword,
   adminDeletePackage,
   adminBulkDeletePackages,
   adminBulkDeleteFlightBookings,
   adminBulkDeleteCarBookings,
   adminBulkDeleteBusBookings,
   adminBulkDeleteTrainBookings,
   adminBulkDeleteHotelBookings,
   adminBulkDeleteEnquiries,
   adminUpdateEnquiryStatus,
   adminBulkDeleteTripRequests,
   adminUpdateTripRequestStatus,
   adminBulkDeletePhoneSubmissions,
   adminUpdatePhoneSubmissionStatus,
   adminBulkDeleteAffiliationRequests,
   adminDeleteAffiliationRequest,
   adminUpdateAffiliationStatus,
   adminUpdateAffiliationRequest,
} from '@/services/admin';

// ============================================
// ADMIN AUTHENTICATION MUTATION HOOKS
// ============================================

/**
 * Admin login mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminLogin = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_LOGIN],
      mutationFn: adminLogin,
      onSuccess: (data, variables, context) => {
         // Invalidate admin profile query after successful login
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ADMIN_PROFILE] });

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
 * Admin verify OTP mutation hook (2FA step 2)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminVerifyOTP = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_VERIFY_OTP],
      mutationFn: adminVerifyOTP,
      onSuccess: (data, variables, context) => {
         // Invalidate admin profile after successful OTP verification
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_ADMIN_PROFILE] });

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
 * Admin resend OTP mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminResendOTP = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_RESEND_OTP],
      mutationFn: adminResendOTP,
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
 * Admin logout mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminLogout = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_LOGOUT],
      mutationFn: adminLogout,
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
 * Change admin password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useChangeAdminPassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.CHANGE_ADMIN_PASSWORD],
      mutationFn: changeAdminPassword,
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
 * Admin forgot password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminForgotPassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_FORGOT_PASSWORD],
      mutationFn: adminForgotPassword,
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
 * Admin reset password mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminResetPassword = (options = {}) => {
   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_RESET_PASSWORD],
      mutationFn: adminResetPassword,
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

// ============================================
// ADMIN PACKAGE MUTATION HOOKS
// ============================================

/**
 * Admin delete package mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminDeletePackage = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_DELETE_PACKAGE],
      mutationFn: adminDeletePackage,
      onSuccess: (data, variables, context) => {
         // Invalidate admin packages list after deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGES] });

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
 * Admin bulk delete packages mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeletePackages = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_PACKAGES],
      mutationFn: adminBulkDeletePackages,
      onSuccess: (data, variables, context) => {
         // Invalidate admin packages list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PACKAGES] });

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

// ============================================
// ADMIN BOOKING MUTATION HOOKS
// ============================================

/**
 * Admin bulk delete flight bookings mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteFlightBookings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_FLIGHT_BOOKINGS],
      mutationFn: adminBulkDeleteFlightBookings,
      onSuccess: (data, variables, context) => {
         // Invalidate admin flight bookings list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_FLIGHT_BOOKINGS] });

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
 * Admin bulk delete car bookings mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteCarBookings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_CAR_BOOKINGS],
      mutationFn: adminBulkDeleteCarBookings,
      onSuccess: (data, variables, context) => {
         // Invalidate admin car bookings list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_CAR_BOOKINGS] });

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
 * Admin bulk delete bus bookings mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteBusBookings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_BUS_BOOKINGS],
      mutationFn: adminBulkDeleteBusBookings,
      onSuccess: (data, variables, context) => {
         // Invalidate admin bus bookings list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_BUS_BOOKINGS] });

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
 * Admin bulk delete train bookings mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteTrainBookings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_TRAIN_BOOKINGS],
      mutationFn: adminBulkDeleteTrainBookings,
      onSuccess: (data, variables, context) => {
         // Invalidate admin train bookings list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_TRAIN_BOOKINGS] });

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
 * Admin bulk delete hotel bookings mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteHotelBookings = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_HOTEL_BOOKINGS],
      mutationFn: adminBulkDeleteHotelBookings,
      onSuccess: (data, variables, context) => {
         // Invalidate admin hotel bookings list after bulk deletion
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_HOTEL_BOOKINGS] });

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

// ============================================
// ADMIN ENQUIRY MUTATION HOOKS
// ============================================

/**
 * Admin update enquiry status mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdateEnquiryStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_ENQUIRY_STATUS],
      mutationFn: ({ enquiryId, statusData }) => adminUpdateEnquiryStatus(enquiryId, statusData),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_ENQUIRIES] });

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
 * Admin bulk delete enquiries mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteEnquiries = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_ENQUIRIES],
      mutationFn: adminBulkDeleteEnquiries,
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_ENQUIRIES] });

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

// ============================================
// ADMIN TRIP REQUEST MUTATION HOOKS
// ============================================

/**
 * Admin update trip request status mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdateTripRequestStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_TRIP_REQUEST_STATUS],
      mutationFn: ({ tripId, statusData }) => adminUpdateTripRequestStatus(tripId, statusData),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_TRIP_REQUESTS] });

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
 * Admin bulk delete trip requests mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteTripRequests = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_TRIP_REQUESTS],
      mutationFn: adminBulkDeleteTripRequests,
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_TRIP_REQUESTS] });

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

// ============================================
// ADMIN PHONE SUBMISSION MUTATION HOOKS
// ============================================

/**
 * Admin update phone submission status mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdatePhoneSubmissionStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_PHONE_SUBMISSION_STATUS],
      mutationFn: ({ submissionId, statusData }) => adminUpdatePhoneSubmissionStatus(submissionId, statusData),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PHONE_SUBMISSIONS] });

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
 * Admin bulk delete phone submissions mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeletePhoneSubmissions = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_PHONE_SUBMISSIONS],
      mutationFn: adminBulkDeletePhoneSubmissions,
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PHONE_SUBMISSIONS] });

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

// ============================================
// ADMIN AFFILIATION REQUEST MUTATION HOOKS
// ============================================

/**
 * Admin update affiliation status mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdateAffiliationStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_AFFILIATION_STATUS],
      mutationFn: ({ requestId, statusData }) => adminUpdateAffiliationStatus(requestId, statusData),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_AFFILIATION_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_AFFILIATION_STATS] });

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
 * Admin update affiliation request mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminUpdateAffiliationRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_UPDATE_AFFILIATION_REQUEST],
      mutationFn: ({ requestId, updateData }) => adminUpdateAffiliationRequest(requestId, updateData),
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_AFFILIATION_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_AFFILIATION_REQUEST_BY_ID, variables.requestId] });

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
 * Admin delete affiliation request mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminDeleteAffiliationRequest = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_DELETE_AFFILIATION_REQUEST],
      mutationFn: adminDeleteAffiliationRequest,
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_AFFILIATION_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_AFFILIATION_STATS] });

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
 * Admin bulk delete affiliation requests mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object
 */
export const useAdminBulkDeleteAffiliationRequests = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.ADMIN_BULK_DELETE_AFFILIATION_REQUESTS],
      mutationFn: adminBulkDeleteAffiliationRequests,
      onSuccess: (data, variables, context) => {
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_ALL_AFFILIATION_REQUESTS] });
         queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.ADMIN_GET_AFFILIATION_STATS] });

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
