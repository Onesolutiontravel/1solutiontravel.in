import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context';
import { useUserBookings } from '@/hooks';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Mail, Phone, User, Package, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import ServiceCarousel from '@/components/ServiceCarousel';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

/**
 * Profile Page Component
 * Displays user profile information and booking/enquiry requests
 */
const Profile = () => {
   const { user } = useAuth();

   // Fetch user bookings using React Query
   const {
      data: bookingsData,
      isLoading,
      isError,
      error,
   } = useUserBookings({ limit: 50 });

   // Show error toast if fetch fails
   useEffect(() => {
      if (isError) {
         toast.error(error?.response?.data?.message || 'Failed to fetch bookings');
      }
   }, [isError, error]);

   // Extract data from query result
   const allBookings = bookingsData?.bookings || [];
   const bookingSummary = bookingsData?.summary || null;
   const pagination = bookingsData?.pagination || null;

   // Separate package requests from other bookings
   const packageRequests = allBookings.filter(b => b.bookingType === 'package');
   const bookings = allBookings.filter(b => b.bookingType !== 'package');

   // Get user initials for avatar
   const getUserInitials = () => {
      if (user?.name) {
         return user.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
      }
      return user?.email?.[0]?.toUpperCase() || 'U';
   };

   // Format date
   const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      return new Date(dateString).toLocaleDateString('en-US', {
         year: 'numeric',
         month: 'short',
         day: 'numeric'
      });
   };

   // Get booking type badge color
   const getBookingTypeBadge = (type) => {
      const colors = {
         flight: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         car: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         bus: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
         train: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
         hotel: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-400',
         package: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
      };
      return colors[type] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
   };

   // Get status badge variant
   const getStatusBadgeVariant = (status) => {
      const variants = {
         pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
         contacted: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
         completed: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
         new: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400',
      };
      return variants[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400';
   };

   // Get booking details based on type
   const getBookingDetails = (booking) => {
      switch (booking.bookingType) {
         case 'flight':
            return `${booking.from || 'N/A'} → ${booking.to || 'N/A'}`;
         case 'car':
            return `${booking.pickupLocation || 'N/A'} → ${booking.dropoffLocation || 'N/A'}`;
         case 'bus':
            return `${booking.from || 'N/A'} → ${booking.to || 'N/A'}`;
         case 'train':
            return `${booking.fromStation || 'N/A'} → ${booking.toStation || 'N/A'}`;
         case 'hotel':
            return `${booking.fromCity || booking.from || 'N/A'} → ${booking.destination || 'N/A'}`;
         case 'package':
            return booking.packageId?.title || booking.packageTitle || 'N/A';
         default:
            return 'N/A';
      }
   };

   // Get passenger count based on booking type
   const getPassengerCount = (booking) => {
      // Hotels use roomDetails array instead of passengers object
      if (booking.bookingType === 'hotel' && booking.roomDetails?.length > 0) {
         const rooms = booking.roomDetails.length;
         const totalAdults = booking.roomDetails.reduce((sum, r) => sum + (r.adults || 0), 0);
         const totalChildren = booking.roomDetails.reduce((sum, r) => sum + (r.children || 0), 0);
         const parts = [`${rooms} Room${rooms > 1 ? 's' : ''}`];
         if (totalAdults > 0) parts.push(`${totalAdults} Adult${totalAdults > 1 ? 's' : ''}`);
         if (totalChildren > 0) parts.push(`${totalChildren} Child${totalChildren > 1 ? 'ren' : ''}`);
         return parts.join(', ');
      }

      if (!booking.passengers) return 'N/A';

      const { adults = 0, children = 0, seniors = 0 } = booking.passengers;
      const total = adults + children + seniors;

      if (total === 0) return 'N/A';

      const parts = [];
      if (adults > 0) parts.push(`${adults} Adult${adults > 1 ? 's' : ''}`);
      if (children > 0) parts.push(`${children} Child${children > 1 ? 'ren' : ''}`);
      if (seniors > 0) parts.push(`${seniors} Senior${seniors > 1 ? 's' : ''}`);

      return parts.join(', ');
   };

   return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white dark:from-black dark:to-neutral-950">
         <SEOHead title={PAGE_SEO['/profile'].title} description={PAGE_SEO['/profile'].description} noindex={true} />
         {/* Hero Section with Background and User Info */}
         <section className="relative min-h-[45vh] flex items-center justify-center overflow-hidden pt-16 pb-24">
            {/* Background Image */}
            <div
               className="absolute inset-0 bg-cover bg-center bg-no-repeat"
               style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070')"
               }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 w-full">
               <div className="max-w-4xl mx-auto">
                  <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-white/20 shadow-2xl">
                     <AvatarFallback className="bg-gradient-to-br from-primary to-primary/60 text-white font-bold text-3xl">
                        {getUserInitials()}
                     </AvatarFallback>
                  </Avatar>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">
                     {user?.name || 'User'}
                  </h1>

                  {/* Compact User Info Card */}
                  <div className="mt-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 md:p-6 shadow-2xl">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                        {/* Email */}
                        <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all">
                           <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Mail className="w-5 h-5 text-white" />
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-xs text-white/60 font-medium mb-0.5">Email</p>
                              <p className="text-sm text-white font-medium truncate">{user?.email || 'N/A'}</p>
                           </div>
                        </div>

                        {/* Phone */}
                        <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all">
                           <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <Phone className="w-5 h-5 text-white" />
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-xs text-white/60 font-medium mb-0.5">Phone</p>
                              <p className="text-sm text-white font-medium">{user?.phone || 'Not provided'}</p>
                           </div>
                        </div>

                        {/* User ID */}
                        <div className="flex items-center gap-3 bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all">
                           <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                              <User className="w-5 h-5 text-white" />
                           </div>
                           <div className="flex-1 min-w-0">
                              <p className="text-xs text-white/60 font-medium mb-0.5">User ID</p>
                              <p className="text-xs text-white font-medium font-mono truncate">
                                 {user?._id ? `${user._id.slice(0, 8)}...${user._id.slice(-4)}` : 'N/A'}
                              </p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </section>

         {/* Main Content */}
         <section className="py-8 md:py-12">
            <div className="container mx-auto px-4">
               <div className="max-w-6xl mx-auto">

                  {/* Package Requests Section */}
                  <Card className="p-6 mb-6 border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-black shadow-xl hover:shadow-2xl transition-all duration-300">
                     <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                           <div>
                              <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                 Package Requests
                              </h3>
                              {bookingSummary && (
                                 <p className="text-sm text-muted-foreground">
                                    Total: {bookingSummary.package || 0} package requests
                                 </p>
                              )}
                           </div>
                        </div>
                     </div>

                     {isLoading ? (
                        <div className="text-center py-12">
                           <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
                           <p className="text-muted-foreground">Loading package requests...</p>
                        </div>
                     ) : packageRequests.length === 0 ? (
                        <div className="text-center py-12 rounded-lg bg-neutral-50 dark:bg-black border border-dashed border-neutral-300 dark:border-neutral-700">
                           <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                           <p className="text-muted-foreground font-medium">No package requests yet</p>
                           <p className="text-sm text-muted-foreground mt-1">Your package requests will appear here</p>
                        </div>
                     ) : (
                        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                           <Table>
                              <TableHeader>
                                 <TableRow className="bg-neutral-50 dark:bg-black">
                                    <TableHead className="font-semibold">Reference</TableHead>
                                    <TableHead className="font-semibold">Package</TableHead>
                                    <TableHead className="font-semibold">Passengers</TableHead>
                                    <TableHead className="font-semibold">Travel Date</TableHead>
                                    <TableHead className="font-semibold">Status</TableHead>
                                    <TableHead className="font-semibold">Price</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {packageRequests.map((pkg) => (
                                    <TableRow key={pkg._id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                                       <TableCell className="font-mono text-xs">
                                          {pkg.bookingReference || 'N/A'}
                                       </TableCell>
                                       <TableCell className="max-w-xs">
                                          <div className="flex flex-col">
                                             <span className="font-medium truncate">
                                                {pkg.packageId?.title || pkg.packageTitle || 'N/A'}
                                             </span>
                                             {pkg.packageId?.category && (
                                                <Badge className="mt-1 w-fit bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400 text-xs">
                                                   {pkg.packageId.category}
                                                </Badge>
                                             )}
                                          </div>
                                       </TableCell>
                                       <TableCell className="text-sm text-muted-foreground">
                                          {getPassengerCount(pkg)}
                                       </TableCell>
                                       <TableCell className="text-sm">
                                          {formatDate(pkg.travelDate)}
                                       </TableCell>
                                       <TableCell>
                                          <Badge className={`${getStatusBadgeVariant(pkg.status)} capitalize`}>
                                             {pkg.status || 'Pending'}
                                          </Badge>
                                       </TableCell>
                                       <TableCell className="text-sm font-medium">
                                          {pkg.totalEstimatedPrice
                                             ? `₹${pkg.totalEstimatedPrice.toLocaleString()}`
                                             : 'TBD'
                                          }
                                       </TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </div>
                     )}
                  </Card>

                  {/* Booking Requests Section */}
                  <Card className="p-6 border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-white to-neutral-50 dark:from-neutral-900 dark:to-black shadow-xl hover:shadow-2xl transition-all duration-300">
                     <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                           <div>
                              <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                                 Booking Requests
                              </h3>
                              {bookingSummary && (
                                 <p className="text-sm text-muted-foreground">
                                    Total: {bookingSummary.total - (bookingSummary.package || 0)} bookings
                                 </p>
                              )}
                           </div>
                        </div>
                     </div>

                     {isLoading ? (
                        <div className="text-center py-12">
                           <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-3" />
                           <p className="text-muted-foreground">Loading bookings...</p>
                        </div>
                     ) : bookings.length === 0 ? (
                        <div className="text-center py-12 rounded-lg bg-neutral-50 dark:bg-black border border-dashed border-neutral-300 dark:border-neutral-700">
                           <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                           <p className="text-muted-foreground font-medium">No booking requests yet</p>
                           <p className="text-sm text-muted-foreground mt-1">Your booking history will appear here</p>
                        </div>
                     ) : (
                        <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
                           <Table>
                              <TableHeader>
                                 <TableRow className="bg-neutral-50 dark:bg-black">
                                    <TableHead className="font-semibold">Reference</TableHead>
                                    <TableHead className="font-semibold">Type</TableHead>
                                    <TableHead className="font-semibold">Route/Destination</TableHead>
                                    <TableHead className="font-semibold">Passengers</TableHead>
                                    <TableHead className="font-semibold">Date</TableHead>
                                    <TableHead className="font-semibold">Status</TableHead>
                                 </TableRow>
                              </TableHeader>
                              <TableBody>
                                 {bookings.map((booking) => (
                                    <TableRow key={booking._id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                                       <TableCell className="font-mono text-xs">
                                          {booking.bookingReference || 'N/A'}
                                       </TableCell>
                                       <TableCell>
                                          <Badge className={`${getBookingTypeBadge(booking.bookingType)} capitalize`}>
                                             {booking.bookingType}
                                          </Badge>
                                       </TableCell>
                                       <TableCell className="max-w-xs truncate">
                                          {getBookingDetails(booking)}
                                       </TableCell>
                                       <TableCell className="text-sm text-muted-foreground">
                                          {getPassengerCount(booking)}
                                       </TableCell>
                                       <TableCell className="text-sm">
                                          {formatDate(booking.departureDate || booking.checkInDate || booking.pickupDateTime || booking.createdAt)}
                                       </TableCell>
                                       <TableCell>
                                          <Badge className={`${getStatusBadgeVariant(booking.status)} capitalize`}>
                                             {booking.status || 'Pending'}
                                          </Badge>
                                       </TableCell>
                                    </TableRow>
                                 ))}
                              </TableBody>
                           </Table>
                        </div>
                     )}
                  </Card>
               </div>
               <div
                  className='py-10 '
               >
                  <ServiceCarousel />
               </div>
            </div>
         </section>
      </div>
   );
};

export default Profile;
