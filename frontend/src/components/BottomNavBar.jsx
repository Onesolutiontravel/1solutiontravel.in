import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '@/constants/navItems';

/**
 * BottomNavBar Component
 * 
 * A clean, app-like bottom navigation bar for mobile devices.
 * Inspired by popular apps like Flipkart, Uber, and Amazon.
 * 
 * Features:
 * - Fixed bottom positioning
 * - Mobile-only display (hidden on desktop)
 * - Active route highlighting
 * - Clean, minimal design without animations
 * - Responsive and scalable
 * - Supports multiple navigation items
 */
const BottomNavBar = () => {
   const location = useLocation();

   // Filter out contact-us as it's handled separately in the navbar
   const navItems = NAV_ITEMS.filter(item => item.href !== '/contact-us');

   return (
      <nav className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-white/98 via-white/96 to-white/95 dark:from-neutral-950/98 dark:via-neutral-950/96 dark:to-neutral-950/95 backdrop-blur-2xl backdrop-saturate-150 border-t border-gray-200/60 dark:border-gray-800/60 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.3)]">
         <div className="flex items-stretch h-14 overflow-x-auto scrollbar-hide">
            {navItems.map((item) => {
               const isActive = location.pathname === item.href;

               return (
                  <Link
                     key={item.title}
                     to={item.href}
                     className={`relative flex flex-col items-center justify-center gap-0.5 min-w-[4.5rem] px-3 flex-shrink-0 transition-all duration-200 ${isActive
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                        }`}
                  >
                     {/* Active top indicator */}
                     {isActive && (
                        <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] rounded-b-full bg-gradient-to-r from-green-500 via-green-600 to-green-500 dark:from-green-400 dark:via-green-500 dark:to-green-400 shadow-sm" />
                     )}

                     {/* Icon */}
                     <span className="h-5 w-5">{item.icon}</span>

                     {/* Label */}
                     <span className={`text-[10px] leading-tight ${isActive ? 'font-semibold' : 'font-medium'
                        }`}>
                        {item.title}
                     </span>
                  </Link>
               );
            })}
         </div>
      </nav>
   );
};

export default BottomNavBar;
