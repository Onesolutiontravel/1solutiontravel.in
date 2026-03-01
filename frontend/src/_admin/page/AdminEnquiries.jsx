import React, { useState } from 'react';
import { useAdminGetAllEnquiries, useAdminBulkDeleteEnquiries, useAdminUpdateEnquiryStatus } from '@/hooks';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { X, RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import EnquiryFilters from '@/components/admin/EnquiryFilters';
import EnquiryTable from '@/components/admin/EnquiryTable';
import EnquiryEmptyState from '@/components/admin/EnquiryEmptyState';
import EnquiryPagination from '@/components/admin/EnquiryPagination';

const AdminEnquiries = () => {
   // Filter states
   const [searchTerm, setSearchTerm] = useState('');
   const [statusFilter, setStatusFilter] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);

   // Modal states
   const [selectedEnquiry, setSelectedEnquiry] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);
   const [statusUpdateModal, setStatusUpdateModal] = useState(null);
   const [statusUpdateData, setStatusUpdateData] = useState({ status: '', note: '' });

   // Build query params
   const queryParams = {
      ...(searchTerm && { search: searchTerm }),
      ...(statusFilter && statusFilter !== 'all' && { status: statusFilter }),
      ...(startDate && { startDate: format(startDate, 'yyyy-MM-dd') }),
      ...(endDate && { endDate: format(endDate, 'yyyy-MM-dd') }),
      sortBy,
      order: sortOrder,
      page,
      limit,
   };

   // Fetch data
   const { data, isLoading, isError, error, refetch } = useAdminGetAllEnquiries(queryParams);
   const enquiries = data?.data || [];
   const totalEnquiries = data?.pagination?.totalItems || 0;
   const totalPages = data?.pagination?.totalPages || 0;
   const currentPage = data?.pagination?.currentPage || 1;

   // Bulk delete mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeleteEnquiries({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} enquir${data?.deletedCount > 1 ? 'ies' : 'y'}`);
         setSelectedIds([]);
         refetch();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete enquiries');
      },
   });

   // Status update mutation
   const { mutate: updateStatusMutate, isPending: isUpdatingStatus } = useAdminUpdateEnquiryStatus({
      onSuccess: (data) => {
         toast.success(data?.message || 'Enquiry status updated successfully');
         setStatusUpdateModal(null);
         setStatusUpdateData({ status: '', note: '' });
         refetch();
      },
      onError: (error) => {
         console.error('Update status error:', error);
         toast.error(error?.response?.data?.message || 'Failed to update enquiry status');
      },
   });

   // Handlers
   const handleViewDetails = (enquiry) => {
      setSelectedEnquiry(enquiry);
   };

   const handleCloseDetails = () => {
      setSelectedEnquiry(null);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select enquiries to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} enquir${selectedIds.length > 1 ? 'ies' : 'y'}?`)) {
         return;
      }

      bulkDeleteMutate(selectedIds);
   };

   const handleStatusUpdate = () => {
      if (!statusUpdateData.status) {
         toast.warning('Please select a status');
         return;
      }

      updateStatusMutate({
         enquiryId: statusUpdateModal._id,
         statusData: statusUpdateData,
      });
   };

   const handleSelectChange = (enquiryId) => {
      setSelectedIds((prev) =>
         prev.includes(enquiryId) ? prev.filter((id) => id !== enquiryId) : [...prev, enquiryId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === enquiries.length && enquiries.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(enquiries.map((enquiry) => enquiry._id));
      }
   };

   const isAllSelected = enquiries.length > 0 && selectedIds.length === enquiries.length;

   const handleResetFilters = () => {
      setSearchTerm('');
      setStatusFilter('');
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

   const handleStatusUpdateClick = (enquiry) => {
      setStatusUpdateModal(enquiry);
      setStatusUpdateData({ status: enquiry.status, note: '' });
   };

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Name', key: 'name', width: 20 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Destination', key: 'destination', width: 20 },
      { header: 'Travel Date', key: 'travelDate', width: 15 },
      { header: 'Travelers', key: 'travelersCount', width: 12 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Created At', key: 'createdAt', width: 18 },
   ];

   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
   };

   const getStatusColor = (status) => {
      const colors = {
         pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
         'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         contacted: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
         converted: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
      };
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
   };

   const hasActiveFilters = searchTerm || statusFilter || startDate || endDate;

   return (
      <div className="space-y-3 sm:space-y-4 md:space-y-6 w-full max-w-full">
         {/* Error Message */}
         {isError && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
               <div className="flex items-center gap-3">
                  <svg className="h-5 w-5 text-red-600 dark:text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                     <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-red-800 dark:text-red-400 flex-1">{error?.message || 'Failed to load enquiries'}</p>
                  <button onClick={refetch} className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium">
                     Retry
                  </button>
               </div>
            </div>
         )}

         {/* Header Section */}
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Enquiries</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage customer enquiries and requests
               </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
               <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Total: <span className="font-semibold text-gray-900 dark:text-white">{totalEnquiries}</span>
               </span>

               {/* Export Button */}
               <ExportButton
                  data={enquiries}
                  columns={exportColumns}
                  filename="enquiries"
                  sheetName="Enquiries"
                  successMessage="Enquiries exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <EnquiryFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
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

         {/* Bulk Action Bar */}
         {selectedIds.length > 0 && (
            <div className="w-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                     {selectedIds.length} enquir{selectedIds.length > 1 ? 'ies' : 'y'} selected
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

         {/* Enquiries Table/Cards */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {isLoading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading enquiries...</p>
                  </div>
               </div>
            ) : enquiries.length === 0 ? (
               <EnquiryEmptyState
                  hasFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
               />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <EnquiryTable
                     enquiries={enquiries}
                     onViewDetails={handleViewDetails}
                     onStatusUpdate={handleStatusUpdateClick}
                     selectedIds={selectedIds}
                     onSelectChange={handleSelectChange}
                     onSelectAll={handleSelectAll}
                     isAllSelected={isAllSelected}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!isLoading && enquiries.length > 0 && totalPages > 1 && (
            <EnquiryPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalEnquiries={totalEnquiries}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Details Dialog */}
         <Dialog open={!!selectedEnquiry} onOpenChange={(open) => !open && handleCloseDetails()}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <div className="flex items-start justify-between">
                     <DialogTitle>Enquiry Details</DialogTitle>
                  </div>
               </DialogHeader>

               {selectedEnquiry && (
                  <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Name</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedEnquiry.name}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</h4>
                           <Badge className={getStatusColor(selectedEnquiry.status)}>{selectedEnquiry.status}</Badge>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedEnquiry.email}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedEnquiry.phone}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Destination</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedEnquiry.destination}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Travel Date</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedEnquiry.travelDate)}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Travelers</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedEnquiry.travelersCount}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Created</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedEnquiry.createdAt)}</p>
                        </div>
                     </div>

                     {selectedEnquiry.message && (
                        <div className="pt-4 border-t">
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Message</h4>
                           <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{selectedEnquiry.message}</p>
                        </div>
                     )}

                     {selectedEnquiry.notes && selectedEnquiry.notes.length > 0 && (
                        <div className="pt-4 border-t">
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Notes</h4>
                           <div className="space-y-2">
                              {selectedEnquiry.notes.map((note, idx) => (
                                 <div key={idx} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                    <p className="text-sm text-gray-900 dark:text-white">{note.content}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                       {formatDate(note.addedAt)}
                                    </p>
                                 </div>
                              ))}
                           </div>
                        </div>
                     )}
                  </div>
               )}
            </DialogContent>
         </Dialog>

         {/* Status Update Dialog */}
         <Dialog open={!!statusUpdateModal} onOpenChange={(open) => !open && setStatusUpdateModal(null)}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Update Enquiry Status</DialogTitle>
               </DialogHeader>
               <div className="space-y-4">
                  <div>
                     <Label>Status</Label>
                     <Select value={statusUpdateData.status} onValueChange={(value) => setStatusUpdateData({ ...statusUpdateData, status: value })}>
                        <SelectTrigger>
                           <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent className="z-[100000]">
                           <SelectItem value="pending">Pending</SelectItem>
                           <SelectItem value="in-progress">In Progress</SelectItem>
                           <SelectItem value="contacted">Contacted</SelectItem>
                           <SelectItem value="converted">Converted</SelectItem>
                           <SelectItem value="closed">Closed</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
                  <div>
                     <Label>Note (Optional)</Label>
                     <Textarea
                        placeholder="Add a note about this status update..."
                        value={statusUpdateData.note}
                        onChange={(e) => setStatusUpdateData({ ...statusUpdateData, note: e.target.value })}
                        rows={3}
                     />
                  </div>
                  <div className="flex justify-end gap-2">
                     <Button variant="outline" onClick={() => setStatusUpdateModal(null)}>Cancel</Button>
                     <Button onClick={handleStatusUpdate} disabled={isUpdatingStatus}>
                        {isUpdatingStatus ? 'Updating...' : 'Update Status'}
                     </Button>
                  </div>
               </div>
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default AdminEnquiries;
