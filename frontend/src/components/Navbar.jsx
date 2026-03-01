import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from '@/components';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/components/ui/theme-provider';
import AffiliationForm from './AffiliationForm';
import { NAV_ITEMS } from '@/constants/navItems';
import {
   User,
   LogOut,
   Handshake,
} from 'lucide-react';


const Navbar = () => {
   const { user, isAuthenticated, logout } = useAuth();
   const { theme } = useTheme();
   const location = useLocation();
   const [showProfileDropdown, setShowProfileDropdown] = useState(false);
   const [showAffiliationForm, setShowAffiliationForm] = useState(false);
   const isDarkMode = theme === 'dark';

   const handleProfileClick = () => {
      setShowProfileDropdown(!showProfileDropdown);
   };

   return (
      <>
         {/* Affiliation Form Popup */}
         <AffiliationForm
            open={showAffiliationForm}
            onOpenChange={setShowAffiliationForm}
         />

         {/* Top Navigation Bar */}
         <nav
            className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/10 dark:bg-gray-900/50 backdrop-blur-md border-b border-white/20 shadow-lg"
         >
            <div className="w-full px-4 sm:px-6 lg:px-8">
               <div className="flex items-center justify-between h-16 md:gap-2 lg:gap-4">
                  {/* Left Side - Logo */}
                  <div className="flex items-center flex-shrink-0 md:flex-1">
                     <Link to="/" className="flex items-center">
                        <img
                           src={isDarkMode ? "/1solutiontravel_transparent_light.png" : "/1solutiontravel_transparent_dark.png"}
                           alt="Logo"
                           className="h-auto w-auto object-contain max-h-14 md:max-h-16 transition-all duration-300"
                        />
                     </Link>
                  </div>

                  {/* Center - Navigation Links (Desktop only, hidden on mobile where dock is used) */}
                  <div className="hidden md:flex items-center justify-center gap-0.5 lg:gap-1 flex-shrink-0">
                     {NAV_ITEMS.map((item) => {
                        const isActive = location.pathname === item.href;
                        return (
                           <Link
                              key={item.title}
                              to={item.href}
                              className={`group relative flex items-center gap-1 px-2 py-1.5 lg:px-3 lg:py-2 rounded-full text-xs font-medium transition-all duration-300 whitespace-nowrap ${isActive
                                 ? 'bg-gray-200 dark:bg-neutral-800 text-gray-900 dark:text-white shadow-md'
                                 : 'bg-gray-100/50 dark:bg-neutral-800/50 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-800 hover:text-gray-900 dark:hover:text-white hover:shadow-md'
                                 }`}
                           >
                              <span className={`h-3.5 w-3.5 lg:h-4 lg:w-4 flex-shrink-0 transition-all duration-300 ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white'}`}>{item.icon}</span>
                              <span className="hidden lg:inline">{item.title}</span>
                           </Link>
                        );
                     })}
                  </div>

                  {/* Right Side - Affiliate, Auth & Theme (Desktop) */}
                  <div className="hidden md:flex items-center justify-end gap-0.5 lg:gap-1 flex-shrink-0 md:flex-1">
                     {/* Affiliate Program Button */}
                     <button
                        onClick={() => setShowAffiliationForm(true)}
                        className="flex items-center gap-1 px-2 py-1.5 lg:px-3 lg:py-2 rounded-full text-xs font-medium text-gray-700 dark:text-gray-300 bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40 hover:from-purple-200 hover:to-pink-200 dark:hover:from-purple-800/50 dark:hover:to-pink-800/50 transition-all duration-300 border border-purple-200/50 dark:border-purple-700/50 shadow-md hover:shadow-lg backdrop-blur-sm whitespace-nowrap"
                        title="Join Affiliate Program"
                     >
                        <Handshake className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                        <span className="hidden lg:inline">Affiliate</span>
                     </button>

                     {isAuthenticated && user ? (
                        <div className="relative">
                           <button
                              onClick={handleProfileClick}
                              className="flex items-center justify-center h-8 w-8 lg:h-9 lg:w-9 rounded-full hover:bg-gray-200 dark:hover:bg-neutral-800 transition-all duration-300 shadow-md hover:shadow-lg"
                           >
                              <div className="flex h-7 w-7 lg:h-8 lg:w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-xs lg:text-sm shadow-md">
                                 {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                              </div>
                           </button>

                           {/* Profile Dropdown */}
                           {showProfileDropdown && (
                              <>
                                 <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowProfileDropdown(false)}
                                 />
                                 <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-20">
                                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                       <Link
                                          to="/profile"
                                          onClick={() => setShowProfileDropdown(false)}
                                          className="block hover:opacity-80 transition-opacity"
                                       >
                                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                             {user.name}
                                          </p>
                                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                             {user.email}
                                          </p>
                                       </Link>
                                    </div>
                                    <div className="p-2">
                                       <button
                                          onClick={() => {
                                             setShowProfileDropdown(false);
                                             logout();
                                          }}
                                          className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                                       >
                                          <LogOut className="h-4 w-4" />
                                          <span>Logout</span>
                                       </button>
                                    </div>
                                 </div>
                              </>
                           )}
                        </div>
                     ) : (
                        <Link
                           to="/login"
                           className="flex items-center justify-center h-8 w-8 lg:h-9 lg:w-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 shadow-md hover:shadow-lg"
                           title="Login"
                        >
                           <User className="h-4 w-4" />
                        </Link>
                     )}

                     <ThemeToggle />

                  </div>

                  {/* Mobile - Right Side Actions */}
                  <div className="flex md:hidden items-center gap-1.5 sm:gap-2 flex-shrink-0">
                     <ThemeToggle />

                     {/* Affiliate Program Button - Mobile */}
                     <button
                        onClick={() => setShowAffiliationForm(true)}
                        className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white transition-all duration-300 shadow-md hover:shadow-lg"
                        title="Join Affiliate Program"
                     >
                        <Handshake className="h-4 w-4" />
                     </button>

                     {isAuthenticated && user ? (
                        <div className="relative">
                           <button
                              onClick={handleProfileClick}
                              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all duration-300"
                           >
                              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                           </button>

                           {/* Mobile Profile Dropdown */}
                           {showProfileDropdown && (
                              <>
                                 <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowProfileDropdown(false)}
                                 />
                                 <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-20">
                                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                                       <Link
                                          to="/profile"
                                          onClick={() => setShowProfileDropdown(false)}
                                          className="block hover:opacity-80 transition-opacity"
                                       >
                                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                             {user.name}
                                          </p>
                                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                             {user.email}
                                          </p>
                                       </Link>
                                    </div>
                                    <div className="p-2">
                                       <button
                                          onClick={() => {
                                             setShowProfileDropdown(false);
                                             logout();
                                          }}
                                          className="w-full flex items-center space-x-2 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                                       >
                                          <LogOut className="h-4 w-4" />
                                          <span>Logout</span>
                                       </button>
                                    </div>
                                 </div>
                              </>
                           )}
                        </div>
                     ) : (
                        <Link
                           to="/login"
                           className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 shadow-md hover:shadow-lg"
                        >
                           <User className="h-4 w-4" />
                        </Link>
                     )}
                  </div>
               </div>
            </div>
         </nav>
      </>
   );
};

export default Navbar;
