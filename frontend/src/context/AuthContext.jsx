import React, { createContext, useContext } from 'react';
import { useGetCurrentUser, useLoginUser, useRegisterUser, useVerifyOTP, useLogoutUser } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';

// ============================================
// AUTH CONTEXT
// ============================================

const AuthContext = createContext(null);

/**
 * Custom hook to use auth context
 * @returns {Object} Auth context value
 */
export const useAuth = () => {
   const context = useContext(AuthContext);
   if (!context) {
      throw new Error('useAuth must be used within AuthProvider');
   }
   return context;
};

/**
 * Auth Provider Component
 * Manages authentication state and provides auth methods throughout the app
 * Now powered by React Query hooks for better caching and state management
 */
export const AuthProvider = ({ children }) => {
   const queryClient = useQueryClient();

   // Use React Query hook for current user data
   const {
      data: userData,
      isLoading,
      isError,
      error: queryError,
      refetch: refreshUser,
   } = useGetCurrentUser({
      retry: 1,
      refetchOnMount: true,
   });

   // Authentication mutations
   const loginMutation = useLoginUser();
   const registerMutation = useRegisterUser();
   const verifyOtpMutation = useVerifyOTP();
   const logoutMutation = useLogoutUser();

   // Derive user and authentication state
   const user = userData?.user || null;
   const isAuthenticated = !!user && !isError;

   /**
    * Login handler
    * @param {Object} credentials - User credentials (email, password)
    * @returns {Promise} Login response
    */
   const login = (credentials) => {
      return loginMutation.mutateAsync(credentials);
   };

   /**
    * Register handler
    * @param {Object} userData - User registration data
    * @returns {Promise} Registration response
    */
   const register = (userData) => {
      return registerMutation.mutateAsync(userData);
   };

   /**
    * Verify OTP handler
    * @param {Object} otpData - OTP verification data
    * @returns {Promise} Verification response
    */
   const verifyOtp = (otpData) => {
      return verifyOtpMutation.mutateAsync(otpData);
   };

   /**
    * Logout handler
    * Clears user data and authentication state
    */
   const logout = () => {
      return logoutMutation.mutateAsync();
   };

   /**
    * Clear error state
    */
   const clearError = () => {
      queryClient.resetQueries({ queryKey: ['GET_CURRENT_USER'] });
   };

   // Context value provided to consumers
   const value = {
      user,
      isAuthenticated,
      isLoading,
      error: queryError?.response?.data?.message || queryError?.message || null,
      login,
      register,
      verifyOtp,
      logout,
      refreshUser,
      clearError,
      // Expose mutation states for advanced use cases
      loginError: loginMutation.error?.response?.data?.message || loginMutation.error?.message,
      registerError: registerMutation.error?.response?.data?.message || registerMutation.error?.message,
      verifyOtpError: verifyOtpMutation.error?.response?.data?.message || verifyOtpMutation.error?.message,
      logoutError: logoutMutation.error?.response?.data?.message || logoutMutation.error?.message,
      isLoginPending: loginMutation.isPending,
      isRegisterPending: registerMutation.isPending,
      isVerifyOtpPending: verifyOtpMutation.isPending,
      isLogoutPending: logoutMutation.isPending,
   };

   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
