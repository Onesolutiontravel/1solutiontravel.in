import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, WhatsAppFloat, Footer, BottomNavBar, Breadcrumbs } from '@/components';
// import { FloatingDock } from '@/components/ui/floating-dock';
// import { NAV_ITEMS } from '@/constants/navItems';
const RootLayout = () => {


   return (
      <>
         {/* Fixed Background Image - Behind everything */}
         <div
            className="fixed inset-0 bg-cover bg-center bg-no-repeat -z-50"
            style={{
               backgroundImage: `url('https://images.unsplash.com/photo-1577193647731-2e0c1d04a565?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`,
               backgroundAttachment: 'fixed'
            }}
         />

         {/* Theme-aware Overlay Layer with Green Tint - Provides consistent shading */}
         <div className="fixed inset-0 -z-40 bg-gradient-to-br from-green-50/70 via-white/65 to-emerald-50/65 dark:from-green-950/65 dark:via-black/60 dark:to-green-950/55" />

         <Navbar />

         {/* Floating Dock - Commented out and replaced with BottomNavBar */}
         {/* <div className='fixed bottom-4 left-0 right-0 z-40 flex justify-center py-3 pointer-events-none md:hidden'>
            <div className='pointer-events-auto'>
               <FloatingDock
                  items={NAV_ITEMS.filter(item => item.href !== '/contact-us')}
                  desktopClassName='bg-white/10 dark:bg-gray-900/50 backdrop-blur-md border border-white/20'
               />
            </div>
         </div> */}

         {/* Bottom Navigation Bar - Clean app-like navigation for mobile devices */}
         <BottomNavBar />

         <main className="relative w-full">
            <Breadcrumbs />
            <Outlet />
         </main>



         {/* Footer */}
         <Footer />

         {/* WhatsApp Floating Button */}
         <WhatsAppFloat
            phoneNumber="+916296869329"
            message="Hello! I would like to inquire about your travel packages."
         />
      </>
   );
};

export default RootLayout;