import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ShieldCheck, ArrowLeft } from 'lucide-react';
import { useAdminAuthAnimation } from '../AdminAuthLayout';

const AdminOTPVerification = () => {
   const navigate = useNavigate();
   const location = useLocation();
   const { setAnimationType } = useAdminAuthAnimation();
   const [otp, setOtp] = useState(['', '', '', '', '', '']);
   const [isVerifying, setIsVerifying] = useState(false);
   const [error, setError] = useState('');
   const [timer, setTimer] = useState(180); // 3 minutes
   const inputRefs = useRef([]);

   // Get email from location state
   const email = location.state?.email || '';

   // Set animation type to OTP
   useEffect(() => {
      setAnimationType('otp');
   }, [setAnimationType]);

   // Timer countdown
   useEffect(() => {
      if (timer > 0) {
         const interval = setInterval(() => {
            setTimer((prev) => prev - 1);
         }, 1000);
         return () => clearInterval(interval);
      }
   }, [timer]);

   // Format timer display
   const formatTime = (seconds) => {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
   };

   // Handle OTP input change
   const handleChange = (index, value) => {
      // Only allow numbers
      if (value && !/^\d+$/.test(value)) return;

      const newOtp = [...otp];
      newOtp[index] = value.slice(-1); // Take only the last character
      setOtp(newOtp);
      setError('');

      // Auto-focus next input
      if (value && index < 5) {
         inputRefs.current[index + 1]?.focus();
      }
   };

   // Handle backspace
   const handleKeyDown = (index, e) => {
      if (e.key === 'Backspace' && !otp[index] && index > 0) {
         inputRefs.current[index - 1]?.focus();
      }
   };

   // Handle paste
   const handlePaste = (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').slice(0, 6);
      if (/^\d+$/.test(pastedData)) {
         const newOtp = pastedData.split('');
         setOtp([...newOtp, ...Array(6 - newOtp.length).fill('')]);
         // Focus last filled input or last input
         const lastIndex = Math.min(pastedData.length, 5);
         inputRefs.current[lastIndex]?.focus();
      }
   };

   // Handle OTP verification
   const handleVerify = async (e) => {
      e.preventDefault();
      const otpString = otp.join('');

      if (otpString.length !== 6) {
         setError('Please enter complete OTP');
         return;
      }

      setIsVerifying(true);
      setError('');

      try {
         // TODO: Implement actual API call to verify admin OTP
         // const response = await verifyAdminOTP({ email, otp: otpString });

         // Simulating API call
         await new Promise(resolve => setTimeout(resolve, 1000));

         // Navigate to admin dashboard on success
         navigate('/admin');
      } catch (err) {
         setError(err.response?.data?.message || 'Invalid OTP. Please try again.');
      } finally {
         setIsVerifying(false);
      }
   };

   // Handle resend OTP
   const handleResend = async () => {
      setTimer(180);
      setOtp(['', '', '', '', '', '']);
      setError('');
      inputRefs.current[0]?.focus();

      try {
         // TODO: Implement actual API call to resend admin OTP
         // await resendAdminOTP({ email });
      } catch (err) {
         setError('Failed to resend OTP. Please try again.');
      }
   };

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
                        disabled={isVerifying}
                     />
                  ))}
               </div>

               {/* Timer */}
               <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                     {timer > 0 ? (
                        <>Time remaining: <span className="font-medium text-foreground">{formatTime(timer)}</span></>
                     ) : (
                        <span className="text-destructive">OTP expired</span>
                     )}
                  </p>
               </div>

               {/* Error Message */}
               {error && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg text-center">
                     {error}
                  </div>
               )}

               {/* Verify Button */}
               <Button
                  type="submit"
                  className="w-full"
                  disabled={isVerifying || otp.join('').length !== 6 || timer === 0}
               >
                  {isVerifying ? 'Verifying...' : 'Verify & Continue'}
               </Button>

               {/* Resend OTP */}
               <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                     Didn't receive the code?{' '}
                     <button
                        type="button"
                        onClick={handleResend}
                        className="text-primary hover:underline font-medium"
                        disabled={timer > 0}
                     >
                        Resend OTP
                     </button>
                  </p>
               </div>

               {/* Back Button */}
               <div className="text-center pt-2">
                  <Button
                     type="button"
                     variant="ghost"
                     size="sm"
                     onClick={() => navigate('/admin/login')}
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
