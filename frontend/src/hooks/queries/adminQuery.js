import { useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';
import {
   getAdminProfile,
   adminGetDashboardStats,
   adminGetAllEnquiries,
   adminGetAllTripRequests,
   adminGetAllPhoneSubmissions,
   adminGetAllAffiliationRequests,
   adminGetAllUsers,
} from '@/services/admin';

// ============================================
// ADMIN DASHBOARD QUERY HOOKS
// ============================================

/**
 * Get admin dashboard stats query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetDashboardStats = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_DASHBOARD_STATS],
      queryFn: adminGetDashboardStats,
      staleTime: 60 * 1000, // 1 minute
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: true,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};

// ============================================
// ADMIN AUTHENTICATION QUERY HOOKS
// ============================================

/**
 * Get current authenticated admin profile query hook
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useGetAdminProfile = (options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.GET_ADMIN_PROFILE],
      queryFn: getAdminProfile,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      refetchOnReconnect: true,
      refetchInterval: false,
      refetchIntervalInBackground: false,
      retry: 1,
      enabled: false, // Don't auto-fetch, only when checkAuth is called
      ...options,
   });
};

// ============================================
// ADMIN ENQUIRY QUERY HOOKS
// ============================================

/**
 * Get all enquiries query hook (Admin)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllEnquiries = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_ENQUIRIES, queryParams],
      queryFn: () => adminGetAllEnquiries(queryParams),
      staleTime: 30 * 1000, // 30 seconds
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};

// ============================================
// ADMIN TRIP REQUEST QUERY HOOKS
// ============================================

/**
 * Get all trip requests query hook (Admin)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllTripRequests = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_TRIP_REQUESTS, queryParams],
      queryFn: () => adminGetAllTripRequests(queryParams),
      staleTime: 30 * 1000, // 30 seconds
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};

// ============================================
// ADMIN PHONE SUBMISSION QUERY HOOKS
// ============================================

/**
 * Get all phone submissions query hook (Admin)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllPhoneSubmissions = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_PHONE_SUBMISSIONS, queryParams],
      queryFn: () => adminGetAllPhoneSubmissions(queryParams),
      staleTime: 30 * 1000, // 30 seconds
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};

// ============================================
// ADMIN AFFILIATION REQUEST QUERY HOOKS
// ============================================

/**
 * Get all affiliation requests query hook (Admin)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllAffiliationRequests = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_AFFILIATION_REQUESTS, queryParams],
      queryFn: () => adminGetAllAffiliationRequests(queryParams),
      staleTime: 30 * 1000, // 30 seconds
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};

// ============================================
// ADMIN USER QUERY HOOKS
// ============================================

/**
 * Get all users query hook (Admin)
 * @param {Object} queryParams - Query parameters for filtering and pagination
 * @param {Object} options - Query options
 * @returns {Object} Query object
 */
export const useAdminGetAllUsers = (queryParams = {}, options = {}) => {
   return useQuery({
      queryKey: [QUERY_KEYS.ADMIN_GET_ALL_USERS, queryParams],
      queryFn: () => adminGetAllUsers(queryParams),
      staleTime: 30 * 1000, // 30 seconds
      cacheTime: 5 * 60 * 1000, // 5 minutes cache
      refetchOnWindowFocus: false,
      refetchOnMount: true,
      retry: 1,
      ...options,
   });
};
