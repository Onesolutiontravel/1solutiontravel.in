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
import { Eye, Plane, ChevronDown, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { ExportButton } from '@/components/admin';
import { useUpdateBookingStatus } from '@/hooks/mutations/bookingMutation';
import { toast } from 'sonner';

/**
 * FlightBookingTable Component
 * Displays flight bookings using shadcn/ui table
 * Fully responsive and scalable for all devices
 */
const FlightBookingTable = ({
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
   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy');
      } catch {
         return 'Invalid Date';
      }
   };

   // Calculate total passengers
   const getTotalPassengers = (passengers) => {
      if (!passengers) return 0;
      return (passengers.adults || 0) + (passengers.children || 0) + (passengers.seniors || 0);
   };

   // Get trip type badge color
   const getTripTypeBadge = (tripType) => {
      const variants = {
         oneway: 'default',
         roundtrip: 'secondary',
         multicity: 'outline'
      };
      return variants[tripType] || 'default';
   };

   // Get status badge variant
   const getStatusBadge = (status) => {
      const variants = {
         new: 'default',
         contacted: 'default',
         closed: 'secondary'
      };
      return variants[status] || 'default';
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
         bookingType: 'flight',
         bookingId,
         status: newStatus
      });
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 20 },
      { header: 'Customer Name', key: 'customerName', width: 25, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'customerEmail', width: 30, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'From', key: 'from', width: 20 },
      { header: 'To', key: 'to', width: 20 },
      { header: 'Departure Date', key: 'departureDate', width: 15 },
      { header: 'Return Date', key: 'returnDate', width: 15, accessor: (row) => row.returnDate || 'N/A' },
      { header: 'Trip Type', key: 'tripType', width: 12 },
      { header: 'Class', key: 'class', width: 12, accessor: (row) => row.class || 'Economy' },
      { header: 'Adults', key: 'adults', width: 10, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Seniors', key: 'seniors', width: 10, accessor: (row) => row.passengers?.seniors || 0 },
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
               filename="flight-bookings"
               sheetName="Flight Bookings"
               successMessage="Flight bookings exported as {format} successfully"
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
                     <TableHead>Route</TableHead>
                     <TableHead>Departure</TableHead>
                     <TableHead className="hidden lg:table-cell">Passengers</TableHead>
                     <TableHead className="hidden xl:table-cell">Class</TableHead>
                     <TableHead>Type</TableHead>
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
                        <TableCell>
                           <div className="flex items-center gap-1 text-sm">
                              <span className="font-medium">{booking.from}</span>
                              <span className="text-muted-foreground">→</span>
                              <span className="font-medium">{booking.to}</span>
                           </div>
                        </TableCell>
                        <TableCell className="text-sm">
                           {formatDate(booking.departureDate)}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell">
                           <Badge variant="outline" className="font-mono">
                              {getTotalPassengers(booking.passengers)}
                           </Badge>
                        </TableCell>
                        <TableCell className="hidden xl:table-cell">
                           <span className="text-sm">{booking.class || 'Economy'}</span>
                        </TableCell>
                        <TableCell>
                           <Badge variant={getTripTypeBadge(booking.tripType)}>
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
                  {/* Header with reference */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                     <div className="flex items-center gap-2">
                        <Checkbox
                           checked={selectedIds.includes(booking._id)}
                           onCheckedChange={() => onSelectChange?.(booking._id)}
                           aria-label={`Select booking ${booking.bookingReference}`}
                        />
                        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                           <Plane className="h-4 w-4 text-primary" />
                        </div>
                        <div className="min-w-0">
                           <p className="font-mono text-xs font-semibold">{booking.bookingReference}</p>
                           <p className="text-xs text-muted-foreground">Booking Ref</p>
                        </div>
                     </div>
                     <Badge variant={getTripTypeBadge(booking.tripType)} className="text-xs flex-shrink-0">
                        {booking.tripType}
                     </Badge>
                  </div>

                  {/* Customer Info */}
                  <div className="mb-3 pb-3 border-b">
                     <p className="text-sm font-medium truncate">{booking.userId?.name || booking.guestName || 'N/A'}</p>
                     <p className="text-xs text-muted-foreground truncate">{booking.userId?.email || booking.guestEmail || 'N/A'}</p>
                  </div>

                  {/* Flight Details */}
                  <div className="space-y-2 mb-3">
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Route</span>
                        <div className="flex items-center gap-1 font-medium">
                           <span>{booking.from}</span>
                           <span className="text-muted-foreground">→</span>
                           <span>{booking.to}</span>
                        </div>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Departure</span>
                        <span className="font-medium">{formatDate(booking.departureDate)}</span>
                     </div>
                     {booking.returnDate && (
                        <div className="flex items-center justify-between text-sm">
                           <span className="text-muted-foreground">Return</span>
                           <span className="font-medium">{formatDate(booking.returnDate)}</span>
                        </div>
                     )}
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Passengers</span>
                        <Badge variant="outline" className="font-mono text-xs">
                           {getTotalPassengers(booking.passengers)}
                        </Badge>
                     </div>
                     <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Class</span>
                        <span className="font-medium">{booking.class || 'Economy'}</span>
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

export default FlightBookingTable;
