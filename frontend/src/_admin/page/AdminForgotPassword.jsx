import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAdminForgotPassword } from '@/hooks';
import { useAdminAuthAnimation } from '../AdminAuthLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Mail } from 'lucide-react';

const AdminForgotPassword = () => {
   const navigate = useNavigate();
   const { setAnimationType } = useAdminAuthAnimation();
   const [isDarkMode, setIsDarkMode] = useState(false);
   const [email, setEmail] = useState('');
   const [validationError, setValidationError] = useState('');
   const [rateLimitMinutes, setRateLimitMinutes] = useState(0);

   // Detect theme changes
   useEffect(() => {
      const checkTheme = () => {
         setIsDarkMode(document.documentElement.classList.contains('dark'));
      };

      checkTheme();

      const observer = new MutationObserver(checkTheme);
      observer.observe(document.documentElement, {
         attributes: true,
         attributeFilter: ['class']
      });

      return () => observer.disconnect();
   }, []);

   // Set animation type to forgot-password
   useEffect(() => {
      setAnimationType('forgot-password');
   }, [setAnimationType]);

   // Rate limit countdown
   useEffect(() => {
      if (rateLimitMinutes > 0) {
         const timer = setTimeout(() => setRateLimitMinutes((prev) => prev - 1), 60000);
         return () => clearTimeout(timer);
      }
   }, [rateLimitMinutes]);

   const {
      mutate: requestPasswordReset,
      isPending,
      isError,
      error: mutationError,
   } = useAdminForgotPassword({
      onSuccess: (response) => {
         if (response.success && response.adminId) {
            // Store in sessionStorage for page reload resilience
            sessionStorage.setItem('adminResetId', response.adminId);
            sessionStorage.setItem('adminResetEmail', email);

            navigate('/admin/reset-password', {
               state: { adminId: response.adminId, email: email, fromForgotPassword: true },
            });
         }
      },
      onError: (error) => {
         if (error?.response?.status === 429) {
            const timeRemaining = error.response.data?.timeRemaining || 60;
            setRateLimitMinutes(timeRemaining);
         }
      },
   });

   const handleEmailChange = (e) => {
      setEmail(e.target.value);
      if (validationError) setValidationError('');
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      if (!email.trim()) {
         setValidationError('Email is required');
         return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
         setValidationError('Please provide a valid email address');
         return;
      }

      setValidationError('');
      requestPasswordReset(email);
   };

   const errorMessage =
      validationError ||
      mutationError?.response?.data?.message ||
      mutationError?.message ||
      '';

   const isRateLimited = rateLimitMinutes > 0;

   return (
      <Card className="shadow-xl">
         {/* Header */}
         <CardHeader className="space-y-4 text-center">
            <div className="mx-auto h-14 w-14 flex items-center justify-center">
               <img
                  className="h-full w-auto object-contain"
                  src={isDarkMode ? '/logo.png' : '/logo.png'}
                  alt="logo"
               />
            </div>
            <div>
               <CardTitle className="text-2xl">Forgot Password?</CardTitle>
               <CardDescription className="mt-2">
                  Enter your admin email and we'll send you an OTP to reset your password
               </CardDescription>
            </div>
         </CardHeader>

         {/* Form */}
         <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
               {/* Email Input */}
               <div className="space-y-2">
                  <Label htmlFor="admin-forgot-email">Email Address</Label>
                  <div className="relative">
                     <Input
                        id="admin-forgot-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="Enter your registered email"
                        value={email}
                        onChange={handleEmailChange}
                        disabled={isPending || isRateLimited}
                        className="pr-10"
                     />
                     <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  </div>
               </div>

               {/* Rate Limit Warning */}
               {isRateLimited && (
                  <div className="p-3 text-sm text-yellow-700 dark:text-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                     <div className="font-semibold mb-1">⏱️ Rate Limit Exceeded</div>
                     <div className="text-xs">
                        Too many password reset requests. Please wait{' '}
                        <span className="font-bold">
                           {rateLimitMinutes} minute{rateLimitMinutes !== 1 ? 's' : ''}
                        </span>{' '}
                        before trying again.
                     </div>
                  </div>
               )}

               {/* Error Message */}
               {(isError || validationError) && errorMessage && !isRateLimited && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg">
                     {errorMessage}
                  </div>
               )}

               {/* Submit Button */}
               <Button
                  type="submit"
                  className="w-full"
                  disabled={isPending || !email || isRateLimited}
               >
                  {isPending ? 'Sending OTP...' : 'Send OTP'}
               </Button>

               {/* Help Text */}
               <div className="p-3 bg-muted/50 rounded-lg">
                  <div className="text-xs text-muted-foreground space-y-1">
                     <p className="font-semibold text-foreground">Having trouble?</p>
                     <ul className="list-disc list-inside space-y-0.5">
                        <li>Make sure you're using the email registered with your admin account</li>
                        <li>Check your spam folder if you don't receive the OTP</li>
                        <li>You can request a new OTP up to 5 times per hour</li>
                     </ul>
                  </div>
               </div>

               {/* Back to Login */}
               <div className="text-center pt-2">
                  <Button
                     type="button"
                     variant="ghost"
                     size="sm"
                     asChild
                  >
                     <Link to="/admin/login">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Login
                     </Link>
                  </Button>
               </div>
            </form>
         </CardContent>
      </Card>
   );
};

export default AdminForgotPassword;
