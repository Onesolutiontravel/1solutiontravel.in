import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

/**
 * Profile Avatar Component
 * Displays the first letter of the user's name with dropdown menu
 * Shows logout option when clicked
 */
export const ProfileAvatar = ({ className }) => {
   const { user, isAuthenticated, logout } = useAuth();
   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   const dropdownRef = useRef(null);

   // Close dropdown when clicking outside
   useEffect(() => {
      const handleClickOutside = (event) => {
         if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsDropdownOpen(false);
         }
      };

      if (isDropdownOpen) {
         document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
         document.removeEventListener('mousedown', handleClickOutside);
      };
   }, [isDropdownOpen]);

   // Handle logout
   const handleLogout = async () => {
      try {
         setIsDropdownOpen(false);
         await logout();
         // No navigation needed - backend/context handles redirect
      } catch (error) {
         console.error('Logout failed:', error);
      }
   };

   // Don't show if user is not authenticated or user data is not available
   if (!isAuthenticated || !user || !user.name) {
      return null;
   }

   // Get the first letter of the user's name
   const firstLetter = user.name.charAt(0).toUpperCase();

   return (
      <div className="relative" ref={dropdownRef}>
         {/* Avatar */}
         <div
            className={cn(
               'flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-lg shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200',
               className
            )}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            title={user.name}>
            {firstLetter}
         </div>

         {/* Dropdown Menu */}
         {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-lg bg-white dark:bg-neutral-800 shadow-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden z-50">
               {/* User Info */}
               <div className="px-4 pt-3 border-b border-neutral-200 dark:border-neutral-700">
                  <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                     {user.name}
                  </p>
               </div>

               {/* Menu Items */}
               <div className="py-1">
                  <button
                     onClick={handleLogout}
                     className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                     Logout
                  </button>
               </div>
            </div>
         )}
      </div>
   );
};

export default ProfileAvatar;
