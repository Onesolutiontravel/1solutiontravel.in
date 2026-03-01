import { useMutation, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   createFlightBooking,
   createCarBooking,
   createBusBooking,
   createTrainBooking,
   createHotelBooking,
} from '@/services/booking';
import { adminUpdateBookingStatus } from '@/services/admin';

// ============================================
// BOOKING MUTATION HOOKS
// ============================================

/**
 * Create flight booking mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateFlightBooking = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_FLIGHT_BOOKING],
      mutationFn: createFlightBooking,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch relevant queries if needed
         // queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_BOOKINGS] });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Create car booking mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateCarBooking = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_CAR_BOOKING],
      mutationFn: createCarBooking,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch relevant queries if needed
         // queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_BOOKINGS] });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Create bus booking mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateBusBooking = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_BUS_BOOKING],
      mutationFn: createBusBooking,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch relevant queries if needed
         // queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_BOOKINGS] });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Create train booking mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateTrainBooking = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_TRAIN_BOOKING],
      mutationFn: createTrainBooking,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch relevant queries if needed
         // queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_BOOKINGS] });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Create hotel booking mutation hook
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 */
export const useCreateHotelBooking = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.CREATE_HOTEL_BOOKING],
      mutationFn: createHotelBooking,
      onSuccess: (data, variables, context) => {
         // Invalidate and refetch relevant queries if needed
         // queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_USER_BOOKINGS] });

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};

/**
 * Update booking status mutation hook (Admin only)
 * @param {Object} options - Mutation options (onSuccess, onError, etc.)
 * @returns {Object} Mutation object with mutate, isLoading, error, etc.
 * @example
 * const { mutate } = useUpdateBookingStatus({
 *    onSuccess: () => { console.log('Status updated!'); }
 * });
 * mutate({ bookingType: 'flight', bookingId: '123', status: 'confirmed' });
 */
export const useUpdateBookingStatus = (options = {}) => {
   const queryClient = useQueryClient();

   return useMutation({
      mutationKey: [QUERY_KEYS.UPDATE_BOOKING_STATUS],
      mutationFn: ({ bookingType, bookingId, status }) =>
         adminUpdateBookingStatus(bookingType, bookingId, status),
      onSuccess: (data, variables, context) => {
         // Invalidate the specific booking type query to refresh the data
         const { bookingType } = variables;

         // Map booking type to the corresponding query key
         const queryKeyMap = {
            flight: QUERY_KEYS.ADMIN_GET_ALL_FLIGHT_BOOKINGS,
            car: QUERY_KEYS.ADMIN_GET_ALL_CAR_BOOKINGS,
            bus: QUERY_KEYS.ADMIN_GET_ALL_BUS_BOOKINGS,
            train: QUERY_KEYS.ADMIN_GET_ALL_TRAIN_BOOKINGS,
            hotel: QUERY_KEYS.ADMIN_GET_ALL_HOTEL_BOOKINGS,
         };

         // Invalidate all variants of the relevant query (with or without params)
         const queryKey = queryKeyMap[bookingType];
         if (queryKey) {
            // Use exact: false to match all query variants with different parameters
            // Remove refetchType: 'active' to ensure refetch happens regardless of query status
            queryClient.invalidateQueries({
               queryKey: [queryKey],
               exact: false
            });
         }

         // Call custom onSuccess if provided
         if (options.onSuccess) {
            options.onSuccess(data, variables, context);
         }
      },
      onError: (error, variables, context) => {
         // Call custom onError if provided
         if (options.onError) {
            options.onError(error, variables, context);
         }
      },
      ...options,
   });
};
