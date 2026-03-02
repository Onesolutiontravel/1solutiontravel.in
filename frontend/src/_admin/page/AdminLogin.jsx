import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAdminLogin } from '@/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { useAdminAuthAnimation } from '../AdminAuthLayout';

const AdminLogin = () => {
   const navigate = useNavigate();
   const location = useLocation();
   const { setAnimationType } = useAdminAuthAnimation();
   const [isDarkMode, setIsDarkMode] = useState(false);
   const [showPassword, setShowPassword] = useState(false);
   const [successMessage, setSuccessMessage] = useState(
      () => location.state?.message || ''
   );
   const [credentials, setCredentials] = useState({
      email: '',
      password: '',
   });

   // Detect theme changes
   useEffect(() => {
      const checkTheme = () => {
         setIsDarkMode(document.documentElement.classList.contains('dark'));
      };

      checkTheme();

      // Watch for theme changes
      const observer = new MutationObserver(checkTheme);
      observer.observe(document.documentElement, {
         attributes: true,
         attributeFilter: ['class']
      });

      return () => observer.disconnect();
   }, []);

   // Set animation type to login
   useEffect(() => {
      setAnimationType('login');
   }, [setAnimationType]);

   // Clear success message after 5 seconds
   useEffect(() => {
      if (successMessage) {
         const timer = setTimeout(() => setSuccessMessage(''), 5000);
         return () => clearTimeout(timer);
      }
   }, [successMessage]);

   const { mutate: login, isPending, isError, error: mutationError } = useAdminLogin({
      onSuccess: (response) => {
         if (response.needsOTP) {
            // 2FA — redirect to OTP verification page
            navigate('/admin/verify-otp', {
               state: { adminId: response.adminId, email: credentials.email },
               replace: true,
            });
         } else if (response.success && response.admin) {
            // Fallback: direct login (shouldn't happen with 2FA, but safe)
            sessionStorage.setItem('adminData', JSON.stringify(response.admin));
            navigate('/admin');
         }
      },
   });

   const handleChange = (e) => {
      setCredentials({
         ...credentials,
         [e.target.name]: e.target.value,
      });
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      // Validation
      if (!credentials.email.trim() || !credentials.password) {
         return;
      }

      login(credentials);
   };

   const errorMessage = mutationError?.response?.data?.message || mutationError?.message || '';

   return (
      <Card className="shadow-xl">
         {/* Header */}
         <CardHeader className="space-y-4 text-center">
            <div className="mx-auto h-14 w-14 flex items-center justify-center">
               {/* Logo */}
               <img
                  className="h-full w-auto object-contain"
                  src={isDarkMode ? "/logo.png" : "/logo.png"}
                  alt="logo" />
            </div>
            <div>
               <CardTitle className="text-2xl">Admin Login</CardTitle>
               <CardDescription className="mt-2">
                  Access the admin dashboard
               </CardDescription>
            </div>
         </CardHeader>

         {/* Form */}
         <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
               {/* Email/Phone Input */}
               <div className="space-y-2">
                  <Label htmlFor="email">Email or Phone</Label>
                  <Input
                     id="email"
                     name="email"
                     type="text"
                     autoComplete="username"
                     placeholder="Enter email or phone"
                     value={credentials.email}
                     onChange={handleChange}
                     disabled={isPending}
                  />
               </div>

               {/* Password Input */}
               <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                     <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={credentials.password}
                        onChange={handleChange}
                        disabled={isPending}
                        className="pr-10"
                     />
                     <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowPassword(v => !v)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                     >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                     </button>
                  </div>
               </div>

               {/* Forgot Password Link */}
               <div className="flex justify-end">
                  <Link
                     to="/admin/forgot-password"
                     className="text-sm text-primary hover:underline font-medium"
                  >
                     Forgot Password?
                  </Link>
               </div>

               {/* Success Message (from password reset redirect) */}
               {successMessage && (
                  <div className="p-3 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                     {successMessage}
                  </div>
               )}

               {/* Error Message */}
               {isError && errorMessage && (
                  <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg">
                     {errorMessage}
                  </div>
               )}

               {/* Submit Button */}
               <Button
                  type="submit"
                  className="w-full"
                  disabled={isPending || !credentials.email || !credentials.password}
               >
                  {isPending ? 'Logging in...' : 'Continue'}
               </Button>
            </form>
         </CardContent>
      </Card>
   );
};

export default AdminLogin;
