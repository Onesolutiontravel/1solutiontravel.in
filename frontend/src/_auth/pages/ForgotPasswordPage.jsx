import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForgotPassword } from '@/hooks';
import { useAuthAnimation } from '@/_auth/AuthLayout';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

/**
 * ForgotPasswordPage Component
 * 
 * Security Features:
 * - Email-only authentication (no phone)
 * - Rate limiting (5 requests per hour)
 * - Secure userId storage for next step
 * - Input validation
 * 
 * Flow: Request OTP → Navigate to Reset Password Page
 */
const ForgotPasswordPage = () => {
   const navigate = useNavigate();
   const { setAnimationType } = useAuthAnimation();
   const [email, setEmail] = useState('');
   const [validationError, setValidationError] = useState('');
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);

   // Set animation type to forgot-password
   useEffect(() => {
      setAnimationType('forgot-password');
   }, [setAnimationType]);

   // Handle rate limit countdown
   useEffect(() => {
      if (rateLimitMinutes > 0) {
         const timer = setTimeout(() => {
            setRateLimitMinutes(prev => prev - 1);
         }, 60000); // Decrease every minute
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   const {
      mutate: requestPasswordReset,
      isPending,
      isError,
      error: mutationError
   } = useForgotPassword({
      onSuccess: (response) => {
         console.log('Forgot password response:', response);

         if (response.success) {
            // Store userId securely for reset password step
            sessionStorage.setItem('resetUserId', response.userId);
            sessionStorage.setItem('resetEmail', email);

            // Navigate to reset password page
            navigate('/reset-password', {
               state: {
                  userId: response.userId,
                  email: email,
                  fromForgotPassword: true
               }
            });
         }
      },
      onError: (error) => {
         console.error('Forgot password error:', error);

         // Handle rate limiting (429)
         if (error?.response?.status === 429) {
            const timeRemaining = error.response.data?.timeRemaining || 60;
            setRateLimitMinutes(timeRemaining);
         }
      }
   });

   const handleEmailChange = (e) => {
      setEmail(e.target.value);
      if (validationError) setValidationError('');
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      // Frontend validation
      if (!email.trim()) {
         setValidationError('Email is required');
         return;
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         setValidationError('Please provide a valid email address');
         return;
      }

      setValidationError('');

      console.log('Requesting password reset for:', email);

      // Request OTP for password reset
      requestPasswordReset(email);
   };

   // Extract error message
   const errorMessage = mutationError?.response?.data?.message || mutationError?.message || validationError;

   // Check if rate limited
   const isRateLimited = rateLimitMinutes > 0;

   return (
      <div className='p-6 md:p-8 lg:p-12'>
         <SEOHead title={PAGE_SEO['/forgot-password'].title} description={PAGE_SEO['/forgot-password'].description} noindex={true} />
         {/* Header */}
         <div className='mb-6'>
            <h1 className='text-2xl md:text-3xl font-bold text-foreground mb-2'>
               Forgot Password?
            </h1>
            <p className='text-muted-foreground'>
               Enter your email address and we'll send you an OTP to reset your password
            </p>
         </div>

         {/* Forgot Password Form */}
         <form onSubmit={handleSubmit}>
            <div className='space-y-4'>
               {/* Email Input */}
               <div className='space-y-2'>
                  <label
                     htmlFor='forgot-email'
                     className='text-sm font-bold'
                  >
                     Email Address
                  </label>
                  <input
                     id='forgot-email'
                     name='email'
                     type='email'
                     placeholder='Enter your registered email'
                     className='w-full px-4 py-3 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                     value={email}
                     onChange={handleEmailChange}
                     autoComplete='email'
                     disabled={isPending || isRateLimited}
                  />
               </div>

               {/* Rate Limit Warning */}
               {isRateLimited && (
                  <div className='p-4 text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg'>
                     <div className='font-semibold mb-1'>⏱️ Rate Limit Exceeded</div>
                     <div className='text-xs'>
                        Too many password reset requests. Please wait{' '}
                        <span className='font-bold'>{rateLimitMinutes} minutes</span>{' '}
                        before trying again.
                     </div>
                  </div>
               )}

               {/* Error Message */}
               {isError && errorMessage && !isRateLimited && (
                  <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                     {errorMessage}
                  </div>
               )}

               {/* Submit Button */}
               <button
                  type='submit'
                  className='w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                  disabled={isPending || !email || isRateLimited}
               >
                  {isPending ? 'Sending OTP...' : 'Send OTP'}
               </button>

               {/* Back to Login Link */}
               <div className='text-center'>
                  <Link
                     to='/login'
                     className='text-sm text-primary hover:underline font-semibold'
                  >
                     ← Back to Login
                  </Link>
               </div>
            </div>
         </form>

         {/* Help Text */}
         <div className='mt-6 p-4 bg-muted/50 rounded-lg'>
            <div className='text-xs text-muted-foreground space-y-2'>
               <p className='font-semibold text-foreground'> Having trouble?</p>
               <ul className='list-disc list-inside space-y-1'>
                  <li>Make sure you're using the email address registered with your account</li>
                  <li>Check your spam folder if you don't receive the OTP</li>
                  <li>You can request a new OTP up to 5 times per hour</li>
               </ul>
            </div>
         </div>
      </div>
   );
};

export default ForgotPasswordPage;
