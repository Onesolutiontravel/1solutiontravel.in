import React, { useState } from 'react';
import { useAdminGetAllHotelBookings, useAdminBulkDeleteHotelBookings } from '@/hooks';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import HotelBookingFilters from '@/components/admin/HotelBookingFilters';
import HotelBookingTable from '@/components/admin/HotelBookingTable';
import HotelBookingEmptyState from '@/components/admin/HotelBookingEmptyState';
import FlightBookingPagination from '@/components/admin/FlightBookingPagination';

const AdminHotelBookings = () => {
   // Filter states
   const [searchTerm, setSearchTerm] = useState('');
   const [destination, setDestination] = useState('');
   const [fromCity, setFromCity] = useState('');
   const [hotelCategory, setHotelCategory] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [roomsMin, setRoomsMin] = useState('');
   const [roomsMax, setRoomsMax] = useState('');
   const [guestsMin, setGuestsMin] = useState('');
   const [guestsMax, setGuestsMax] = useState('');
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);

   // Modal state
   const [selectedBooking, setSelectedBooking] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);

   // Build query params
   const queryParams = {
      ...(searchTerm && { search: searchTerm }),
      ...(destination && { destination }),
      ...(fromCity && { fromCity }),
      ...(hotelCategory && { hotelCategory }),
      ...(startDate && { startDate: format(startDate, 'yyyy-MM-dd') }),
      ...(endDate && { endDate: format(endDate, 'yyyy-MM-dd') }),
      ...(roomsMin && { roomsMin }),
      ...(roomsMax && { roomsMax }),
      ...(guestsMin && { guestsMin }),
      ...(guestsMax && { guestsMax }),
      sortBy,
      sortOrder,
      page,
      limit
   };

   // Fetch data
   const { data, isLoading, isError, error, refetch } = useAdminGetAllHotelBookings(queryParams);
   const bookings = data?.bookings || [];
   const totalBookings = data?.pagination?.total || 0;
   const totalPages = data?.pagination?.pages || 0;
   const currentPage = data?.pagination?.page || 1;

   // Bulk delete hotel bookings mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeleteHotelBookings({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} booking(s)`);
         setSelectedIds([]);
         refetch();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete bookings');
      },
   });

   // Handlers
   const handleViewDetails = (booking) => {
      setSelectedBooking(booking);
   };

   const handleCloseDetails = () => {
      setSelectedBooking(null);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select bookings to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} booking(s)?`)) {
         return;
      }

      bulkDeleteMutate(selectedIds);
   };

   const handleSelectChange = (bookingId) => {
      setSelectedIds((prev) =>
         prev.includes(bookingId)
            ? prev.filter((id) => id !== bookingId)
            : [...prev, bookingId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === bookings.length && bookings.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(bookings.map((booking) => booking._id));
      }
   };

   const isAllSelected = bookings.length > 0 && selectedIds.length === bookings.length;

   const handleResetFilters = () => {
      setSearchTerm('');
      setDestination('');
      setFromCity('');
      setHotelCategory('');
      setStartDate(null);
      setEndDate(null);
      setRoomsMin('');
      setRoomsMax('');
      setGuestsMin('');
      setGuestsMax('');
      setSortBy('createdAt');
      setSortOrder('desc');
      setPage(1);
      setSelectedIds([]);
   };

   const handlePageChange = (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
   };

   const handlePageReset = () => {
      setPage(1);
   };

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
         return selected.length > 0 ? selected.join(', ') : 'Standard';
      }
      return 'Standard';
   };

   const formatAmenities = (amenities) => {
      if (!amenities) return 'None';
      if (typeof amenities === 'string') return amenities;
      if (Array.isArray(amenities)) return amenities.join(', ');
      if (typeof amenities === 'object') {
         const selected = Object.entries(amenities)
            .filter(([key, value]) => value === true)
            .map(([key]) => {
               return key.replace(/([A-Z])/g, ' $1')
                  .replace(/^./, str => str.toUpperCase())
                  .trim();
            });
         return selected.length > 0 ? selected.join(', ') : 'None';
      }
      return 'None';
   };

   // Check if any filters are active
   const hasActiveFilters = searchTerm || destination || fromCity || hotelCategory || startDate || endDate || roomsMin || roomsMax || guestsMin || guestsMax;

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 18 },
      { header: 'Customer Name', key: 'userId', width: 20, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'userEmail', width: 25, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'Destination', key: 'destination', width: 25 },
      { header: 'Check-In Date', key: 'checkInDate', width: 15 },
      { header: 'Check-Out Date', key: 'checkOutDate', width: 15 },
      { header: 'Rooms', key: 'rooms', width: 8 },
      { header: 'Guests', key: 'guests', width: 8 },
      { header: 'Hotel Category', key: 'hotelCategory', width: 20 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Special Requests', key: 'specialRequests', width: 30 },
      { header: 'Created At', key: 'createdAt', width: 18 },
   ];

   return (
      <div className="space-y-3 sm:space-y-4 md:space-y-6 w-full max-w-full">
         {/* Error Message */}
         {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-3 sm:p-4">
               <div className="flex items-center gap-2 sm:gap-3">
                  <svg
                     className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0"
                     fill="currentColor"
                     viewBox="0 0 20 20"
                  >
                     <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                     />
                  </svg>
                  <p className="text-sm text-red-800 dark:text-red-400 flex-1 min-w-0">{error}</p>
                  <button
                     onClick={refetch}
                     className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium flex-shrink-0"
                  >
                     Retry
                  </button>
               </div>
            </div>
         )}

         {/* Header Section */}
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Hotel Bookings</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage all hotel booking requests
               </p>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex-shrink-0">
               <span>Total: <span className="font-semibold text-gray-900 dark:text-white">{totalBookings}</span></span>

               {/* Export Button */}
               <ExportButton
                  data={bookings}
                  columns={exportColumns}
                  filename="hotel-bookings"
                  sheetName="Hotel Bookings"
                  successMessage="Hotel bookings exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <HotelBookingFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            destination={destination}
            setDestination={setDestination}
            fromCity={fromCity}
            setFromCity={setFromCity}
            hotelCategory={hotelCategory}
            setHotelCategory={setHotelCategory}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            roomsMin={roomsMin}
            setRoomsMin={setRoomsMin}
            roomsMax={roomsMax}
            setRoomsMax={setRoomsMax}
            guestsMin={guestsMin}
            setGuestsMin={setGuestsMin}
            guestsMax={guestsMax}
            setGuestsMax={setGuestsMax}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            onResetFilters={handleResetFilters}
            onPageReset={handlePageReset}
         />

         {/* Bulk Action Bar */}
         {selectedIds.length > 0 && (
            <div className="w-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                     {selectedIds.length} booking{selectedIds.length > 1 ? 's' : ''} selected
                  </span>
                  <button
                     onClick={() => setSelectedIds([])}
                     className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                  >
                     Clear selection
                  </button>
               </div>
               <button
                  onClick={handleBulkDelete}
                  disabled={isBulkDeleting}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
               >
                  {isBulkDeleting ? (
                     <>
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Deleting...
                     </>
                  ) : (
                     'Delete Selected'
                  )}
               </button>
            </div>
         )}

         {/* Bookings Table/Cards */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {isLoading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading bookings...</p>
                  </div>
               </div>
            ) : bookings.length === 0 ? (
               <HotelBookingEmptyState hasFilters={hasActiveFilters} />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <HotelBookingTable
                     bookings={bookings}
                     onViewDetails={handleViewDetails}
                     selectedIds={selectedIds}
                     onSelectChange={handleSelectChange}
                     onSelectAll={handleSelectAll}
                     isAllSelected={isAllSelected}
                     onRefetch={refetch}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!isLoading && bookings.length > 0 && (
            <FlightBookingPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalBookings={totalBookings}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Details Dialog */}
         <Dialog open={!!selectedBooking} onOpenChange={(open) => !open && handleCloseDetails()}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <div className="flex items-start justify-between">
                     <DialogTitle>Hotel Booking Details</DialogTitle>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-full"
                        onClick={handleCloseDetails}
                     >
                     </Button>
                  </div>
               </DialogHeader>

               {selectedBooking && (
                  <div className="space-y-4">
                     {/* Booking Reference */}
                     <div>
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Booking Reference</h4>
                        <p className="text-base font-mono font-semibold text-gray-900 dark:text-white">
                           {selectedBooking.bookingReference}
                        </p>
                     </div>

                     {/* Customer Information */}
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t">
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Customer Name</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.userId?.name || selectedBooking.guestName || 'N/A'}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.userId?.email || selectedBooking.guestEmail || 'N/A'}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.userId?.phone || selectedBooking.guestPhone || 'N/A'}</p>
                        </div>
                     </div>

                     {/* Hotel Information */}
                     <div className="space-y-4 pt-4 border-t">
                        <p className="font-semibold text-gray-900 dark:text-white">Hotel Information</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {selectedBooking.fromCity && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">From City</h4>
                                 <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.fromCity}</p>
                              </div>
                           )}
                           <div className={selectedBooking.fromCity ? '' : 'sm:col-span-2'}>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Destination</h4>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedBooking.destination}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Check-In Date</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedBooking.checkInDate)}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Check-Out Date</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedBooking.checkOutDate)}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Rooms</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.roomDetails?.length || selectedBooking.rooms || 1}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Hotel Category</h4>
                              <Badge variant="outline">{formatHotelCategory(selectedBooking.hotelCategory)}</Badge>
                           </div>
                        </div>
                     </div>

                     {/* Guests */}
                     <div className="pt-4 border-t">
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Rooms & Guests</h4>
                        {selectedBooking.roomDetails && selectedBooking.roomDetails.length > 0 ? (
                           <div className="space-y-2">
                              {selectedBooking.roomDetails.map((room, idx) => (
                                 <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Room {idx + 1}</span>
                                    <span className="text-sm text-gray-900 dark:text-white">{room.adults} Adult(s){room.children > 0 ? `, ${room.children} Child(ren)` : ''}</span>
                                 </div>
                              ))}
                           </div>
                        ) : (
                           <div className="grid grid-cols-2 gap-4">
                              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                 <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {selectedBooking.guests?.adults || 0}
                                 </p>
                                 <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Adults</p>
                              </div>
                              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                 <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                    {selectedBooking.guests?.children || 0}
                                 </p>
                                 <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Children</p>
                              </div>
                           </div>
                        )}
                     </div>

                     {/* Amenities */}
                     {selectedBooking.amenities && (
                        <div className="pt-4 border-t">
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Amenities</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatAmenities(selectedBooking.amenities)}</p>
                        </div>
                     )}

                     {/* Booking Metadata */}
                     <div className="pt-4 border-t">
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Booking Date</h4>
                        <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedBooking.createdAt)}</p>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default AdminHotelBookings;
