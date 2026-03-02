import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useAdminVerifyOTP, useAdminResendOTP } from '@/hooks';
import { useAdminAuthAnimation } from '../AdminAuthLayout';

const AdminOTPVerification = () => {
   const navigate = useNavigate();
   const location = useLocation();
   const { setAnimationType } = useAdminAuthAnimation();
   const [otp, setOtp] = useState(['', '', '', '', '', '']);
   const [success, setSuccess] = useState('');
   const [error, setError] = useState('');
   const [resendTimer, setResendTimer] = useState(60);
   const [canResend, setCanResend] = useState(false);
   const [attemptsRemaining, setAttemptsRemaining] = useState(5);
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);
   const inputRefs = useRef([]);

   // Get data from location state (passed from AdminLogin)
   const adminId = location.state?.adminId || '';
   const email = location.state?.email || '';

   // Redirect guard — if no adminId (e.g. page reload), go back to login
   useEffect(() => {
      if (!adminId) {
         navigate('/admin/login', { replace: true });
      }
   }, [adminId, navigate]);

   // Set animation type to OTP
   useEffect(() => {
      setAnimationType('otp');
   }, [setAnimationType]);

   // Prevent tab close / reload during OTP flow
   useEffect(() => {
      const handleBeforeUnload = (e) => {
         e.preventDefault();
         e.returnValue = '';
         return '';
      };

      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
   }, []);

   // Resend cooldown timer (60s)
   useEffect(() => {
      if (resendTimer > 0) {
         const timer = setTimeout(() => setResendTimer((t) => t - 1), 1000);
         return () => clearTimeout(timer);
      } else {
         setCanResend(true);
      }
   }, [resendTimer]);

   // Rate limit countdown (minutes)
   useEffect(() => {
      if (rateLimitMinutes > 0) {
         const timer = setTimeout(() => setRateLimitMinutes((m) => m - 1), 60000);
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   // Auto-focus first input
   useEffect(() => {
      inputRefs.current[0]?.focus();
   }, []);

   // ── Mutations ────────────────────────────────────────────────────────────

   const { mutate: verifyOtp, isPending: isVerifying } = useAdminVerifyOTP({
      onSuccess: (response) => {
         if (response.success) {
            setSuccess('OTP verified! Redirecting to dashboard…');
            if (response.admin) {
               sessionStorage.setItem('adminData', JSON.stringify(response.admin));
            }
            setTimeout(() => {
               navigate('/admin', { replace: true });
            }, 1200);
         }
      },
      onError: (err) => {
         const data = err?.response?.data;
         setError(data?.message || 'Invalid OTP. Please try again.');

         if (data?.attemptsRemaining !== undefined) {
            setAttemptsRemaining(data.attemptsRemaining);
         }

         // Handle max attempts (429)
         if (err?.response?.status === 429) {
            setAttemptsRemaining(0);
         }

         setOtp(['', '', '', '', '', '']);
         inputRefs.current[0]?.focus();
      },
   });

   const { mutate: resendOtp, isPending: isResending } = useAdminResendOTP({
      onSuccess: (response) => {
         if (response.success) {
            const remaining = response.requestsRemaining ?? 5;
            setSuccess(`OTP resent! (${remaining} requests remaining this hour)`);
            setResendTimer(60);
            setCanResend(false);
            setAttemptsRemaining(5);
            setError('');
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
         }
      },
      onError: (err) => {
         const data = err?.response?.data;
         setError(data?.message || 'Failed to resend OTP.');

         if (err?.response?.status === 429) {
            const timeRemaining = data?.timeRemaining || 60;
            setRateLimitMinutes(timeRemaining);
         }
      },
   });

   const loading = isVerifying || isResending;
   const isMaxAttemptsExceeded = attemptsRemaining === 0;
   const isRateLimited = rateLimitMinutes > 0;

   // ── Input Handlers ───────────────────────────────────────────────────────

   const handleChange = (index, value) => {
      if (value && !/^\d+$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1);
      setOtp(newOtp);
      setError('');
      setSuccess('');

      if (value && index < 5) {
         inputRefs.current[index + 1]?.focus();
      }
   };

   const handleKeyDown = (index, e) => {
      if (e.key === 'Backspace' && !otp[index] && index > 0) {
         inputRefs.current[index - 1]?.focus();
      }
   };

   const handlePaste = (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
      if (pastedData) {
         const newOtp = [...pastedData.split(''), ...Array(6 - pastedData.length).fill('')];
         setOtp(newOtp);
         const lastIndex = Math.min(pastedData.length, 5);
         inputRefs.current[lastIndex]?.focus();
      }
   };

   // ── Submit & Resend ──────────────────────────────────────────────────────

   const handleVerify = (e) => {
      e.preventDefault();
      const otpString = otp.join('');

      if (otpString.length !== 6) {
         setError('Please enter complete OTP');
         return;
      }

      setSuccess('');
      verifyOtp({ adminId, otp: otpString });
   };

   const handleResend = () => {
      if (!canResend || loading || isRateLimited) return;
      setSuccess('');
      setError('');
      resendOtp({ adminId });
   };

   // Don't render if redirecting to login
   if (!adminId) return null;

   return (
      <Card className="shadow-xl">
         {/* Header */}
         <CardHeader className="space-y-4 text-center">
            <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center">
               <ShieldCheck className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
               <CardTitle className="text-2xl">Admin OTP Verification</CardTitle>
               <CardDescription className="mt-2">
                  {email ? (
                     <>
                        Enter the 6-digit code sent to
                        <br />
                        <span className="font-medium text-foreground">{email}</span>
                     </>
                  ) : (
                     'Enter the 6-digit code sent to your email'
                  )}
               </CardDescription>
            </div>
         </CardHeader>

         {/* Form */}
         <CardContent>
            <form onSubmit={handleVerify} className="space-y-6">
               {/* OTP Input */}
               <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                     <Input
                        key={index}
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        className="w-12 h-12 text-center text-lg font-semibold"
                        disabled={loading || isMaxAttemptsExceeded}
                     />
                  ))}
               </div>

               {/* Attempts Remaining */}
               {attemptsRemaining < 5 && attemptsRemaining > 0 && (
                  <div className="text-center text-sm text-yellow-600 dark:text-yellow-400 font-medium">
                     ⚠️ {attemptsRemaining} {attemptsRemaining === 1 ? 'attempt' : 'attempts'} remaining
                  </div>
               )}

               {/* Max Attempts Exceeded */}
               {isMaxAttemptsExceeded && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                     <div className="font-semibold mb-1">Maximum Attempts Exceeded</div>
                     <div className="text-xs">Please request a new OTP to continue.</div>
                  </div>
               )}

               {/* Rate Limit Warning */}
               {isRateLimited && (
                  <div className="p-3 text-sm text-yellow-700 dark:text-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg text-center">
                     <div className="font-semibold mb-1">Rate Limit Exceeded</div>
                     <div className="text-xs">
                        Too many OTP requests. Please wait{' '}
                        <span className="font-bold">{rateLimitMinutes} minute{rateLimitMinutes !== 1 ? 's' : ''}</span>{' '}
                        before requesting a new OTP.
                     </div>
                  </div>
               )}

               {/* Error Message */}
               {error && !isMaxAttemptsExceeded && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                     {error}
                  </div>
               )}

               {/* Success Message */}
               {success && (
                  <div className="p-3 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-center">
                     {success}
                  </div>
               )}

               {/* Verify Button */}
               <Button
                  type="submit"
                  className="w-full"
                  disabled={loading || otp.join('').length !== 6 || isMaxAttemptsExceeded}
               >
                  {isVerifying ? 'Verifying...' : 'Verify & Continue'}
               </Button>

               {/* Resend OTP */}
               <div className="text-center text-sm">
                  {isMaxAttemptsExceeded ? (
                     <button
                        type="button"
                        onClick={handleResend}
                        disabled={loading || isRateLimited}
                        className="text-primary hover:underline font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                     >
                        Request New OTP
                     </button>
                  ) : canResend && !isRateLimited ? (
                     <button
                        type="button"
                        onClick={handleResend}
                        disabled={loading}
                        className="text-primary hover:underline font-medium disabled:opacity-50"
                     >
                        Resend OTP
                     </button>
                  ) : !isRateLimited ? (
                     <p className="text-muted-foreground">
                        Resend OTP in{' '}
                        <span className="font-medium text-foreground">{resendTimer}s</span>
                     </p>
                  ) : null}
               </div>

               {/* Back Button */}
               <div className="text-center pt-2">
                  <Button
                     type="button"
                     variant="ghost"
                     size="sm"
                     onClick={() => navigate('/admin/login', { replace: true })}
                  >
                     <ArrowLeft className="mr-2 h-4 w-4" />
                     Back to Login
                  </Button>
               </div>
            </form>
         </CardContent>
      </Card>
   );
};

export default AdminOTPVerification;
