import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   adminGetAllFlightBookings,
   adminGetFlightBookingById,
   adminGetAllCarBookings,
   adminGetCarBookingById,
   adminGetAllBusBookings,
   adminGetBusBookingById,
   adminGetAllTrainBookings,
   adminGetTrainBookingById,
   adminGetAllHotelBookings,
   adminGetHotelBookingById,
} from '@/services';

// ============================================
// ADMIN FLIGHT BOOKING QUERIES
// ============================================

/**
 * Hook to fetch all flight bookings (Admin only)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetAllFlightBookings = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_FLIGHT_BOOKINGS, queryParams],
      queryFn: () => adminGetAllFlightBookings(queryParams),
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 2,
      ...options,
   });
};

/**
 * Hook to fetch flight booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetFlightBookingById = (bookingId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_FLIGHT_BOOKING_BY_ID, bookingId],
      queryFn: () => adminGetFlightBookingById(bookingId),
      enabled: !!bookingId,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
   });
};

// ============================================
// ADMIN CAR BOOKING QUERIES
// ============================================

/**
 * Hook to fetch all car bookings (Admin only)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetAllCarBookings = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_CAR_BOOKINGS, queryParams],
      queryFn: () => adminGetAllCarBookings(queryParams),
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 2,
      ...options,
   });
};

/**
 * Hook to fetch car booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetCarBookingById = (bookingId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_CAR_BOOKING_BY_ID, bookingId],
      queryFn: () => adminGetCarBookingById(bookingId),
      enabled: !!bookingId,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
   });
};

// ============================================
// ADMIN BUS BOOKING QUERIES
// ============================================

/**
 * Hook to fetch all bus bookings (Admin only)
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetAllBusBookings = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_BUS_BOOKINGS, queryParams],
      queryFn: () => adminGetAllBusBookings(queryParams),
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 2,
      ...options,
   });
};

/**
 * Hook to fetch bus booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetBusBookingById = (bookingId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_BUS_BOOKING_BY_ID, bookingId],
      queryFn: () => adminGetBusBookingById(bookingId),
      enabled: !!bookingId,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
   });
};

// ============================================
// ADMIN TRAIN BOOKING QUERIES
// ============================================

/**
 * Hook to fetch all train bookings (Admin only)
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetAllTrainBookings = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_TRAIN_BOOKINGS, queryParams],
      queryFn: () => adminGetAllTrainBookings(queryParams),
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 2,
      ...options,
   });
};

/**
 * Hook to fetch train booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetTrainBookingById = (bookingId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_TRAIN_BOOKING_BY_ID, bookingId],
      queryFn: () => adminGetTrainBookingById(bookingId),
      enabled: !!bookingId,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
   });
};

// ============================================
// ADMIN HOTEL BOOKING QUERIES
// ============================================

/**
 * Hook to fetch all hotel bookings (Admin only)
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetAllHotelBookings = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_HOTEL_BOOKINGS, queryParams],
      queryFn: () => adminGetAllHotelBookings(queryParams),
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 2,
      ...options,
   });
};

/**
 * Hook to fetch hotel booking by ID (Admin only)
 * @param {string} bookingId - Booking ID
 * @param {Object} options - React Query options
 * @returns {Object} Query result
 */
export const useAdminGetHotelBookingById = (bookingId, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_HOTEL_BOOKING_BY_ID, bookingId],
      queryFn: () => adminGetHotelBookingById(bookingId),
      enabled: !!bookingId,
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
   });
};
