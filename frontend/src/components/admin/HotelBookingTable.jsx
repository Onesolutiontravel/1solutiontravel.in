import React from 'react';
import { format } from 'date-fns';
import { Hotel, Eye, ChevronDown, Loader2 } from 'lucide-react';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
   DropdownMenuSeparator,
   DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { ExportButton } from '@/components/admin';
import { useUpdateBookingStatus } from '@/hooks/mutations/bookingMutation';
import { toast } from 'sonner';

const HotelBookingTable = ({
   bookings,
   onViewDetails,
   selectedIds = [],
   onSelectChange,
   onSelectAll,
   isAllSelected = false,
   onRefetch
}) => {
   // Status update mutation
   const { mutate: updateStatus, isPending } = useUpdateBookingStatus({
      onSuccess: (data) => {
         toast.success('Booking status updated successfully!');
         // Manually trigger refetch to update the list
         if (onRefetch) onRefetch();
      },
      onError: (error) => {
         toast.error(error?.response?.data?.message || 'Failed to update booking status');
      }
   });

   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy');
      } catch {
         return 'Invalid Date';
      }
   };

   const formatHotelCategory = (category) => {
      if (!category) return 'Standard';
      if (typeof category === 'string') return category;
      if (typeof category === 'object') {
         const selected = Object.entries(category)
            .filter(([key, value]) => value === true)
            .map(([key]) => {
               return key.replace(/([A-Z])/g, ' $1')
                  .replace(/^./, str => str.toUpperCase())
                  .trim();
            });
         return selected.length > 0 ? selected[0] : 'Standard';
      }
      return 'Standard';
   };

   // Get status color for badge
   const getStatusColor = (status) => {
      const colors = {
         new: 'bg-blue-100 text-blue-800 hover:bg-blue-100',
         contacted: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
         closed: 'bg-gray-100 text-gray-800 hover:bg-gray-100'
      };
      return colors[status] || '';
   };

   // Handle status change
   const handleStatusChange = (bookingId, newStatus) => {
      updateStatus({
         bookingType: 'hotel',
         bookingId,
         status: newStatus
      });
   };

   // Format room details for display
   const formatRoomGuests = (booking) => {
      if (booking.roomDetails && booking.roomDetails.length > 0) {
         const totalGuests = booking.roomDetails.reduce((sum, r) => sum + (r.adults || 0) + (r.children || 0), 0);
         const roomCount = booking.roomDetails.length;
         const breakdown = booking.roomDetails.map((r, i) => `R${i + 1}: ${r.adults}A${r.children > 0 ? `+${r.children}C` : ''}`).join(', ');
         return { summary: `${roomCount} / ${totalGuests}`, breakdown };
      }
      const rooms = booking.rooms || 1;
      const guests = (booking.guests?.adults || 0) + (booking.guests?.children || 0);
      return { summary: `${rooms} / ${guests}`, breakdown: null };
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 20 },
      { header: 'Customer Name', key: 'customerName', width: 25, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'customerEmail', width: 30, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'Destination', key: 'destination', width: 25 },
      { header: 'From City', key: 'fromCity', width: 20, accessor: (row) => row.fromCity || 'N/A' },
      { header: 'Check-In', key: 'checkInDate', width: 15 },
      { header: 'Check-Out', key: 'checkOutDate', width: 15 },
      { header: 'Rooms', key: 'rooms', width: 10, accessor: (row) => row.roomDetails?.length || row.rooms || 1 },
      {
         header: 'Guests', key: 'guests', width: 10, accessor: (row) => {
            if (row.roomDetails?.length) return row.roomDetails.reduce((s, r) => s + (r.adults || 0) + (r.children || 0), 0);
            return (row.guests?.adults || 0) + (row.guests?.children || 0);
         }
      },
      { header: 'Category', key: 'hotelCategory', width: 15, accessor: (row) => formatHotelCategory(row.hotelCategory) },
      { header: 'Special Requests', key: 'specialRequests', width: 30, accessor: (row) => row.specialRequests || 'None' },
   ];

   return (
      <>
         {/* Header with Download Button */}
         <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">
               {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} found
            </div>
            <ExportButton
               data={bookings}
               columns={exportColumns}
               filename="hotel-bookings"
               sheetName="Hotel Bookings"
               successMessage="Hotel bookings exported as {format} successfully"
            />
         </div>
         {/* Desktop Table */}
         <div className="hidden md:block">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-12">
                        <Checkbox
                           checked={isAllSelected}
                           onCheckedChange={onSelectAll}
                           aria-label="Select all bookings"
                        />
                     </TableHead>
                     <TableHead>Reference</TableHead>
                     <TableHead>Customer</TableHead>
                     <TableHead>Destination</TableHead>
                     <TableHead className="hidden xl:table-cell">From City</TableHead>
                     <TableHead className="hidden lg:table-cell">Check-In</TableHead>
                     <TableHead className="hidden lg:table-cell">Check-Out</TableHead>
                     <TableHead className="hidden xl:table-cell">Rooms/Guests</TableHead>
                     <TableHead>Category</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {bookings.map((booking) => (
                     <TableRow key={booking._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(booking._id)}
                              onCheckedChange={() => onSelectChange?.(booking._id)}
                              aria-label={`Select booking ${booking.bookingReference}`}
                           />
                        </TableCell>
                        <TableCell className="font-mono font-medium text-xs sm:text-sm">
                           {booking.bookingReference}
                        </TableCell>
                        <TableCell>
                           <div className="flex flex-col">
                              <span className="font-medium text-xs sm:text-sm truncate max-w-[150px]">
                                 {booking.userId?.name || booking.guestName || 'N/A'}
                              </span>
                              <span className="text-xs text-muted-foreground truncate max-w-[150px]">
                                 {booking.userId?.email || booking.guestEmail || 'N/A'}
                              </span>
                           </div>
                        </TableCell>
                        <TableCell className="text-xs sm:text-sm truncate max-w-[120px]">
                           {booking.destination}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell text-xs sm:text-sm truncate max-w-[120px]">
                           {booking.fromCity || '—'}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-xs sm:text-sm">
                           {formatDate(booking.checkInDate)}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-xs sm:text-sm">
                           {formatDate(booking.checkOutDate)}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell text-xs sm:text-sm">
                           <span title={formatRoomGuests(booking).breakdown || ''}>
                              {formatRoomGuests(booking).summary}
                           </span>
                        </TableCell>
                        <TableCell>
                           <Badge variant="outline" className="text-xs">
                              {formatHotelCategory(booking.hotelCategory)}
                           </Badge>
                        </TableCell>
                        <TableCell>
                           <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                 <Button
                                    variant="ghost"
                                    size="sm"
                                    className={`h-7 gap-1 text-xs font-medium ${getStatusColor(booking.status)}`}
                                    disabled={isPending}
                                 >
                                    {isPending ? (
                                       <Loader2 className="h-3 w-3 animate-spin" />
                                    ) : (
                                       <>
                                          {booking.status}
                                          <ChevronDown className="h-3 w-3" />
                                       </>
                                    )}
                                 </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-40">
                                 <DropdownMenuLabel className="text-xs">Change Status</DropdownMenuLabel>
                                 <DropdownMenuSeparator />
                                 <DropdownMenuItem
                                    onClick={() => handleStatusChange(booking._id, 'new')}
                                    disabled={booking.status === 'new'}
                                 >
                                    <div className="flex items-center gap-2">
                                       <div className="h-2 w-2 rounded-full bg-blue-500" />
                                       <span>New</span>
                                    </div>
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={() => handleStatusChange(booking._id, 'contacted')}
                                    disabled={booking.status === 'contacted'}
                                 >
                                    <div className="flex items-center gap-2">
                                       <div className="h-2 w-2 rounded-full bg-yellow-500" />
                                       <span>Contacted</span>
                                    </div>
                                 </DropdownMenuItem>
                                 <DropdownMenuItem
                                    onClick={() => handleStatusChange(booking._id, 'closed')}
                                    disabled={booking.status === 'closed'}
                                 >
                                    <div className="flex items-center gap-2">
                                       <div className="h-2 w-2 rounded-full bg-gray-500" />
                                       <span>Closed</span>
                                    </div>
                                 </DropdownMenuItem>
                              </DropdownMenuContent>
                           </DropdownMenu>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onViewDetails(booking)}
                              className="h-8 w-8 p-0"
                           >
                              <Eye className="h-4 w-4" />
                           </Button>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Cards */}
         <div className="md:hidden space-y-3">
            {bookings.map((booking) => (
               <div
                  key={booking._id}
                  className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 space-y-3 border border-gray-200 dark:border-gray-700"
               >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Checkbox
                           checked={selectedIds.includes(booking._id)}
                           onCheckedChange={() => onSelectChange?.(booking._id)}
                           aria-label={`Select booking ${booking.bookingReference}`}
                        />
                        <Hotel className="h-4 w-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                        <span className="font-mono font-semibold text-xs truncate">
                           {booking.bookingReference}
                        </span>
                     </div>
                     <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onViewDetails(booking)}
                        className="h-8 w-8 p-0 flex-shrink-0"
                     >
                        <Eye className="h-4 w-4" />
                     </Button>
                  </div>

                  {/* Customer Info */}
                  <div className="space-y-1">
                     <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {booking.userId?.name || booking.guestName || 'N/A'}
                     </p>
                     <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                        {booking.userId?.email || booking.guestEmail || 'N/A'}
                     </p>
                  </div>

                  {/* Destination */}
                  <div className="py-2 border-t border-gray-200 dark:border-gray-700">
                     <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Destination</p>
                     <p className="text-sm font-medium truncate">{booking.destination}</p>
                     {booking.fromCity && (
                        <p className="text-xs text-gray-500 mt-0.5">From: {booking.fromCity}</p>
                     )}
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Check-In</p>
                        <p className="text-xs font-medium">{formatDate(booking.checkInDate)}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Check-Out</p>
                        <p className="text-xs font-medium">{formatDate(booking.checkOutDate)}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Rooms/Guests</p>
                        <p className="text-xs font-medium">
                           {formatRoomGuests(booking).summary}
                        </p>
                        {formatRoomGuests(booking).breakdown && (
                           <p className="text-[10px] text-gray-500">{formatRoomGuests(booking).breakdown}</p>
                        )}
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Category</p>
                        <Badge variant="outline" className="text-xs">
                           {formatHotelCategory(booking.hotelCategory)}
                        </Badge>
                     </div>
                  </div>

                  {/* Status Dropdown */}
                  <div>
                     <label className="text-xs text-muted-foreground mb-1.5 block">Status</label>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                           <Button
                              variant="outline"
                              size="sm"
                              className={`w-full justify-between ${getStatusColor(booking.status)}`}
                              disabled={isPending}
                           >
                              {isPending ? (
                                 <Loader2 className="h-3 w-3 animate-spin" />
                              ) : (
                                 <>
                                    <span className="capitalize">{booking.status}</span>
                                    <ChevronDown className="h-3 w-3" />
                                 </>
                              )}
                           </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="center" className="w-[calc(100vw-2rem)] max-w-xs">
                           <DropdownMenuLabel className="text-xs">Change Status</DropdownMenuLabel>
                           <DropdownMenuSeparator />
                           <DropdownMenuItem
                              onClick={() => handleStatusChange(booking._id, 'new')}
                              disabled={booking.status === 'new'}
                           >
                              <div className="flex items-center gap-2">
                                 <div className="h-2 w-2 rounded-full bg-blue-500" />
                                 <span>New</span>
                              </div>
                           </DropdownMenuItem>
                           <DropdownMenuItem
                              onClick={() => handleStatusChange(booking._id, 'contacted')}
                              disabled={booking.status === 'contacted'}
                           >
                              <div className="flex items-center gap-2">
                                 <div className="h-2 w-2 rounded-full bg-yellow-500" />
                                 <span>Contacted</span>
                              </div>
                           </DropdownMenuItem>
                           <DropdownMenuItem
                              onClick={() => handleStatusChange(booking._id, 'closed')}
                              disabled={booking.status === 'closed'}
                           >
                              <div className="flex items-center gap-2">
                                 <div className="h-2 w-2 rounded-full bg-gray-500" />
                                 <span>Closed</span>
                              </div>
                           </DropdownMenuItem>
                        </DropdownMenuContent>
                     </DropdownMenu>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default HotelBookingTable;
