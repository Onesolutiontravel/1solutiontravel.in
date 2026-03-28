import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { ThemeToggle } from '@/components';
import { Toaster } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useTheme } from '@/components/ui/theme-provider';
import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import {
   LayoutDashboard,
   Package,
   Image,
   Plane,
   Car,
   Bus,
   Train,
   Hotel,
   Phone,
   Telescope,
   Bike,
   Handshake,
   LogOut,
   Menu,
   X,
   ClipboardList,
   CreditCard,
   Users,
   Mail,
   BarChart,
   MessageSquare,
   FileText,
   Settings,
   KeyRound,
   Map
} from 'lucide-react';

const AdminLayout = () => {
   const { admin, logout } = useAdminAuth();
   const { theme } = useTheme();
   const navigate = useNavigate();
   const location = useLocation();
   const [mobileOpen, setMobileOpen] = useState(false);
   const [isDarkMode, setIsDarkMode] = useState(false);

   // Update dark mode state when theme changes
   useEffect(() => {
      const updateDarkMode = () => {
         const isDark = theme === 'dark' ||
            (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) ||
            document.documentElement.classList.contains('dark');
         setIsDarkMode(isDark);
      };

      updateDarkMode();

      // Listen for system theme changes if using system theme
      if (theme === 'system') {
         const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
         const handleChange = () => updateDarkMode();
         mediaQuery.addEventListener('change', handleChange);
         return () => mediaQuery.removeEventListener('change', handleChange);
      }
   }, [theme]);

   const handleLogout = async () => {
      try {
         await logout();
         navigate('/admin/login');
      } catch (error) {
         console.error('Logout error:', error);
         navigate('/admin/login');
      }
   };

   // Navigation items with lucide icons
   const navItems = [
      {
         name: 'Dashboard',
         path: '/admin',
         icon: LayoutDashboard,
      },
      {
         name: 'Users',
         path: '/admin/users',
         icon: Users,
      },
      {
         name: 'Packages',
         path: '/admin/packages',
         icon: Package,
      },
      {
         name: 'Gallery',
         path: '/admin/gallery',
         icon: Image,
      },
      {
         name: 'Flight Bookings',
         path: '/admin/bookings/flight',
         icon: Plane,
      },
      {
         name: 'Car Bookings',
         path: '/admin/bookings/car',
         icon: Car,
      },
      {
         name: 'Bus Bookings',
         path: '/admin/bookings/bus',
         icon: Bus,
      },
      {
         name: 'Train Bookings',
         path: '/admin/bookings/train',
         icon: Train,
      },
      {
         name: 'Hotel Bookings',
         path: '/admin/bookings/hotel',
         icon: Hotel,
      },
      {
         name: 'Package Requests',
         path: '/admin/package-requests',
         icon: ClipboardList,
      },
      {
         name: 'Affiliation Requests',
         path: '/admin/affiliation-requests',
         icon: Handshake,
      },
      {
         name: 'Phones Requests',
         path: '/admin/phones-requests',
         icon: Phone,
      },
      {
         name: 'Enquiries',
         path: '/admin/enquiries',
         icon: Telescope,
      },
      {
         name: 'Trip Requests',
         path: '/admin/trip-requests',
         icon: Bike,
      },
      {
         name: 'Payment Management',
         path: '/admin/payment',
         icon: CreditCard,
      },
      {
         name: 'Change Password',
         path: '/admin/change-password',
         icon: KeyRound,
      },
      {
         name: 'Sitemap',
         path: '/admin/sitemap',
         icon: Map,
      },
      {
         name: 'CRM System',
         path: '',
         icon: Users,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      },
      {
         name: 'Email Marketing',
         path: '',
         icon: Mail,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      },
      {
         name: 'Analytics & Reports',
         path: '',
         icon: BarChart,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      },
      {
         name: 'SMS Notifications',
         path: '',
         icon: MessageSquare,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      },
      {
         name: 'Invoice Generator',
         path: '',
         icon: FileText,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      },
      {
         name: 'Advanced Settings',
         path: '',
         icon: Settings,
         isDisabled: true,
         tooltip: 'Premium Feature - Coming Soon'
      }
   ];

   const isActive = (path) => {
      if (path === '/admin') {
         return location.pathname === '/admin';
      }
      return location.pathname.startsWith(path);
   };

   // Sidebar Content Component (reusable for desktop and mobile)
   const SidebarContent = () => (
      <div className="flex h-full flex-col">
         {/* Logo - Responsive padding */}
         <div className="flex h-14 sm:h-16 items-center border-b px-4 sm:px-6">
            <div className="flex items-center gap-2 sm:gap-3">
               <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg bg-white  flex-shrink-0">
                  <img
                     src={isDarkMode ? "/logo.png" : "/logo.png"}
                     alt="Logo"
                     className="h-full w-auto object-contain max-h-12"
                  />
               </div>
               <div className="flex flex-col min-w-0">
                  <span className="text-base sm:text-lg font-bold truncate">Admin Panel</span>
                  <span className="text-[10px] sm:text-xs text-muted-foreground truncate">Travel Management</span>
               </div>
            </div>
         </div>

         {/* Navigation - Responsive scrolling */}
         <ScrollArea className="flex-1 px-2 sm:px-3 py-3 sm:py-4">
            <TooltipProvider>
               <nav className="space-y-0.5 sm:space-y-1">
                  {navItems.map((item) => {
                     const Icon = item.icon;
                     const active = isActive(item.path);

                     // Render disabled items with tooltip
                     if (item.isDisabled) {
                        return (
                           <Tooltip key={item.name} delayDuration={200}>
                              <TooltipTrigger asChild>
                                 <div
                                    className={cn(
                                       'flex items-center gap-2 sm:gap-3 rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all',
                                       'text-muted-foreground/40 cursor-not-allowed opacity-50 hover:opacity-70'
                                    )}
                                 >
                                    <Icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                                    <span className="truncate">{item.name}</span>
                                    <Badge
                                       variant="secondary"
                                       className="ml-auto text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0 h-4 sm:h-5"
                                    >
                                       PRO
                                    </Badge>
                                 </div>
                              </TooltipTrigger>
                              <TooltipContent side="right" className="font-medium">
                                 <p>{item.tooltip}</p>
                              </TooltipContent>
                           </Tooltip>
                        );
                     }

                     // Render active items normally
                     return (
                        <Link
                           key={item.path}
                           to={item.path}
                           onClick={() => setMobileOpen(false)}
                           className={cn(
                              'flex items-center gap-2 sm:gap-3 rounded-lg px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all',
                              active
                                 ? 'bg-primary text-primary-foreground shadow-sm'
                                 : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                           )}
                        >
                           <Icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                           <span className="truncate">{item.name}</span>
                        </Link>
                     );
                  })}
               </nav>
            </TooltipProvider>
         </ScrollArea>

         <Separator />

         {/* Admin Info - Responsive */}
         <div className="p-3 sm:p-4">
            <div className="flex items-center gap-2 sm:gap-3 rounded-lg bg-muted/50 p-2.5 sm:p-3">
               <Avatar className="h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0">
                  <AvatarFallback className="bg-gradient-to-r from-primary to-purple-600 text-white font-semibold text-xs sm:text-sm">
                     {admin?.email?.charAt(0).toUpperCase() || 'A'}
                  </AvatarFallback>
               </Avatar>
               <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm font-medium truncate">
                     {admin?.email || 'Admin'}
                  </p>
                  <Badge variant="outline" className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs">
                     Administrator
                  </Badge>
               </div>
            </div>
            <Button
               onClick={handleLogout}
               variant="destructive"
               size="sm"
               className="mt-2 sm:mt-3 w-full text-xs sm:text-sm"
            >
               <LogOut className="mr-1.5 sm:mr-2 h-3 w-3 sm:h-4 sm:w-4" />
               Logout
            </Button>
         </div>
      </div>
   );

   return (
      <div className="flex h-screen overflow-hidden bg-background">
         <Helmet>
            <meta name="robots" content="noindex, nofollow" />
            <title>Admin Panel | 1solutiontravel</title>
         </Helmet>
         {/* Promotional Branding - Bottom Right Corner */}
         <a
            href="https://pro.devsindia.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 z-50 cursor-pointer select-none group"
         >
            <div className="flex items-center gap-2 opacity-30 group-hover:opacity-60 transition-opacity duration-300">
               <img
                  src="https://www.devsindia.in/logo.svg"
                  alt="Devs India"
                  className="h-8 w-8 sm:h-10 sm:w-10 object-contain"
               />
            </div>
         </a>

         {/* Desktop Sidebar - Fixed, hidden on mobile and tablet */}
         <aside className="hidden lg:flex lg:w-64 xl:w-72 lg:flex-col border-r flex-shrink-0">
            <SidebarContent />
         </aside>

         {/* Mobile & Tablet Sidebar Sheet */}
         <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetContent side="left" className="w-64 sm:w-72 p-0">
               <SidebarContent />
            </SheetContent>
         </Sheet>

         {/* Main Content Area */}
         <div className="flex flex-1 flex-col overflow-hidden min-w-0">
            {/* Header - Fixed, responsive padding */}
            <header className="flex h-14 sm:h-16 items-center gap-2 sm:gap-4 border-b bg-background px-3 sm:px-4 lg:px-6 xl:px-8 flex-shrink-0">
               {/* Mobile Menu Button - Show on mobile and tablet */}
               <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden flex-shrink-0"
                  onClick={() => setMobileOpen(!mobileOpen)}
                  aria-label="Toggle menu"
               >
                  {mobileOpen ? (
                     <X className="h-5 w-5" />
                  ) : (
                     <Menu className="h-5 w-5" />
                  )}
               </Button>

               {/* Page Title - Responsive text size */}
               <div className="flex-1 min-w-0">
                  <h1 className="text-lg sm:text-xl font-semibold truncate">
                     {navItems.find(item => isActive(item.path))?.name || 'Dashboard'}
                  </h1>
               </div>

               {/* Header Actions */}
               <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                  <ThemeToggle />
               </div>
            </header>

            {/* Page Content - Scrollable with responsive padding */}
            <ScrollArea className="flex-1">
               <main className="p-3 sm:p-4 md:p-6 lg:p-8 max-w-full">
                  <Outlet />
               </main>
            </ScrollArea>
         </div>

         {/* Toast notifications - responsive positioning */}
         <Toaster
            position="top-right"
            richColors
            className="sm:top-4 sm:right-4 top-2 right-2"
         />
      </div>
   );
};

export default AdminLayout;