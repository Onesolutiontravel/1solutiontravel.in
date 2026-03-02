import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useLoginUser } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';

/**
 * LoginForm Component
 * 
 * Security Features:
 * - Email-only authentication (backend requirement)
 * - needsVerification flag handling for unverified accounts
 * - Secure httpOnly cookie authentication
 * - Proper error handling
 * 
 * Critical Flow:
 * 1. Verified User: Login → Dashboard
 * 2. Unverified User: Login → OTP Page → Verify → Dashboard
 */
const LoginForm = ({ onClose }) => {
   const navigate = useNavigate();
   const location = useLocation();
   const queryClient = useQueryClient();
   const [showPassword, setShowPassword] = useState(false);
   const [formData, setFormData] = useState({
      email: '', // Changed from emailOrPhone to email only
      password: '',
   });

   const { mutate: login, isPending, isError, error: mutationError } = useLoginUser({
      onSuccess: (data) => {
         console.log('Login response:', data);

         if (data.success) {
            // VERIFIED USER - Direct login successful
            // Authentication handled via secure httpOnly cookies by backend
            // Invalidate current user query to refetch user data
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_CURRENT_USER] });

            // Redirect back to the page that required login (e.g. /profile),
            // or fall back to home
            const redirectTo = location.state?.from?.pathname || '/';
            navigate(redirectTo);

            // Reload so the auth cookie is picked up by the full app
            setTimeout(() => {
               window.location.reload();
            }, 500);
         }
      },
      onError: (error) => {
         console.error('Login error:', error);

         // CRITICAL: Handle unverified user (403 with needsVerification flag)
         if (error?.response?.status === 403 && error?.response?.data?.needsVerification) {
            const { userId } = error.response.data;

            console.log('Unverified user detected, redirecting to OTP verification');

            // Store userId for OTP verification
            sessionStorage.setItem('verifyUserId', userId);
            sessionStorage.setItem('verifyEmail', formData.email);

            // Navigate to OTP verification page
            navigate('/verify-otp', {
               state: {
                  userId,
                  email: formData.email,
                  context: 'login',
                  message: 'Please verify your email to continue'
               }
            });
         }
      }
   });

   const handleInputChange = (e) => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value,
      });
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      // Frontend validation
      if (!formData.email.trim() || !formData.password) {
         return;
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
         return;
      }

      console.log('Submitting login with email:', formData.email);

      // Login with email only (backend requirement)
      login({
         email: formData.email,
         password: formData.password
      });
   };

   const errorMessage = mutationError?.response?.data?.message || mutationError?.message || '';

   return (
      <form onSubmit={handleSubmit}>
         <div className='space-y-4'>
            <div className='space-y-2'>
               <label
                  htmlFor='login-email'
                  className='text-sm font-bold'
               >
                  Email Address
               </label>
               <input
                  id='login-email'
                  name='email'
                  type='email'
                  placeholder='Enter your email'
                  className='w-full px-4 py-3 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                  value={formData.email}
                  onChange={handleInputChange}
                  autoComplete='email'
               />
            </div>

            <div className='space-y-2'>
               <label htmlFor='login-password' className='text-sm font-bold'>
                  Password
               </label>
               <div className='relative'>
                  <input
                     id='login-password'
                     name='password'
                     type={showPassword ? 'text' : 'password'}
                     placeholder='Enter your password'
                     className='w-full px-4 py-3 pr-11 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                     value={formData.password}
                     onChange={handleInputChange}
                     autoComplete='current-password'
                  />
                  <button
                     type='button'
                     tabIndex={-1}
                     onClick={() => setShowPassword(v => !v)}
                     className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
                  >
                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
               </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className='flex items-start space-x-2'>
               <input
                  type='checkbox'
                  id='login-terms'
                  className='mt-1 h-4 w-4 rounded border-gray-300'
                  required
               />
               <label htmlFor='login-terms' className='text-xs text-muted-foreground leading-relaxed'>
                  I agree to the{' '}
                  <Link to='/privacy-policy' className='text-primary hover:underline'>
                     Privacy Policy
                  </Link>
                  ,{' '}
                  <Link to='/terms-conditions' className='text-primary hover:underline'>
                     User Agreement
                  </Link>{' '}
                  and{' '}
                  <Link to='/terms-conditions' className='text-primary hover:underline'>
                     Terms & Conditions
                  </Link>
               </label>
            </div>

            {isError && errorMessage && (
               <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                  {errorMessage}
               </div>
            )}

            <button
               type='submit'
               className='w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
               disabled={isPending || !formData.email || !formData.password}
            >
               {isPending ? 'Logging in...' : 'Continue'}
            </button>

            {/* Forgot Password Link */}
            <div className='text-center'>
               <button
                  type='button'
                  onClick={() => navigate('/forgot-password')}
                  className='text-sm text-primary hover:underline font-semibold'
               >
                  Forgot Password?
               </button>
            </div>
         </div>
      </form>
   );
};

export default LoginForm;
