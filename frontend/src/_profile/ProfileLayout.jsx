import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, Footer } from '@/components';
import { Toaster } from '@/components/ui/sonner';

/**
 * Profile Layout Component
 * Wraps user profile pages with navigation and footer
 */
const ProfileLayout = () => {
   return (
      <>
         <Navbar />

         <main className="relative w-full">
            <Outlet />
         </main>

         <Footer />

         <Toaster position="top-right" />
      </>
   );
};

export default ProfileLayout;
