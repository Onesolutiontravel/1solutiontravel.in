import React from 'react';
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
import { Eye, Car, ChevronDown, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { ExportButton } from '@/components/admin';
import { useUpdateBookingStatus } from '@/hooks/mutations/bookingMutation';
import { toast } from 'sonner';

/**
 * CarBookingTable Component
 * Displays car bookings using shadcn/ui table
 * Fully responsive and scalable for all devices
 */
const CarBookingTable = ({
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

   // Format date helper
   const formatDateTime = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
   };

   // Calculate total passengers
   const getTotalPassengers = (passengers) => {
      if (!passengers) return 0;
      return (passengers.adults || 0) + (passengers.children || 0);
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
         bookingType: 'car',
         bookingId,
         status: newStatus
      });
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 20 },
      { header: 'Customer Name', key: 'customerName', width: 25, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'customerEmail', width: 30, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'Pickup Location', key: 'pickupLocation', width: 25 },
      { header: 'Dropoff Location', key: 'dropoffLocation', width: 25 },
      { header: 'Pickup Time', key: 'pickupDateTime', width: 18 },
      { header: 'Car Type', key: 'carType', width: 15, accessor: (row) => row.carType || 'N/A' },
      { header: 'Adults', key: 'adults', width: 10, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Total Passengers', key: 'totalPassengers', width: 15, accessor: (row) => getTotalPassengers(row.passengers) },
      { header: 'Special Requests', key: 'specialRequests', width: 30, accessor: (row) => row.specialRequests || 'None' },
   ];

   return (
      <div className="w-full">
         {/* Header with Download Button */}
         <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">
               {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} found
            </div>
            <ExportButton
               data={bookings}
               columns={exportColumns}
               filename="car-bookings"
               sheetName="Car Bookings"
               successMessage="Car bookings exported as {format} successfully"
            />
         </div>
         {/* Desktop Table View - Hidden on mobile */}
         <div className="hidden md:block rounded-md border">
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
                     <TableHead className="w-[130px]">Reference</TableHead>
                     <TableHead className="w-[200px]">Customer</TableHead>
                     <TableHead>Pickup Location</TableHead>
                     <TableHead className="hidden lg:table-cell">Dropoff Location</TableHead>
                     <TableHead>Pickup Time</TableHead>
                     <TableHead className="hidden xl:table-cell">Passengers</TableHead>
                     <TableHead>Car Type</TableHead>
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
                        <TableCell className="font-mono text-xs">
                           {booking.bookingReference}
                        </TableCell>
                        <TableCell>
                           <div className="min-w-0">
                              <div className="font-medium truncate">{booking.userId?.name || booking.guestName || 'N/A'}</div>
                              <div className="text-xs text-muted-foreground truncate">{booking.userId?.email || booking.guestEmail || 'N/A'}</div>
                           </div>
                        </TableCell>
                        <TableCell className="text-sm">
                           {booking.pickupLocation}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-sm">
                           {booking.dropoffLocation}
                        </TableCell>
                        <TableCell className="text-sm whitespace-nowrap">
                           {formatDateTime(booking.pickupDateTime)}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell">
                           <Badge variant="outline" className="font-mono">
                              {getTotalPassengers(booking.passengers)}
                           </Badge>
                        </TableCell>
                        <TableCell>
                           <Badge variant="secondary">
                              {booking.carType || 'Standard'}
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
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => onViewDetails(booking)}
                              title="View details"
                           >
                              <Eye className="h-4 w-4" />
                           </Button>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Card View - Hidden on desktop */}
         <div className="md:hidden space-y-3">
            {bookings.map((booking) => (
               <div
                  key={booking._id}
                  className="rounded-lg border bg-card p-3 shadow-sm hover:shadow-md transition-shadow"
               >
                  {/* Header with checkbox and reference */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                     <div className="flex items-center gap-2">
                        <Checkbox
                           checked={selectedIds.includes(booking._id)}
                           onCheckedChange={() => onSelectChange?.(booking._id)}
                           aria-label={`Select booking ${booking.bookingReference}`}
                        />
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                           <Car className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                           <p className="font-mono text-xs font-semibold">{booking.bookingReference}</p>
                           <p className="text-xs text-muted-foreground">Booking Ref</p>
                        </div>
                     </div>
                     <Badge variant="secondary" className="text-xs flex-shrink-0">
                        {booking.carType || 'Standard'}
                     </Badge>
                  </div>

                  {/* Customer Info */}
                  <div className="mb-3 pb-3 border-b">
                     <p className="text-sm font-medium truncate">{booking.userId?.name || booking.guestName || 'N/A'}</p>
                     <p className="text-xs text-muted-foreground truncate">{booking.userId?.email || booking.guestEmail || 'N/A'}</p>
                  </div>

                  {/* Booking Details */}
                  <div className="space-y-2 mb-3">
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Pickup Location</span>
                        <span className="font-medium text-right truncate ml-2">{booking.pickupLocation}</span>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Dropoff Location</span>
                        <span className="font-medium text-right truncate ml-2">{booking.dropoffLocation}</span>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Pickup Time</span>
                        <span className="font-medium text-right text-xs">{formatDateTime(booking.pickupDateTime)}</span>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Return Time</span>
                        <span className="font-medium text-right text-xs">{formatDateTime(booking.returnDateTime)}</span>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Passengers</span>
                        <Badge variant="outline" className="font-mono text-xs">
                           {getTotalPassengers(booking.passengers)}
                        </Badge>
                     </div>
                  </div>

                  {/* Status Dropdown */}
                  <div className="mb-3">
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

                  {/* Action Button */}
                  <Button
                     variant="outline"
                     size="sm"
                     className="w-full"
                     onClick={() => onViewDetails(booking)}
                  >
                     <Eye className="h-4 w-4 mr-1.5" />
                     View Details
                  </Button>
               </div>
            ))}
         </div>
      </div>
   );
};

export default CarBookingTable;
