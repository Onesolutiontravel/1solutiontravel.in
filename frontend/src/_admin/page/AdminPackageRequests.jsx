import React, { useState } from 'react';
import {
   useAdminGetAllPackageRequests,
   useAdminDeletePackageRequest,
   useAdminBulkDeletePackageRequests,
} from '@/hooks/adminPackageRequestQuery';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import PackageRequestFilters from '@/components/admin/PackageRequestFilters';
import PackageRequestTable from '@/components/admin/PackageRequestTable';
import PackagePagination from '@/components/admin/PackagePagination';
import EmptyState from '@/components/admin/EmptyState';
import EditPackageRequestDialog from '@/components/admin/EditPackageRequestDialog';

/**
 * AdminPackageRequests Component
 * Main page for managing package booking requests in admin panel
 */
const AdminPackageRequests = () => {
   // State management
   const [searchTerm, setSearchTerm] = useState('');
   const [status, setStatus] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);
   const [selectedIds, setSelectedIds] = useState([]);
   const [editDialogOpen, setEditDialogOpen] = useState(false);
   const [selectedRequest, setSelectedRequest] = useState(null);

   // Build query params for API
   const queryParams = {
      page,
      limit,
      sortBy,
      sortOrder,
   };

   if (searchTerm) queryParams.search = searchTerm;
   if (status) queryParams.status = status;
   if (startDate) queryParams.startDate = startDate.toISOString();
   if (endDate) queryParams.endDate = endDate.toISOString();

   // Fetch package requests using React Query
   const {
      data: requestsData,
      isLoading: loading,
      isError,
      error: queryError,
      refetch: fetchRequests,
   } = useAdminGetAllPackageRequests(queryParams, {
      onError: (error) => {
         console.error('Error fetching package requests:', error);
         toast.error('Failed to fetch package requests. Please try again.');
      },
   });

   // Delete package request mutation
   const { mutate: deleteMutate, isPending: isDeleting } = useAdminDeletePackageRequest({
      onSuccess: (data) => {
         toast.success(data?.message || 'Package request deleted successfully');
         fetchRequests();
      },
      onError: (error) => {
         console.error('Delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete package request');
      },
   });

   // Bulk delete package requests mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } =
      useAdminBulkDeletePackageRequests({
         onSuccess: (data) => {
            toast.success(
               data?.message || `Successfully deleted ${data?.deletedCount} package request(s)`
            );
            setSelectedIds([]); // Clear selection
            fetchRequests();
         },
         onError: (error) => {
            console.error('Bulk delete error:', error);
            toast.error(error?.response?.data?.message || 'Failed to delete package requests');
         },
      });

   // Extract data from API response
   const packageRequests = requestsData?.data?.packageRequests || [];
   const totalRequests = requestsData?.data?.totalPackageRequests || 0;
   const currentPage = requestsData?.data?.currentPage || 1;
   const totalPages = requestsData?.data?.totalPages || 1;
   const error = isError
      ? queryError?.response?.data?.message ||
      queryError?.message ||
      'Failed to fetch package requests. Please try again.'
      : null;

   // Handler functions
   const handleViewRequest = (request) => {
      // TODO: Implement view request details dialog
      console.log('View request:', request);
      toast.info('View request feature coming soon!');
   };

   const handleEditRequest = (request) => {
      setSelectedRequest(request);
      setEditDialogOpen(true);
   };

   const handleEditSuccess = () => {
      fetchRequests();
   };

   const handleDeleteRequest = (request) => {
      if (
         !window.confirm(
            `Are you sure you want to delete booking "${request.bookingReference}"?`
         )
      ) {
         return;
      }
      deleteMutate(request._id);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select package requests to delete');
         return;
      }

      if (
         !window.confirm(
            `Are you sure you want to delete ${selectedIds.length} package request(s)?`
         )
      ) {
         return;
      }

      bulkDeleteMutate(selectedIds);
   };

   const handleSelectChange = (requestId) => {
      setSelectedIds((prev) =>
         prev.includes(requestId) ? prev.filter((id) => id !== requestId) : [...prev, requestId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === packageRequests.length && packageRequests.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(packageRequests.map((req) => req._id));
      }
   };

   const isAllSelected =
      packageRequests.length > 0 && selectedIds.length === packageRequests.length;

   const handleResetFilters = () => {
      setSearchTerm('');
      setStatus('');
      setStartDate(null);
      setEndDate(null);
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

   // Check if any filters are active
   const hasActiveFilters = searchTerm || status || startDate || endDate;

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 18 },
      { header: 'Customer Name', key: 'name', width: 20 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Package', key: 'packageTitle', width: 25 },
      { header: 'Travel Date', key: 'travelDate', width: 15 },
      { header: 'Adults', key: 'adults', width: 8, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Seniors', key: 'seniors', width: 10, accessor: (row) => row.passengers?.seniors || 0 },
      { header: 'Total Travelers', key: 'totalTravelers', width: 15 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Estimated Price', key: 'totalEstimatedPrice', width: 15 },
      { header: 'Admin Notes', key: 'adminNotes', width: 30 },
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
                     onClick={fetchRequests}
                     className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium flex-shrink-0"
                  >
                     Retry
                  </button>
               </div>
            </div>
         )}

         {/* Header Section - Responsive */}
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                  Package Requests
               </h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage customer package booking requests
               </p>
            </div>
            {totalRequests > 0 && (
               <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg px-3 sm:px-4 py-2">
                     <p className="text-xs sm:text-sm font-semibold text-blue-900 dark:text-blue-100">
                        Total Requests: {totalRequests}
                     </p>
                  </div>

                  {/* Export Button */}
                  <ExportButton
                     data={packageRequests}
                     columns={exportColumns}
                     filename="package-requests"
                     sheetName="Package Requests"
                     successMessage="Package requests exported as {format} successfully"
                  />

                  {/* Refresh Button */}
                  <Button variant="outline" size="sm" onClick={fetchRequests}>
                     <RefreshCw className="h-4 w-4" />
                  </Button>
               </div>
            )}
         </div>

         {/* Filters Component */}
         <PackageRequestFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            status={status}
            setStatus={setStatus}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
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
                        {selectedIds.length} request(s) selected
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
                              <svg
                                 className="h-4 w-4 mr-1.5"
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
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

         {/* Package Requests Table/Cards - Responsive container */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {loading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                        Loading package requests...
                     </p>
                  </div>
               </div>
            ) : packageRequests.length === 0 ? (
               <EmptyState
                  hasFilters={hasActiveFilters}
                  onCreateNew={null}
                  emptyMessage="No package requests found"
                  emptyDescription="Customer booking requests will appear here"
               />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <PackageRequestTable
                     packageRequests={packageRequests}
                     onView={handleViewRequest}
                     onEdit={handleEditRequest}
                     onDelete={handleDeleteRequest}
                     selectedIds={selectedIds}
                     onSelectChange={handleSelectChange}
                     onSelectAll={handleSelectAll}
                     isAllSelected={isAllSelected}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!loading && packageRequests.length > 0 && (
            <PackagePagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalPackages={totalRequests}
               limit={limit}
               onPageReset={handlePageReset}
               onPageChange={handlePageChange}
            />
         )}

         {/* Edit Package Request Dialog */}
         <EditPackageRequestDialog
            open={editDialogOpen}
            onClose={() => {
               setEditDialogOpen(false);
               setSelectedRequest(null);
            }}
            request={selectedRequest}
            onSuccess={handleEditSuccess}
         />
      </div>
   );
};

export default AdminPackageRequests;
