import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OTPVerification from '@/components/OTPVerification';
import { useAuthAnimation } from '@/_auth/AuthLayout';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

/**
 * OTPVerificationPage Component
 * 
 * Standalone OTP verification page that can be accessed via navigation
 * Used for: Login with unverified account, registration, forgot password
 * 
 * Security Features:
 * - Session storage fallback for userId
 * - Context-aware redirect after verification
 * - Secure state management
 */
const OTPVerificationPage = () => {
   const navigate = useNavigate();
   const location = useLocation();
   const { setAnimationType } = useAuthAnimation();

   // Get data from navigation state or sessionStorage
   const [userId] = useState(() => {
      return location.state?.userId || sessionStorage.getItem('verifyUserId') || '';
   });
   const [email] = useState(() => {
      return location.state?.email || sessionStorage.getItem('verifyEmail') || '';
   });
   const [context] = useState(() => {
      return location.state?.context || 'register'; // 'login', 'register', or 'forgot-password'
   });

   // Set animation type to OTP
   useEffect(() => {
      setAnimationType('otp');
   }, [setAnimationType]);

   // Redirect if no userId (security check)
   useEffect(() => {
      if (!userId) {
         console.error('No userId found, redirecting to login');
         navigate('/login');
      }
   }, [userId, navigate]);

   const handleVerified = (response) => {
      console.log('OTP verified, context:', context);

      // Clear session storage
      sessionStorage.removeItem('verifyUserId');
      sessionStorage.removeItem('verifyEmail');

      // User is auto-logged in after OTP verification
      // Navigate based on context
      if (context === 'login' || context === 'register') {
         // Redirect to home/dashboard
         navigate('/');
         // Reload to update auth state
         setTimeout(() => {
            window.location.reload();
         }, 500);
      } else {
         // For forgot password flow, redirect to login
         navigate('/login', {
            state: {
               message: 'Email verified! Please login.',
               email: email
            }
         });
      }
   };

   const handleBack = () => {
      // Go back based on context
      if (context === 'login') {
         navigate('/login');
      } else {
         navigate('/register');
      }
   };

   return (
      <div className='p-6 md:p-8 lg:p-12'>
         <SEOHead title={PAGE_SEO['/verify-otp'].title} description={PAGE_SEO['/verify-otp'].description} noindex={true} />
         {/* Header */}
         {location.state?.message && (
            <div className='mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg'>
               <p className='text-sm text-blue-700 font-medium'>
                  {location.state.message}
               </p>
            </div>
         )}

         {/* OTP Verification Component */}
         <OTPVerification
            userId={userId}
            email={email}
            onVerified={handleVerified}
            onBack={handleBack}
         />
      </div>
   );
};

export default OTPVerificationPage;
