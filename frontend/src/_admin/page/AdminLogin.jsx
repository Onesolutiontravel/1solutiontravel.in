import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminLogin } from '@/hooks';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock } from 'lucide-react';
import { useAdminAuthAnimation } from '../AdminAuthLayout';

const AdminLogin = () => {
   const navigate = useNavigate();
   const { setAnimationType } = useAdminAuthAnimation();
   const [isDarkMode, setIsDarkMode] = useState(false);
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

   const { mutate: login, isPending, isError, error: mutationError } = useAdminLogin({
      onSuccess: (response) => {
         if (response.success) {
            // Store admin data in sessionStorage
            sessionStorage.setItem('adminData', JSON.stringify(response.admin));
            // Navigate to admin dashboard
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
                  src={isDarkMode ? "/1solutiontravel_transparent_light.png" : "/1solutiontravel_transparent_dark.png"}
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
                  <Input
                     id="password"
                     name="password"
                     type="password"
                     autoComplete="current-password"
                     placeholder="Enter your password"
                     value={credentials.password}
                     onChange={handleChange}
                     disabled={isPending}
                  />
               </div>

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
