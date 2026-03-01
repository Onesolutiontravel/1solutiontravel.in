import React from 'react';
import { format } from 'date-fns';
import { Train, Eye, ChevronDown, Loader2 } from 'lucide-react';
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

const TrainBookingTable = ({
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

   const getTripTypeBadgeVariant = (tripType) => {
      return tripType === 'Round Trip' ? 'default' : 'secondary';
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
         bookingType: 'train',
         bookingId,
         status: newStatus
      });
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 20 },
      { header: 'Customer Name', key: 'customerName', width: 25, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'customerEmail', width: 30, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'From Station', key: 'fromStation', width: 20 },
      { header: 'To Station', key: 'toStation', width: 20 },
      { header: 'Departure Date', key: 'departureDate', width: 15 },
      { header: 'Return Date', key: 'returnDate', width: 15, accessor: (row) => row.returnDate || 'N/A' },
      { header: 'Travel Class', key: 'travelClass', width: 15, accessor: (row) => row.travelClass || 'Sleeper' },
      { header: 'Trip Type', key: 'tripType', width: 12 },
      { header: 'Adults', key: 'adults', width: 10, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Total Passengers', key: 'totalPassengers', width: 15, accessor: (row) => (row.passengers?.adults || 0) + (row.passengers?.children || 0) },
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
               filename="train-bookings"
               sheetName="Train Bookings"
               successMessage="Train bookings exported as {format} successfully"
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
                     <TableHead>Route</TableHead>
                     <TableHead className="hidden lg:table-cell">Travel Date</TableHead>
                     <TableHead className="hidden xl:table-cell">Passengers</TableHead>
                     <TableHead>Class</TableHead>
                     <TableHead className="hidden xl:table-cell">Trip Type</TableHead>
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
                        <TableCell>
                           <div className="flex items-center gap-1 text-xs sm:text-sm">
                              <span className="font-medium truncate max-w-[80px]">{booking.fromStation}</span>
                              <span className="text-muted-foreground">→</span>
                              <span className="font-medium truncate max-w-[80px]">{booking.toStation}</span>
                           </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-xs sm:text-sm">
                           {formatDate(booking.departureDate)}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell text-xs sm:text-sm">
                           {(booking.passengers?.adults || 0) + (booking.passengers?.children || 0)}
                        </TableCell>
                        <TableCell>
                           <Badge variant="outline" className="text-xs">
                              {booking.travelClass || 'Sleeper'}
                           </Badge>
                        </TableCell>
                        <TableCell className="hidden xl:table-cell">
                           <Badge variant={getTripTypeBadgeVariant(booking.tripType)} className="text-xs">
                              {booking.tripType}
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
                        <Train className="h-4 w-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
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

                  {/* Route */}
                  <div className="flex items-center justify-between py-2 border-t border-gray-200 dark:border-gray-700">
                     <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="text-sm font-medium truncate">{booking.fromStation}</span>
                        <span className="text-gray-400">→</span>
                        <span className="text-sm font-medium truncate">{booking.toStation}</span>
                     </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Travel Date</p>
                        <p className="text-xs font-medium">{formatDate(booking.departureDate)}</p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Passengers</p>
                        <p className="text-xs font-medium">
                           {(booking.passengers?.adults || 0) + (booking.passengers?.children || 0)}
                        </p>
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Class</p>
                        <Badge variant="outline" className="text-xs">
                           {booking.travelClass || 'Sleeper'}
                        </Badge>
                     </div>
                     <div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Trip Type</p>
                        <Badge variant={getTripTypeBadgeVariant(booking.tripType)} className="text-xs">
                           {booking.tripType}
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

export default TrainBookingTable;
