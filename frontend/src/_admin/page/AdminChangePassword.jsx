import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { KeyRound, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useChangeAdminPassword, useAdminResendOTP } from '@/hooks';
import { useAdminAuth } from '@/context/AdminAuthContext';

const AdminChangePassword = () => {
   const navigate = useNavigate();
   const { admin, logout } = useAdminAuth();

   // ── Step management ──────────────────────────────────────────────────────
   const [step, setStep] = useState(1); // 1 = password form, 2 = OTP verification
   const [adminId, setAdminId] = useState('');

   // ── Step 1: Password fields ──────────────────────────────────────────────
   const [currentPassword, setCurrentPassword] = useState('');
   const [newPassword, setNewPassword] = useState('');
   const [confirmPassword, setConfirmPassword] = useState('');
   const [showCurrentPassword, setShowCurrentPassword] = useState(false);
   const [showNewPassword, setShowNewPassword] = useState(false);
   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

   // ── Step 2: OTP fields ───────────────────────────────────────────────────
   const [otp, setOtp] = useState(['', '', '', '', '', '']);
   const [attemptsRemaining, setAttemptsRemaining] = useState(5);
   const [resendTimer, setResendTimer] = useState(60);
   const [canResend, setCanResend] = useState(false);
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);
   const inputRefs = useRef([]);

   // ── Shared state ─────────────────────────────────────────────────────────
   const [error, setError] = useState('');
   const [success, setSuccess] = useState('');
   const [validationError, setValidationError] = useState('');

   // ── Timers ───────────────────────────────────────────────────────────────

   // Resend cooldown timer (60s)
   useEffect(() => {
      if (step !== 2) return;
      if (resendTimer > 0) {
         const timer = setTimeout(() => setResendTimer((t) => t - 1), 1000);
         return () => clearTimeout(timer);
      } else {
         setCanResend(true);
      }
   }, [resendTimer, step]);

   // Rate limit countdown (minutes)
   useEffect(() => {
      if (rateLimitMinutes > 0) {
         const timer = setTimeout(() => setRateLimitMinutes((m) => m - 1), 60000);
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   // Auto-focus first OTP input on step 2
   useEffect(() => {
      if (step === 2) {
         inputRefs.current[0]?.focus();
      }
   }, [step]);

   // ── Mutations ────────────────────────────────────────────────────────────

   const { mutate: changePassword, isPending: isChanging } = useChangeAdminPassword({
      onSuccess: (response) => {
         if (response.needsOTP) {
            // Step 1 succeeded — transition to OTP step
            setAdminId(response.adminId);
            setError('');
            setValidationError('');
            setSuccess('OTP sent to your registered email.');
            setStep(2);
            return;
         }

         if (response.success) {
            // Step 2 succeeded — password changed
            setSuccess('Password changed successfully! Logging out…');

            setTimeout(async () => {
               try {
                  await logout();
               } catch {
                  // Ignore logout errors — session is already invalidated server-side
               }
               navigate('/admin/login', {
                  state: { message: 'Password changed successfully! Please login with your new password.' },
                  replace: true,
               });
            }, 1500);
         }
      },
      onError: (err) => {
         const data = err?.response?.data;
         setError(data?.message || 'Failed to change password. Please try again.');

         if (data?.attemptsRemaining !== undefined) {
            setAttemptsRemaining(data.attemptsRemaining);
         }

         if (err?.response?.status === 429 && step === 2) {
            setAttemptsRemaining(0);
         }

         // Clear OTP on failure in step 2
         if (step === 2) {
            setOtp(['', '', '', '', '', '']);
            inputRefs.current[0]?.focus();
         }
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
            setValidationError('');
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

   const loading = isChanging || isResending;
   const isMaxAttemptsExceeded = attemptsRemaining === 0;
   const isRateLimited = rateLimitMinutes > 0;

   // ── OTP Input Handlers ───────────────────────────────────────────────────

   const handleOtpChange = (index, value) => {
      if (value && !/^\d+$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1);
      setOtp(newOtp);
      setError('');
      setSuccess('');
      setValidationError('');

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

   // ── Submit Handlers ──────────────────────────────────────────────────────

   const handleStep1Submit = (e) => {
      e.preventDefault();

      if (!currentPassword.trim()) {
         setValidationError('Please enter your current password');
         return;
      }

      if (!newPassword.trim()) {
         setValidationError('Please enter a new password');
         return;
      }

      if (newPassword.length < 6) {
         setValidationError('New password must be at least 6 characters long');
         return;
      }

      if (currentPassword === newPassword) {
         setValidationError('New password must be different from current password');
         return;
      }

      if (newPassword !== confirmPassword) {
         setValidationError('Passwords do not match');
         return;
      }

      setValidationError('');
      setError('');
      setSuccess('');
      changePassword({ currentPassword, newPassword });
   };

   const handleStep2Submit = (e) => {
      e.preventDefault();
      const otpValue = otp.join('');

      if (otpValue.length !== 6) {
         setValidationError('Please enter the complete 6-digit OTP');
         return;
      }

      setValidationError('');
      setError('');
      setSuccess('');
      changePassword({ currentPassword, newPassword, otp: otpValue });
   };

   const handleResend = () => {
      if (!canResend || loading || isRateLimited) return;
      setSuccess('');
      setError('');
      resendOtp({ adminId });
   };

   const handleBackToStep1 = () => {
      setStep(1);
      setOtp(['', '', '', '', '', '']);
      setAttemptsRemaining(5);
      setResendTimer(60);
      setCanResend(false);
      setRateLimitMinutes(0);
      setError('');
      setSuccess('');
      setValidationError('');
   };

   // ── Render ───────────────────────────────────────────────────────────────

   return (
      <div className="mx-auto max-w-md">
         <Card className="shadow-xl">
            {/* Header */}
            <CardHeader className="space-y-4 text-center">
               <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center">
                  <KeyRound className="h-8 w-8 text-primary-foreground" />
               </div>
               <div>
                  <CardTitle className="text-2xl">Change Password</CardTitle>
                  <CardDescription className="mt-2">
                     {step === 1
                        ? 'Enter your current password and choose a new one.'
                        : (
                           <>
                              Enter the 6-digit code sent to
                              <br />
                              <span className="font-medium text-foreground">{admin?.email || 'your email'}</span>
                           </>
                        )
                     }
                  </CardDescription>
               </div>
            </CardHeader>

            {/* Form */}
            <CardContent>
               {step === 1 ? (
                  /* ── Step 1: Password Form ─────────────────────────────── */
                  <form onSubmit={handleStep1Submit} className="space-y-5">
                     {/* Current Password */}
                     <div className="space-y-2">
                        <Label htmlFor="current-password">Current Password</Label>
                        <div className="relative">
                           <Input
                              id="current-password"
                              name="currentPassword"
                              type={showCurrentPassword ? 'text' : 'password'}
                              autoComplete="current-password"
                              placeholder="Enter current password"
                              value={currentPassword}
                              onChange={(e) => {
                                 setCurrentPassword(e.target.value);
                                 setValidationError('');
                                 setError('');
                              }}
                              disabled={loading}
                              className="pr-10"
                           />
                           <button
                              type="button"
                              tabIndex={-1}
                              onClick={() => setShowCurrentPassword((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                           >
                              {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                           </button>
                        </div>
                     </div>

                     {/* New Password */}
                     <div className="space-y-2">
                        <Label htmlFor="new-password">New Password</Label>
                        <div className="relative">
                           <Input
                              id="new-password"
                              name="newPassword"
                              type={showNewPassword ? 'text' : 'password'}
                              autoComplete="new-password"
                              placeholder="Enter new password (min 6 characters)"
                              value={newPassword}
                              onChange={(e) => {
                                 setNewPassword(e.target.value);
                                 setValidationError('');
                              }}
                              disabled={loading}
                              className="pr-10"
                           />
                           <button
                              type="button"
                              tabIndex={-1}
                              onClick={() => setShowNewPassword((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                           >
                              {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                           </button>
                        </div>
                     </div>

                     {/* Confirm Password */}
                     <div className="space-y-2">
                        <Label htmlFor="confirm-password">Confirm New Password</Label>
                        <div className="relative">
                           <Input
                              id="confirm-password"
                              name="confirmPassword"
                              type={showConfirmPassword ? 'text' : 'password'}
                              autoComplete="new-password"
                              placeholder="Confirm new password"
                              value={confirmPassword}
                              onChange={(e) => {
                                 setConfirmPassword(e.target.value);
                                 setValidationError('');
                              }}
                              disabled={loading}
                              className="pr-10"
                           />
                           <button
                              type="button"
                              tabIndex={-1}
                              onClick={() => setShowConfirmPassword((v) => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                           >
                              {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                           </button>
                        </div>
                     </div>

                     {/* Validation Error */}
                     {validationError && (
                        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                           {validationError}
                        </div>
                     )}

                     {/* Error Message */}
                     {error && (
                        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                           {error}
                        </div>
                     )}

                     {/* Submit Button */}
                     <Button
                        type="submit"
                        className="w-full"
                        disabled={loading || !currentPassword || !newPassword || !confirmPassword}
                     >
                        {isChanging ? 'Verifying...' : 'Continue'}
                     </Button>

                     {/* Back to Dashboard */}
                     <div className="text-center pt-2">
                        <Button
                           type="button"
                           variant="ghost"
                           size="sm"
                           onClick={() => navigate('/admin')}
                        >
                           <ArrowLeft className="mr-2 h-4 w-4" />
                           Back to Dashboard
                        </Button>
                     </div>
                  </form>
               ) : (
                  /* ── Step 2: OTP Verification ──────────────────────────── */
                  <form onSubmit={handleStep2Submit} className="space-y-5">
                     {/* OTP Input */}
                     <div className="space-y-2">
                        <Label className="text-center block">Verification Code</Label>
                        <div className="flex justify-center gap-2">
                           {otp.map((digit, index) => (
                              <Input
                                 key={index}
                                 ref={(el) => (inputRefs.current[index] = el)}
                                 type="text"
                                 inputMode="numeric"
                                 maxLength={1}
                                 value={digit}
                                 onChange={(e) => handleOtpChange(index, e.target.value)}
                                 onKeyDown={(e) => handleKeyDown(index, e)}
                                 onPaste={handlePaste}
                                 className="w-12 h-12 text-center text-lg font-semibold"
                                 disabled={loading || isMaxAttemptsExceeded}
                              />
                           ))}
                        </div>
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
                              <span className="font-bold">
                                 {rateLimitMinutes} minute{rateLimitMinutes !== 1 ? 's' : ''}
                              </span>{' '}
                              before requesting a new OTP.
                           </div>
                        </div>
                     )}

                     {/* Validation Error */}
                     {validationError && (
                        <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                           {validationError}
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
                        {isChanging ? 'Changing Password...' : 'Verify & Change Password'}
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

                     {/* Back to Password Form */}
                     <div className="text-center pt-2">
                        <Button
                           type="button"
                           variant="ghost"
                           size="sm"
                           onClick={handleBackToStep1}
                        >
                           <ArrowLeft className="mr-2 h-4 w-4" />
                           Back to Password Form
                        </Button>
                     </div>
                  </form>
               )}
            </CardContent>
         </Card>
      </div>
   );
};

export default AdminChangePassword;
