import React, { useState, useRef, useEffect } from 'react';
import { useVerifyOTP, useResendOTP } from '@/hooks';
import { useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/lib/react-query/QueryKeys';

/**
 * OTPVerification Component
 * 
 * Security Features:
 * - Max 5 verification attempts tracking
 * - Rate limiting with countdown (5 requests per hour)
 * - OTP expiration handling (10 minutes)
 * - Secure session management
 * 
 * Flow: Enter OTP → Verify → Auto-login → Dashboard/Profile
 */
const OTPVerification = ({ userId, email, onVerified, onBack }) => {
   const queryClient = useQueryClient();
   const [otp, setOtp] = useState(['', '', '', '', '', '']);
   const [success, setSuccess] = useState('');
   const [resendTimer, setResendTimer] = useState(60);
   const [canResend, setCanResend] = useState(false);
   const [attemptsRemaining, setAttemptsRemaining] = useState(5);
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);
   const inputRefs = useRef([]);

   const { mutate: verifyOtp, isPending: isVerifying, isError: isVerifyError, error: verifyError } = useVerifyOTP({
      onSuccess: (response) => {
         if (response.success) {
            setSuccess('OTP verified successfully! Redirecting...');
            // Invalidate current user query to refetch user data
            queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.GET_CURRENT_USER] });

            setTimeout(() => {
               onVerified(response);
            }, 1500);
         }
      },
      onError: (error) => {
         console.error('OTP verification error:', error);

         // Track remaining attempts from backend response
         if (error?.response?.data?.attemptsRemaining !== undefined) {
            setAttemptsRemaining(error.response.data.attemptsRemaining);
         }

         // Handle max attempts exceeded (429)
         if (error?.response?.status === 429) {
            setAttemptsRemaining(0);
         }

         // Clear OTP on error
         setOtp(['', '', '', '', '', '']);
         inputRefs.current[0]?.focus();
      },
   });

   const { mutate: resendOtp, isPending: isResending, isError: isResendError, error: resendError } = useResendOTP({
      onSuccess: (response) => {
         if (response.success) {
            const requestsRemaining = response.requestsRemaining || 5;
            setSuccess(`OTP resent successfully! (${requestsRemaining} requests remaining this hour)`);
            setResendTimer(60);
            setCanResend(false);
            setAttemptsRemaining(5); // Reset attempts on new OTP
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
         }
      },
      onError: (error) => {
         console.error('Resend OTP error:', error);

         // Handle rate limiting (429)
         if (error?.response?.status === 429) {
            const timeRemaining = error.response.data?.timeRemaining || 60;
            setRateLimitMinutes(timeRemaining);
         }
      },
   });

   const loading = isVerifying || isResending;
   const error = verifyError?.response?.data?.message || resendError?.response?.data?.message || '';

   // Prevent tab close/reload when OTP verification is pending
   useEffect(() => {
      const handleBeforeUnload = (e) => {
         e.preventDefault();
         e.returnValue = '';
         return '';
      };

      window.addEventListener('beforeunload', handleBeforeUnload);

      return () => {
         window.removeEventListener('beforeunload', handleBeforeUnload);
      };
   }, []);

   // Resend OTP timer
   useEffect(() => {
      if (resendTimer > 0) {
         const timer = setTimeout(() => {
            setResendTimer(resendTimer - 1);
         }, 1000);
         return () => clearTimeout(timer);
      } else {
         setCanResend(true);
      }
   }, [resendTimer]);

   // Rate limit countdown (minutes)
   useEffect(() => {
      if (rateLimitMinutes > 0) {
         const timer = setTimeout(() => {
            setRateLimitMinutes(prev => prev - 1);
         }, 60000); // Decrease every minute
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   // Auto-focus first input on mount
   useEffect(() => {
      if (inputRefs.current[0]) {
         inputRefs.current[0].focus();
      }
   }, []);

   const handleChange = (index, value) => {
      // Only allow numbers
      if (value && !/^\d+$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1); // Take only last character
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
         inputRefs.current[index + 1]?.focus();
      }
   };

   const handleKeyDown = (index, e) => {
      // Handle backspace
      if (e.key === 'Backspace' && !otp[index] && index > 0) {
         inputRefs.current[index - 1]?.focus();
      }

      // Handle paste
      if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
         e.preventDefault();
         navigator.clipboard.readText().then(text => {
            const pastedOtp = text.replace(/\D/g, '').slice(0, 6);
            const newOtp = [...otp];
            for (let i = 0; i < pastedOtp.length; i++) {
               newOtp[i] = pastedOtp[i];
            }
            setOtp(newOtp);
            // Focus last filled input or next empty
            const lastIndex = Math.min(pastedOtp.length, 5);
            inputRefs.current[lastIndex]?.focus();
         });
      }
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      const otpValue = otp.join('');

      if (otpValue.length !== 6) {
         return;
      }

      setSuccess('');
      verifyOtp({
         userId,
         otp: otpValue
      });
   };

   const handleResendOTP = () => {
      if (!canResend || loading || rateLimitMinutes > 0) return;

      setSuccess('');
      resendOtp(userId);
   };

   // Check if max attempts exceeded
   const isMaxAttemptsExceeded = attemptsRemaining === 0;
   const isRateLimited = rateLimitMinutes > 0;

   return (
      <div className='space-y-6'>
         {/* Header */}
         <div className='space-y-2 text-center'>
            <h2 className='text-2xl font-bold'>Verify Your Email</h2>
            <p className='text-sm text-muted-foreground'>
               We've sent a 6-digit verification code to
            </p>
            <p className='text-sm font-semibold text-primary'>
               {email}
            </p>
         </div>

         {/* OTP Form */}
         <form onSubmit={handleSubmit} className='space-y-6'>
            {/* OTP Input Boxes */}
            <div className='flex justify-center gap-2'>
               {otp.map((digit, index) => (
                  <input
                     key={index}
                     ref={el => inputRefs.current[index] = el}
                     type='text'
                     inputMode='numeric'
                     maxLength={1}
                     value={digit}
                     onChange={(e) => handleChange(index, e.target.value)}
                     onKeyDown={(e) => handleKeyDown(index, e)}
                     className='w-12 h-12 text-center text-lg font-bold border-2 rounded-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                     disabled={loading || isMaxAttemptsExceeded}
                     autoComplete='off'
                  />
               ))}
            </div>

            {/* Attempts Remaining Indicator */}
            {attemptsRemaining < 5 && attemptsRemaining > 0 && (
               <div className='text-center text-sm text-yellow-600 font-medium'>
                  ⚠️ {attemptsRemaining} {attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining
               </div>
            )}

            {/* Max Attempts Exceeded Message */}
            {isMaxAttemptsExceeded && (
               <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                  <div className='font-semibold mb-1'>❌ Maximum Attempts Exceeded</div>
                  <div className='text-xs'>
                     Please request a new OTP to continue.
                  </div>
               </div>
            )}

            {/* Rate Limit Warning */}
            {isRateLimited && (
               <div className='p-4 text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg'>
                  <div className='font-semibold mb-1'>⏱️ Rate Limit Exceeded</div>
                  <div className='text-xs'>
                     Too many OTP requests. Please wait{' '}
                     <span className='font-bold'>{rateLimitMinutes} minute{rateLimitMinutes !== 1 ? 's' : ''}</span>{' '}
                     before requesting a new OTP.
                  </div>
               </div>
            )}

            {/* Error Message */}
            {error && (
               <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                  {error}
               </div>
            )}

            {/* Success Message */}
            {success && (
               <div className='p-3 text-sm text-green-600 bg-green-50 border border-green-200 rounded-lg'>
                  {success}
               </div>
            )}

            {/* Verify Button */}
            <button
               type='submit'
               disabled={loading || otp.join('').length !== 6 || isMaxAttemptsExceeded}
               className='w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
            >
               {loading ? 'Verifying...' : 'Verify OTP'}
            </button>

            {/* Resend OTP */}
            <div className='text-center text-sm'>
               {canResend && !isMaxAttemptsExceeded && !isRateLimited ? (
                  <button
                     type='button'
                     onClick={handleResendOTP}
                     disabled={loading}
                     className='text-primary hover:underline font-semibold disabled:opacity-50'
                  >
                     Resend OTP
                  </button>
               ) : isMaxAttemptsExceeded ? (
                  <button
                     type='button'
                     onClick={handleResendOTP}
                     disabled={loading || isRateLimited}
                     className='text-primary hover:underline font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                     Request New OTP
                  </button>
               ) : !isRateLimited ? (
                  <p className='text-muted-foreground'>
                     Resend OTP in{' '}
                     <span className='font-semibold text-foreground'>
                        {resendTimer}s
                     </span>
                  </p>
               ) : null}
            </div>

            {/* Back Button */}
            {onBack && (
               <button
                  type='button'
                  onClick={onBack}
                  disabled={loading}
                  className='w-full py-2 text-sm text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50'
               >
                  ← Back to Registration
               </button>
            )}
         </form>

         {/* Help Text */}
         <div className='text-xs text-center text-muted-foreground space-y-1'>
            <p>Didn't receive the code? Check your spam folder.</p>
            <p>⚠️ Don't close this window until verification is complete.</p>
            <p>💡 OTP is valid for 10 minutes | Max 5 verification attempts</p>
         </div>
      </div>
   );
};

export default OTPVerification;
