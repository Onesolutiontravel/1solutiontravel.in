import React, { createContext, useContext, useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import Lottie from 'lottie-react';
import { Helmet } from 'react-helmet-async';

// Create context for admin auth animation state
const AdminAuthAnimationContext = createContext();

export const useAdminAuthAnimation = () => {
   const context = useContext(AdminAuthAnimationContext);
   if (!context) {
      throw new Error('useAdminAuthAnimation must be used within AdminAuthLayout');
   }
   return context;
};

const AdminAuthLayout = () => {
   const [animationType, setAnimationType] = useState('login'); // 'login', 'otp', 'forgot-password'
   const [lottieData, setLottieData] = React.useState(null);
   const [isDarkMode, setIsDarkMode] = React.useState(false);

   // Detect theme changes
   React.useEffect(() => {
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

   // Load Lottie animation based on animation type
   React.useEffect(() => {
      let animationFile = '/admin_dashbord.json'; // Default for admin

      if (animationType === 'otp') {
         animationFile = '/otp_verification.json';
      } else if (animationType === 'forgot-password') {
         animationFile = '/Forgot_Password.json';
      }

      fetch(animationFile)
         .then(response => response.json())
         .then(data => setLottieData(data))
         .catch(error => console.error('Error loading Lottie animation:', error));
   }, [animationType]);

   return (
      <div className='h-screen w-screen overflow-hidden bg-background'>
         <Helmet>
            <meta name="robots" content="noindex, nofollow" />
            <title>Admin Login | 1solutiontravel</title>
         </Helmet>
         <div className='grid grid-cols-1 md:grid-cols-2 h-full w-full'>
            {/* Left Side - Enhanced Visual Section (50% width on desktop) */}
            <div className='hidden md:flex flex-col relative h-full w-full overflow-hidden border-r-2 border-border/50 shadow-xl'>
               {/* Background Image with Overlay */}
               <div
                  className='absolute inset-0 bg-cover bg-center bg-no-repeat'
                  style={{
                     backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop')`
                  }}
               />
               <div className='absolute inset-0 bg-gradient-to-br from-white/95 via-slate-50/90 to-blue-50/95 dark:from-slate-950/95 dark:via-slate-900/90 dark:to-blue-950/95' />

               {/* Additional gradient overlay for depth */}
               <div className='absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 dark:to-black/30' />

               {/* Logo Section */}
               <motion.div
                  className='p-8'
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
               >
                  <div className='flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-primary/30 shadow-xl w-fit'>
                     <img
                        src={isDarkMode ? "/logo.png" : "/logo.png"}
                        alt='Logo'
                        className='h-10 w-auto object-contain'
                     />
                  </div>
               </motion.div>

               {/* Lottie Animation */}
               <div className='flex-1 flex items-center justify-center p-8'>
                  {lottieData && (
                     <motion.div
                        key={animationType}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className='w-full max-w-lg relative'
                     >
                        {/* Glow effect behind animation */}
                        <div className='absolute inset-0 bg-gradient-to-br from-blue-400/20 via-slate-400/20 to-purple-400/20 blur-3xl rounded-full' />
                        <div className='relative'>
                           <Lottie
                              animationData={lottieData}
                              loop={true}
                              autoplay={true}
                              style={{ width: '100%', height: 'auto' }}
                           />
                        </div>
                     </motion.div>
                  )}
               </div>

               {/* Content Section */}
               <div className='p-8 pb-12 relative'>
                  <motion.div
                     initial={{ opacity: 0, y: 30 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.8, delay: 0.3 }}
                     className='max-w-lg'
                  >
                     <h1 className='font-display text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight'>
                        Admin Control
                        <span className='block bg-gradient-to-r from-blue-600 via-slate-600 to-purple-600 bg-clip-text text-transparent mt-2'>
                           Center
                        </span>
                     </h1>
                     <p className='text-muted-foreground text-lg font-medium mb-6 leading-relaxed'>
                        Manage your travel business efficiently with powerful admin tools and insights.
                     </p>

                     {/* Feature Pills */}
                     <div className='flex flex-wrap gap-3'>
                        {['Secure Access', 'Full Control', 'Real-time Data'].map((feature, idx) => (
                           <motion.div
                              key={feature}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                              className='px-4 py-2 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm border border-primary/30 text-foreground text-sm font-medium shadow-lg'
                           >
                              {feature}
                           </motion.div>
                        ))}
                     </div>
                  </motion.div>
               </div>
            </div>

            {/* Right Side - Form Content (50% width on desktop) */}
            <div className='flex flex-col h-full w-full overflow-hidden relative bg-background'>
               {/* Home Button */}
               <Link
                  to='/'
                  className='absolute top-4 right-4 md:top-6 md:right-6 z-10 p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 hover:scale-110'
                  aria-label='Go to Home'
               >
                  <Home className='w-5 h-5 md:w-6 md:h-6' />
               </Link>

               <div className='flex-1 overflow-y-auto overflow-x-hidden flex items-center justify-center p-4 md:p-8'>
                  <motion.div
                     className='w-full max-w-md'
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     transition={{ duration: 0.6 }}
                  >
                     <AdminAuthAnimationContext.Provider value={{ animationType, setAnimationType }}>
                        <Outlet />
                     </AdminAuthAnimationContext.Provider>
                  </motion.div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default AdminAuthLayout;
