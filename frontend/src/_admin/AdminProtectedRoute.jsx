import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '@/context/AdminAuthContext';

/**
 * Protected Route Component for Admin Panel
 * Redirects to admin login if not authenticated
 */
const AdminProtectedRoute = ({ children }) => {
   const { isAuthenticated, isLoading, checkAuth } = useAdminAuth();
   const location = useLocation();
   const [isChecking, setIsChecking] = useState(true);

   // Check authentication when component mounts
   useEffect(() => {
      const verifyAuth = async () => {
         setIsChecking(true);
         await checkAuth();
         setIsChecking(false);
      };

      verifyAuth();
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, []); // Empty dependency array - only run once on mount

   // Show loading spinner while checking authentication
   if (isLoading || isChecking) {
      return (
         <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
               <svg
                  className="animate-spin h-12 w-12 text-primary mx-auto mb-4"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
               >
                  <circle
                     className="opacity-25"
                     cx="12"
                     cy="12"
                     r="10"
                     stroke="currentColor"
                     strokeWidth="4"
                  />
                  <path
                     className="opacity-75"
                     fill="currentColor"
                     d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
               </svg>
               <p className="text-muted-foreground">Verifying authentication...</p>
            </div>
         </div>
      );
   }

   // Redirect to admin login if not authenticated
   if (!isAuthenticated) {
      return <Navigate to="/admin/login" state={{ from: location }} replace />;
   }

   // Render protected content
   return children;
};

export default AdminProtectedRoute;
