import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useResetPassword, useResendOTP } from '@/hooks';
import { useAuthAnimation } from '@/_auth/AuthLayout';
import { Eye, EyeOff } from 'lucide-react';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

/**
 * ResetPasswordPage Component
 * 
 * Security Features:
 * - OTP verification before password reset
 * - Strong password validation
 * - Max 5 attempts for OTP verification
 * - Rate limiting display
 * - Secure session handling
 * 
 * Flow: Verify OTP + Enter New Password → Navigate to Login
 */
const ResetPasswordPage = () => {
   const navigate = useNavigate();
   const location = useLocation();
   const { setAnimationType } = useAuthAnimation();

   // Get data from navigation state or sessionStorage
   const [userId] = useState(() => {
      return location.state?.userId || sessionStorage.getItem('resetUserId') || '';
   });
   const [email] = useState(() => {
      return location.state?.email || sessionStorage.getItem('resetEmail') || '';
   });

   const [otp, setOtp] = useState(['', '', '', '', '', '']);
   const [newPassword, setNewPassword] = useState('');
   const [confirmPassword, setConfirmPassword] = useState('');
   const [showPassword, setShowPassword] = useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
   const [validationError, setValidationError] = useState('');
   const [attemptsRemaining, setAttemptsRemaining] = useState(5);
   const [resendTimer, setResendTimer] = useState(60);
   const [canResend, setCanResend] = useState(false);
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);

   const inputRefs = useRef([]);

   // Set animation type to forgot-password
   useEffect(() => {
      setAnimationType('forgot-password');
   }, [setAnimationType]);

   // Redirect if no userId (security check)
   useEffect(() => {
      if (!userId) {
         console.error('No userId found, redirecting to forgot password');
         navigate('/forgot-password');
      }
   }, [userId, navigate]);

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
         }, 60000);
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   // Auto-focus first OTP input
   useEffect(() => {
      if (inputRefs.current[0]) {
         inputRefs.current[0].focus();
      }
   }, []);

   const {
      mutate: resetPassword,
      isPending: isResetting,
      isError: isResetError,
      error: resetError
   } = useResetPassword({
      onSuccess: (response) => {
         console.log('Reset password response:', response);

         if (response.success) {
            // Clear session storage
            sessionStorage.removeItem('resetUserId');
            sessionStorage.removeItem('resetEmail');

            // Navigate to login with success message
            navigate('/login', {
               state: {
                  message: 'Password reset successful! Please login with your new password.',
                  email: email
               }
            });
         }
      },
      onError: (error) => {
         console.error('Reset password error:', error);

         // Handle max attempts exceeded
         if (error?.response?.data?.attemptsRemaining !== undefined) {
            setAttemptsRemaining(error.response.data.attemptsRemaining);
         }

         // Clear OTP on error
         setOtp(['', '', '', '', '', '']);
         inputRefs.current[0]?.focus();
      }
   });

   const {
      mutate: resendOtp,
      isPending: isResending,
      error: resendError
   } = useResendOTP({
      onSuccess: (response) => {
         console.log('Resend OTP response:', response);

         if (response.success) {
            setResendTimer(60);
            setCanResend(false);
            setAttemptsRemaining(5);
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
         }
      },
      onError: (error) => {
         console.error('Resend OTP error:', error);

         // Handle rate limiting
         if (error?.response?.status === 429) {
            const timeRemaining = error.response.data?.timeRemaining || 60;
            setRateLimitMinutes(timeRemaining);
         }
      }
   });

   const loading = isResetting || isResending;

   // Handle OTP input changes
   const handleOtpChange = (index, value) => {
      if (value && !/^\d+$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1);
      setOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
         inputRefs.current[index + 1]?.focus();
      }

      if (validationError) setValidationError('');
   };

   const handleOtpKeyDown = (index, e) => {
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
            const lastIndex = Math.min(pastedOtp.length, 5);
            inputRefs.current[lastIndex]?.focus();
         });
      }
   };

   const handlePasswordChange = (e) => {
      setNewPassword(e.target.value);
      if (validationError) setValidationError('');
   };

   const handleConfirmPasswordChange = (e) => {
      setConfirmPassword(e.target.value);
      if (validationError) setValidationError('');
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      const otpValue = otp.join('');

      // Validation
      if (otpValue.length !== 6) {
         setValidationError('Please enter complete 6-digit OTP');
         return;
      }

      if (!newPassword.trim()) {
         setValidationError('Please enter new password');
         return;
      }

      if (newPassword.length < 6) {
         setValidationError('Password must be at least 6 characters long');
         return;
      }

      if (newPassword !== confirmPassword) {
         setValidationError('Passwords do not match');
         return;
      }

      setValidationError('');

      console.log('Resetting password with OTP:', otpValue);

      // Reset password with OTP
      resetPassword({
         userId,
         otp: otpValue,
         newPassword
      });
   };

   const handleResendOTP = () => {
      if (!canResend || loading || rateLimitMinutes > 0) return;

      console.log('Resending OTP for userId:', userId);
      resendOtp(userId);
   };

   // Extract error messages
   const errorMessage = resetError?.response?.data?.message || resendError?.response?.data?.message || validationError;

   // Check if max attempts exceeded
   const isMaxAttemptsExceeded = attemptsRemaining === 0;
   const isRateLimited = rateLimitMinutes > 0;

   return (
      <div className='p-6 md:p-8 lg:p-12'>
         <SEOHead title={PAGE_SEO['/reset-password'].title} description={PAGE_SEO['/reset-password'].description} noindex={true} />
         {/* Header */}
         <div className='mb-6 text-center'>
            <h1 className='text-2xl md:text-3xl font-bold text-foreground mb-2'>
               Reset Password
            </h1>
            <p className='text-muted-foreground text-sm'>
               Enter the OTP sent to
            </p>
            <p className='text-primary font-semibold text-sm'>
               {email}
            </p>
         </div>

         {/* Reset Password Form */}
         <form onSubmit={handleSubmit}>
            <div className='space-y-4'>
               {/* OTP Input */}
               <div className='space-y-2'>
                  <label className='text-sm font-bold'>
                     Enter OTP
                  </label>
                  <div className='flex justify-center gap-2'>
                     {otp.map((digit, index) => (
                        <input
                           key={index}
                           ref={el => inputRefs.current[index] = el}
                           type='text'
                           inputMode='numeric'
                           maxLength={1}
                           value={digit}
                           onChange={(e) => handleOtpChange(index, e.target.value)}
                           onKeyDown={(e) => handleOtpKeyDown(index, e)}
                           className='w-12 h-12 text-center text-lg font-bold border-2 rounded-lg outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                           disabled={loading || isMaxAttemptsExceeded}
                           autoComplete='off'
                        />
                     ))}
                  </div>

                  {/* Attempts Remaining */}
                  {attemptsRemaining < 5 && attemptsRemaining > 0 && (
                     <div className='text-center text-xs text-yellow-600 font-medium'>
                        ⚠️ {attemptsRemaining} {attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining
                     </div>
                  )}

                  {/* Max Attempts Exceeded */}
                  {isMaxAttemptsExceeded && (
                     <div className='text-center text-xs text-red-600 font-semibold'>
                        ❌ Maximum attempts exceeded. Please request a new OTP.
                     </div>
                  )}
               </div>

               {/* New Password Input */}
               <div className='space-y-2'>
                  <label htmlFor='new-password' className='text-sm font-bold'>
                     New Password
                  </label>
                  <div className='relative'>
                     <input
                        id='new-password'
                        name='newPassword'
                        type={showPassword ? 'text' : 'password'}
                        placeholder='Enter new password'
                        className='w-full px-4 py-3 pr-10 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                        value={newPassword}
                        onChange={handlePasswordChange}
                        autoComplete='new-password'
                        disabled={loading}
                     />
                     <button
                        type='button'
                        onClick={() => setShowPassword(!showPassword)}
                        className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
                        tabIndex={-1}
                     >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                     </button>
                  </div>
                  {newPassword && newPassword.length < 6 && (
                     <p className='text-xs text-yellow-600'>
                        Password must be at least 6 characters
                     </p>
                  )}
               </div>

               {/* Confirm Password Input */}
               <div className='space-y-2'>
                  <label htmlFor='confirm-password' className='text-sm font-bold'>
                     Confirm Password
                  </label>
                  <div className='relative'>
                     <input
                        id='confirm-password'
                        name='confirmPassword'
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder='Confirm new password'
                        className='w-full px-4 py-3 pr-10 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                        value={confirmPassword}
                        onChange={handleConfirmPasswordChange}
                        autoComplete='new-password'
                        disabled={loading}
                     />
                     <button
                        type='button'
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
                        tabIndex={-1}
                     >
                        {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                     </button>
                  </div>
                  {confirmPassword && newPassword !== confirmPassword && (
                     <p className='text-xs text-red-600'>
                        Passwords do not match
                     </p>
                  )}
               </div>

               {/* Rate Limit Warning */}
               {isRateLimited && (
                  <div className='p-4 text-sm text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg'>
                     <div className='font-semibold mb-1'>⏱️ Rate Limit Active</div>
                     <div className='text-xs'>
                        Wait <span className='font-bold'>{rateLimitMinutes} minutes</span> before requesting new OTP.
                     </div>
                  </div>
               )}

               {/* Error Message */}
               {errorMessage && (
                  <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                     {errorMessage}
                  </div>
               )}

               {/* Submit Button */}
               <button
                  type='submit'
                  className='w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                  disabled={
                     loading ||
                     otp.join('').length !== 6 ||
                     !newPassword ||
                     !confirmPassword ||
                     isMaxAttemptsExceeded
                  }
               >
                  {loading ? 'Resetting Password...' : 'Reset Password'}
               </button>

               {/* Resend OTP */}
               <div className='text-center text-sm'>
                  {canResend && !isMaxAttemptsExceeded ? (
                     <button
                        type='button'
                        onClick={handleResendOTP}
                        disabled={loading || isRateLimited}
                        className='text-primary hover:underline font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
                     >
                        Resend OTP
                     </button>
                  ) : !isMaxAttemptsExceeded ? (
                     <p className='text-muted-foreground'>
                        Resend OTP in{' '}
                        <span className='font-semibold text-foreground'>
                           {resendTimer}s
                        </span>
                     </p>
                  ) : (
                     <button
                        type='button'
                        onClick={handleResendOTP}
                        disabled={loading || isRateLimited}
                        className='text-primary hover:underline font-semibold disabled:opacity-50 disabled:cursor-not-allowed'
                     >
                        Request New OTP
                     </button>
                  )}
               </div>

               {/* Back Link */}
               <div className='text-center'>
                  <Link
                     to='/forgot-password'
                     className='text-sm text-muted-foreground hover:text-foreground transition-colors'
                  >
                     ← Back to Forgot Password
                  </Link>
               </div>
            </div>
         </form>

         {/* Help Text */}
         <div className='mt-6 p-4 bg-muted/50 rounded-lg'>
            <div className='text-xs text-muted-foreground space-y-2'>
               <p className='font-semibold text-foreground'> Security Tips</p>
               <ul className='list-disc list-inside space-y-1'>
                  <li>OTP is valid for 10 minutes only</li>
                  <li>You have 5 attempts to enter the correct OTP</li>
                  <li>Check spam folder if OTP not received</li>
                  <li>Don't share your OTP with anyone</li>
               </ul>
            </div>
         </div>
      </div>
   );
};

export default ResetPasswordPage;
