import React, { useState } from 'react';
import { useAdminGetAllPhoneSubmissions, useAdminBulkDeletePhoneSubmissions, useAdminUpdatePhoneSubmissionStatus } from '@/hooks';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { X, RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import PhoneSubmissionFilters from '@/components/admin/PhoneSubmissionFilters';
import PhoneSubmissionTable from '@/components/admin/PhoneSubmissionTable';
import PhoneSubmissionEmptyState from '@/components/admin/PhoneSubmissionEmptyState';
import PhoneSubmissionPagination from '@/components/admin/PhoneSubmissionPagination';

const AdminPhoneSubmissions = () => {
   // Filter states
   const [searchTerm, setSearchTerm] = useState('');
   const [statusFilter, setStatusFilter] = useState('');
   const [campaignFilter, setCampaignFilter] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);

   // Modal states
   const [selectedSubmission, setSelectedSubmission] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);
   const [statusUpdateModal, setStatusUpdateModal] = useState(null);
   const [statusUpdateData, setStatusUpdateData] = useState({ status: '' });

   // Build query params
   const queryParams = {
      ...(searchTerm && { search: searchTerm }),
      ...(statusFilter && statusFilter !== 'all' && { status: statusFilter }),
      ...(campaignFilter && { campaignId: campaignFilter }),
      ...(startDate && { startDate: format(startDate, 'yyyy-MM-dd') }),
      ...(endDate && { endDate: format(endDate, 'yyyy-MM-dd') }),
      sortBy,
      order: sortOrder,
      page,
      limit,
   };

   // Fetch data
   const { data, isLoading, isError, error, refetch } = useAdminGetAllPhoneSubmissions(queryParams);
   const submissions = data?.data || [];
   const totalSubmissions = data?.pagination?.totalItems || 0;
   const totalPages = data?.pagination?.totalPages || 0;
   const currentPage = data?.pagination?.currentPage || 1;

   // Bulk delete mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeletePhoneSubmissions({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} submission(s)`);
         setSelectedIds([]);
         refetch();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete phone submissions');
      },
   });

   // Status update mutation
   const { mutate: updateStatusMutate, isPending: isUpdatingStatus } = useAdminUpdatePhoneSubmissionStatus({
      onSuccess: (data) => {
         toast.success(data?.message || 'Phone submission status updated successfully');
         setStatusUpdateModal(null);
         setStatusUpdateData({ status: '' });
         refetch();
      },
      onError: (error) => {
         console.error('Update status error:', error);
         toast.error(error?.response?.data?.message || 'Failed to update phone submission status');
      },
   });

   // Handlers
   const handleViewDetails = (submission) => {
      setSelectedSubmission(submission);
   };

   const handleCloseDetails = () => {
      setSelectedSubmission(null);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select phone submissions to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} submission(s)?`)) {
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
         submissionId: statusUpdateModal._id,
         statusData: statusUpdateData,
      });
   };

   const handleSelectChange = (submissionId) => {
      setSelectedIds((prev) =>
         prev.includes(submissionId) ? prev.filter((id) => id !== submissionId) : [...prev, submissionId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === submissions.length && submissions.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(submissions.map((submission) => submission._id));
      }
   };

   const isAllSelected = submissions.length > 0 && selectedIds.length === submissions.length;

   const handleResetFilters = () => {
      setSearchTerm('');
      setStatusFilter('');
      setCampaignFilter('');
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

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Email', key: 'email', width: 25, accessor: (row) => row.email || '' },
      { header: 'Campaign ID', key: 'campaignId', width: 15, accessor: (row) => row.campaignId || 'general' },
      { header: 'Source', key: 'source', width: 20, accessor: (row) => row.source || 'marketing_campaign' },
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
         contacted: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      };
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
   };

   const handleStatusUpdateClick = (submission) => {
      setStatusUpdateModal(submission);
      setStatusUpdateData({ status: submission.status });
   };

   const hasActiveFilters = searchTerm || statusFilter || campaignFilter || startDate || endDate;

   return (
      <div className="space-y-3 sm:space-y-4 md:space-y-6 w-full max-w-full">
         {/* Error Message */}
         {isError && (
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
                  <p className="text-sm text-red-800 dark:text-red-400 flex-1 min-w-0">
                     {error?.message || 'Failed to load phone submissions'}
                  </p>
                  <button
                     onClick={refetch}
                     className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium flex-shrink-0"
                  >
                     Retry
                  </button>
               </div>
            </div>
         )
         }

         {/* Header Section */}
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Phone Submissions</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage phone number submissions from marketing campaigns
               </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
               <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Total: <span className="font-semibold text-gray-900 dark:text-white">{totalSubmissions}</span>
               </span>

               {/* Export Button */}
               <ExportButton
                  data={submissions}
                  columns={exportColumns}
                  filename="phone-submissions"
                  sheetName="Phone Submissions"
                  successMessage="Phone submissions exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <PhoneSubmissionFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            campaignFilter={campaignFilter}
            setCampaignFilter={setCampaignFilter}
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
         {
            selectedIds.length > 0 && (
               <div className="w-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                        {selectedIds.length} submission{selectedIds.length > 1 ? 's' : ''} selected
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
            )
         }

         {/* Phone Submissions Table/Cards */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {isLoading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading phone submissions...</p>
                  </div>
               </div>
            ) : submissions.length === 0 ? (
               <PhoneSubmissionEmptyState
                  hasFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
               />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <PhoneSubmissionTable
                     submissions={submissions}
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
         {!isLoading && submissions.length > 0 && totalPages > 1 && (
            <PhoneSubmissionPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalSubmissions={totalSubmissions}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Details Dialog */}
         <Dialog open={!!selectedSubmission} onOpenChange={(open) => !open && handleCloseDetails()}>
            <DialogContent>
               <DialogHeader>
                  <div className="flex items-start justify-between">
                     <DialogTitle>Phone Submission Details</DialogTitle>
                     <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full" onClick={handleCloseDetails}>
                        <X className="h-4 w-4" />
                     </Button>
                  </div>
               </DialogHeader>

               {selectedSubmission && (
                  <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone Number</h4>
                           <p className="text-sm font-mono font-semibold text-gray-900 dark:text-white">{selectedSubmission.phone}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</h4>
                           <Badge className={getStatusColor(selectedSubmission.status)}>{selectedSubmission.status}</Badge>
                        </div>
                        <div className="col-span-2">
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedSubmission.email || '—'}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Campaign ID</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedSubmission.campaignId || 'general'}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Source</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedSubmission.source || 'marketing_campaign'}</p>
                        </div>
                        <div className="col-span-2">
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Submitted</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedSubmission.createdAt)}</p>
                        </div>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>

         {/* Status Update Dialog */}
         <Dialog open={!!statusUpdateModal} onOpenChange={(open) => !open && setStatusUpdateModal(null)}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Update Phone Submission Status</DialogTitle>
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
                           <SelectItem value="contacted">Contacted</SelectItem>
                           <SelectItem value="completed">Completed</SelectItem>
                        </SelectContent>
                     </Select>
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

export default AdminPhoneSubmissions;