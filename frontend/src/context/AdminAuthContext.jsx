import React, { createContext, useContext, useCallback } from 'react';
import { useGetAdminProfile, useAdminLogin, useAdminLogout } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';

// ============================================
// ADMIN AUTH CONTEXT
// ============================================

const AdminAuthContext = createContext(null);

/**
 * Custom hook to use admin auth context
 * @returns {Object} Admin auth context value
 */
export const useAdminAuth = () => {
   const context = useContext(AdminAuthContext);
   if (!context) {
      throw new Error('useAdminAuth must be used within AdminAuthProvider');
   }
   return context;
};

/**
 * Admin Auth Provider Component
 * Manages admin authentication state and provides auth methods throughout the admin panel
 * Now powered by React Query hooks for better caching and state management
 */
export const AdminAuthProvider = ({ children }) => {
   const queryClient = useQueryClient();

   // Use React Query hook for admin profile data
   const {
      data: profileData,
      isLoading,
      isError,
      error: queryError,
      refetch,
   } = useGetAdminProfile({
      retry: 1,
      enabled: false, // Don't auto-fetch, only when checkAuth is called
   });

   // Authentication mutations
   const loginMutation = useAdminLogin();
   const logoutMutation = useAdminLogout();

   // Derive admin and authentication state
   const admin = profileData?.admin || null;
   const isAuthenticated = !!admin && !isError;

   /**
    * Check authentication by calling /admin/me API
    * This is called only when accessing admin routes
    */
   const checkAuth = useCallback(async () => {
      try {
         const result = await refetch();

         if (result.data?.success && result.data?.admin) {
            // Update session storage
            sessionStorage.setItem('adminData', JSON.stringify(result.data.admin));
            return true;
         } else {
            sessionStorage.removeItem('adminData');
            return false;
         }
      } catch (error) {
         // Admin is not authenticated or token is invalid
         console.error('Admin auth check error:', error);
         sessionStorage.removeItem('adminData');
         return false;
      }
   }, [refetch]);

   /**
    * Login handler
    * @param {Object} credentials - Admin credentials (email/phone, password)
    * @returns {Promise} Login response
    */
   const login = (credentials) => {
      return loginMutation.mutateAsync(credentials).then((response) => {
         if (response.success && response.admin) {
            sessionStorage.setItem('adminData', JSON.stringify(response.admin));
         }
         return response;
      });
   };

   /**
    * Logout handler
    * Clears admin data and authentication state
    */
   const logout = () => {
      return logoutMutation.mutateAsync().finally(() => {
         // Always clear session storage, even if API call fails
         sessionStorage.removeItem('adminData');
      });
   };

   /**
    * Refresh admin data
    * Fetches latest admin data from API
    */
   const refreshAdmin = useCallback(async () => {
      try {
         const result = await refetch();
         if (result.data?.success && result.data?.admin) {
            sessionStorage.setItem('adminData', JSON.stringify(result.data.admin));
         }
      } catch (error) {
         console.error('Refresh admin error:', error);
      }
   }, [refetch]);

   const value = {
      admin,
      isAuthenticated,
      isLoading,
      error: queryError?.response?.data?.message || queryError?.message || null,
      login,
      logout,
      refreshAdmin,
      checkAuth,
      // Expose mutation states for advanced use cases
      loginError: loginMutation.error?.response?.data?.message || loginMutation.error?.message,
      logoutError: logoutMutation.error?.response?.data?.message || logoutMutation.error?.message,
      isLoginPending: loginMutation.isPending,
      isLogoutPending: logoutMutation.isPending,
   };

   return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};
