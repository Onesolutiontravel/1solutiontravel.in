import React, { useState } from 'react';
import { useAdminGetAllFlightBookings, useAdminBulkDeleteFlightBookings } from '@/hooks';
import { toast } from 'sonner';
import { format } from 'date-fns';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import FlightBookingFilters from '@/components/admin/FlightBookingFilters';
import FlightBookingTable from '@/components/admin/FlightBookingTable';
import FlightBookingPagination from '@/components/admin/FlightBookingPagination';
import FlightBookingEmptyState from '@/components/admin/FlightBookingEmptyState';

/**
 * AdminFlightBookings Component
 * Main page for managing flight bookings in admin panel
 */
const AdminFlightBookings = () => {
   // State management for filters
   const [searchTerm, setSearchTerm] = useState('');
   const [from, setFrom] = useState('');
   const [to, setTo] = useState('');
   const [tripType, setTripType] = useState('');
   const [flightClass, setFlightClass] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [passengerMin, setPassengerMin] = useState('');
   const [passengerMax, setPassengerMax] = useState('');
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);
   const [selectedBooking, setSelectedBooking] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);

   // Build query params for API
   const queryParams = {
      page,
      limit,
      sortBy,
      sortOrder,
   };

   if (searchTerm) queryParams.search = searchTerm;
   if (from) queryParams.from = from;
   if (to) queryParams.to = to;
   if (tripType) queryParams.tripType = tripType;
   if (flightClass) queryParams.class = flightClass;
   if (startDate) queryParams.startDate = format(startDate, 'yyyy-MM-dd');
   if (endDate) queryParams.endDate = format(endDate, 'yyyy-MM-dd');
   if (passengerMin) queryParams.passengerMin = passengerMin;
   if (passengerMax) queryParams.passengerMax = passengerMax;

   // Fetch bookings using React Query
   const {
      data: bookingsData,
      isLoading,
      isError,
      error: queryError,
      refetch,
   } = useAdminGetAllFlightBookings(queryParams, {
      onError: (error) => {
         console.error('Error fetching flight bookings:', error);
         toast.error('Failed to fetch flight bookings. Please try again.');
      },
   });

   // Bulk delete flight bookings mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeleteFlightBookings({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} booking(s)`);
         setSelectedIds([]); // Clear selection
         refetch();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete bookings');
      },
   });

   // Extract data from API response
   const bookings = bookingsData?.bookings || [];
   const totalBookings = bookingsData?.totalBookings || 0;
   const currentPage = bookingsData?.currentPage || 1;
   const totalPages = bookingsData?.totalPages || 1;
   const error = isError
      ? queryError?.response?.data?.message ||
      queryError?.message ||
      'Failed to fetch flight bookings. Please try again.'
      : null;

   // Handler functions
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
      setFrom('');
      setTo('');
      setTripType('');
      setFlightClass('');
      setStartDate(null);
      setEndDate(null);
      setPassengerMin('');
      setPassengerMax('');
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

   // Format date helper
   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy');
      } catch {
         return 'Invalid Date';
      }
   };

   // Check if any filters are active
   const hasActiveFilters = searchTerm || from || to || tripType || flightClass || startDate || endDate || passengerMin || passengerMax;

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 18 },
      { header: 'Customer Name', key: 'userId', width: 20, accessor: (row) => row.userId?.name || row.guestName || 'N/A' },
      { header: 'Customer Email', key: 'userEmail', width: 25, accessor: (row) => row.userId?.email || row.guestEmail || 'N/A' },
      { header: 'From', key: 'from', width: 20 },
      { header: 'To', key: 'to', width: 20 },
      { header: 'Departure Date', key: 'departureDate', width: 15 },
      { header: 'Return Date', key: 'returnDate', width: 15 },
      { header: 'Trip Type', key: 'tripType', width: 12 },
      { header: 'Class', key: 'class', width: 12 },
      { header: 'Adults', key: 'adults', width: 8, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Seniors', key: 'seniors', width: 10, accessor: (row) => row.passengers?.seniors || 0 },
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
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Flight Bookings</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage all flight booking requests
               </p>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 flex-shrink-0">
               <span>Total: <span className="font-semibold text-gray-900 dark:text-white">{totalBookings}</span></span>

               {/* Export Button */}
               <ExportButton
                  data={bookings}
                  columns={exportColumns}
                  filename="flight-bookings"
                  sheetName="Flight Bookings"
                  successMessage="Flight bookings exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <FlightBookingFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            from={from}
            setFrom={setFrom}
            to={to}
            setTo={setTo}
            tripType={tripType}
            setTripType={setTripType}
            flightClass={flightClass}
            setFlightClass={setFlightClass}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            passengerMin={passengerMin}
            setPassengerMin={setPassengerMin}
            passengerMax={passengerMax}
            setPassengerMax={setPassengerMax}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            onResetFilters={handleResetFilters}
            onPageReset={handlePageReset}
         />

         {/* Bulk Actions Bar */}
         {selectedIds.length > 0 && (
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 sm:p-4">
               <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                     <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                        {selectedIds.length} booking(s) selected
                     </span>
                     <button
                        onClick={() => setSelectedIds([])}
                        className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline"
                     >
                        Clear selection
                     </button>
                  </div>
                  <div className="flex items-center gap-2">
                     <button
                        onClick={handleBulkDelete}
                        disabled={isBulkDeleting}
                        className="inline-flex items-center justify-center px-3 sm:px-4 py-2 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white rounded-lg transition-colors text-sm whitespace-nowrap"
                     >
                        {isBulkDeleting ? (
                           <>
                              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              Deleting...
                           </>
                        ) : (
                           <>
                              <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                                 />
                              </svg>
                              Delete Selected
                           </>
                        )}
                     </button>
                  </div>
               </div>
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
               <FlightBookingEmptyState hasFilters={hasActiveFilters} />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <FlightBookingTable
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
                     <DialogTitle>Flight Booking Details</DialogTitle>
                     <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-full"
                        onClick={handleCloseDetails}
                     >
                        <X className="h-4 w-4" />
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

                     {/* Flight Information */}
                     <div className="space-y-4 pt-4 border-t">
                        <p className="font-semibold text-gray-900 dark:text-white">Flight Information</p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">From</h4>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedBooking.from}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">To</h4>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">{selectedBooking.to}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Departure Date</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedBooking.departureDate)}</p>
                           </div>
                           {selectedBooking.returnDate && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Return Date</h4>
                                 <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedBooking.returnDate)}</p>
                              </div>
                           )}
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Trip Type</h4>
                              <Badge variant="secondary">{selectedBooking.tripType}</Badge>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Class</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{selectedBooking.class || 'Economy'}</p>
                           </div>
                        </div>
                     </div>

                     {/* Passengers */}
                     <div className="pt-4 border-t">
                        <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Passengers</h4>
                        <div className="grid grid-cols-3 gap-4">
                           <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                 {selectedBooking.passengers?.adults || 0}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Adults</p>
                           </div>
                           <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                 {selectedBooking.passengers?.children || 0}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Children</p>
                           </div>
                           <div className="text-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                                 {selectedBooking.passengers?.seniors || 0}
                              </p>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Seniors</p>
                           </div>
                        </div>
                     </div>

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

export default AdminFlightBookings;

