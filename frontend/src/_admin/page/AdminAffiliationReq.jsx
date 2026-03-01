import React, { useState } from 'react';
import { useAdminGetAllAffiliationRequests, useAdminBulkDeleteAffiliationRequests, useAdminUpdateAffiliationStatus, useAdminDeleteAffiliationRequest } from '@/hooks';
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
import { X, Briefcase, Trash2, RefreshCw, Settings } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import AffiliationFilters from '@/components/admin/AffiliationFilters';
import AffiliationTable from '@/components/admin/AffiliationTable';
import AffiliationEmptyState from '@/components/admin/AffiliationEmptyState';
import AffiliationPagination from '@/components/admin/AffiliationPagination';

const AdminAffiliationReq = () => {
   // Filter states
   const [searchTerm, setSearchTerm] = useState('');
   const [statusFilter, setStatusFilter] = useState('');
   const [businessTypeFilter, setBusinessTypeFilter] = useState('');
   const [startDate, setStartDate] = useState(null);
   const [endDate, setEndDate] = useState(null);
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);

   // Modal states
   const [selectedRequest, setSelectedRequest] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);
   const [statusUpdateModal, setStatusUpdateModal] = useState(null);
   const [statusUpdateData, setStatusUpdateData] = useState({ status: '', adminNotes: '' });

   // Build query params
   const queryParams = {
      ...(searchTerm && { search: searchTerm }),
      ...(statusFilter && statusFilter !== 'all' && { status: statusFilter }),
      ...(businessTypeFilter && { businessType: businessTypeFilter }),
      ...(startDate && { startDate: format(startDate, 'yyyy-MM-dd') }),
      ...(endDate && { endDate: format(endDate, 'yyyy-MM-dd') }),
      sortBy,
      order: sortOrder,
      page,
      limit,
   };

   // Fetch data
   const { data, isLoading, isError, error, refetch } = useAdminGetAllAffiliationRequests(queryParams);
   const requests = data?.data || [];
   const totalRequests = data?.pagination?.totalItems || 0;
   const totalPages = data?.pagination?.totalPages || 0;
   const currentPage = data?.pagination?.currentPage || 1;

   // Bulk delete mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeleteAffiliationRequests({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} request(s)`);
         setSelectedIds([]);
         refetch();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete affiliation requests');
      },
   });

   // Single delete mutation
   const { mutate: deleteMutate, isPending: isDeleting } = useAdminDeleteAffiliationRequest({
      onSuccess: (data) => {
         toast.success(data?.message || 'Affiliation request deleted successfully');
         setSelectedRequest(null);
         refetch();
      },
      onError: (error) => {
         console.error('Delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete affiliation request');
      },
   });

   // Status update mutation
   const { mutate: updateStatusMutate, isPending: isUpdatingStatus } = useAdminUpdateAffiliationStatus({
      onSuccess: (data) => {
         toast.success(data?.message || 'Affiliation status updated successfully');
         setStatusUpdateModal(null);
         setStatusUpdateData({ status: '', adminNotes: '' });
         refetch();
      },
      onError: (error) => {
         console.error('Update status error:', error);
         toast.error(error?.response?.data?.message || 'Failed to update affiliation status');
      },
   });

   // Handlers
   const handleViewDetails = (request) => {
      setSelectedRequest(request);
   };

   const handleCloseDetails = () => {
      setSelectedRequest(null);
   };

   const handleDeleteRequest = (requestId) => {
      if (!window.confirm('Are you sure you want to delete this affiliation request?')) {
         return;
      }
      deleteMutate(requestId);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select affiliation requests to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} request(s)?`)) {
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
         requestId: statusUpdateModal._id,
         statusData: statusUpdateData,
      });
   };

   const handleSelectChange = (requestId) => {
      setSelectedIds((prev) =>
         prev.includes(requestId) ? prev.filter((id) => id !== requestId) : [...prev, requestId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === requests.length && requests.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(requests.map((request) => request._id));
      }
   };

   const isAllSelected = requests.length > 0 && selectedIds.length === requests.length;

   const handleResetFilters = () => {
      setSearchTerm('');
      setStatusFilter('');
      setBusinessTypeFilter('');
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
      { header: 'Company', key: 'companyName', width: 25 },
      { header: 'Contact Person', key: 'contactPersonName', width: 20 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Business Type', key: 'businessType', width: 18 },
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
         'under-review': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         approved: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      };
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
   };

   const handleStatusUpdateClick = (request) => {
      setStatusUpdateModal(request);
      setStatusUpdateData({ status: request.status, adminNotes: request.adminNotes || '' });
   };

   const hasActiveFilters = searchTerm || statusFilter || businessTypeFilter || startDate || endDate;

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
                     {error?.message || 'Failed to load affiliation requests'}
                  </p>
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
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Affiliation Requests</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage partnership and affiliation requests
               </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
               <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Total: <span className="font-semibold text-gray-900 dark:text-white">{totalRequests}</span>
               </span>

               {/* Export Button */}
               <ExportButton
                  data={requests}
                  columns={exportColumns}
                  filename="affiliation-requests"
                  sheetName="Affiliation Requests"
                  successMessage="Affiliation requests exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <AffiliationFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            businessTypeFilter={businessTypeFilter}
            setBusinessTypeFilter={setBusinessTypeFilter}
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
                     {selectedIds.length} request{selectedIds.length > 1 ? 's' : ''} selected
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

         {/* Affiliation Requests Table/Cards */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {isLoading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading affiliation requests...</p>
                  </div>
               </div>
            ) : requests.length === 0 ? (
               <AffiliationEmptyState
                  hasFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
               />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <AffiliationTable
                     requests={requests}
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
         {!isLoading && requests.length > 0 && totalPages > 1 && (
            <AffiliationPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalRequests={totalRequests}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Details Dialog */}
         <Dialog open={!!selectedRequest} onOpenChange={(open) => !open && handleCloseDetails()}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle>Affiliation Request Details</DialogTitle>
               </DialogHeader>

               {selectedRequest && (
                  <div className="space-y-6">
                     {/* Company Information */}
                     <div>
                        <h3 className="text-lg font-semibold mb-3">Company Information</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Company Name</h4>
                              <p className="text-sm font-semibold text-gray-900 dark:text-white">{selectedRequest.companyName}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Business Type</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{selectedRequest.businessType}</p>
                           </div>
                           {selectedRequest.website && (
                              <div className="col-span-2">
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Website</h4>
                                 <a href={selectedRequest.website} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline">
                                    {selectedRequest.website}
                                 </a>
                              </div>
                           )}
                        </div>
                     </div>

                     {/* Contact Information */}
                     <div>
                        <h3 className="text-lg font-semibold mb-3">Contact Information</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Contact Person</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{selectedRequest.contactPerson}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{selectedRequest.email}</p>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</h4>
                              <p className="text-sm font-mono text-gray-900 dark:text-white">{selectedRequest.phone}</p>
                           </div>
                           {selectedRequest.alternatePhone && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Alternate Phone</h4>
                                 <p className="text-sm font-mono text-gray-900 dark:text-white">{selectedRequest.alternatePhone}</p>
                              </div>
                           )}
                        </div>
                     </div>

                     {/* Address */}
                     {selectedRequest.address && (
                        <div>
                           <h3 className="text-lg font-semibold mb-3">Address</h3>
                           <p className="text-sm text-gray-900 dark:text-white">
                              {typeof selectedRequest.address === 'object'
                                 ? [
                                    selectedRequest.address.street,
                                    selectedRequest.address.city,
                                    selectedRequest.address.state,
                                    selectedRequest.address.zipCode,
                                    selectedRequest.address.country,
                                 ].filter(Boolean).join(', ')
                                 : selectedRequest.address
                              }
                           </p>
                        </div>
                     )}

                     {/* Business Details */}
                     <div>
                        <h3 className="text-lg font-semibold mb-3">Business Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {selectedRequest.yearsInBusiness && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Years in Business</h4>
                                 <p className="text-sm text-gray-900 dark:text-white">{selectedRequest.yearsInBusiness} years</p>
                              </div>
                           )}
                           {selectedRequest.numberOfEmployees && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Number of Employees</h4>
                                 <p className="text-sm text-gray-900 dark:text-white">{selectedRequest.numberOfEmployees}</p>
                              </div>
                           )}
                        </div>
                     </div>

                     {/* Services Offered */}
                     {selectedRequest.servicesOffered && (
                        <div>
                           <h3 className="text-lg font-semibold mb-3">Services Offered</h3>
                           <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{selectedRequest.servicesOffered}</p>
                        </div>
                     )}

                     {/* Message */}
                     {selectedRequest.message && (
                        <div>
                           <h3 className="text-lg font-semibold mb-3">Message</h3>
                           <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{selectedRequest.message}</p>
                        </div>
                     )}

                     {/* Admin Notes */}
                     {selectedRequest.adminNotes && (
                        <div>
                           <h3 className="text-lg font-semibold mb-3">Admin Notes</h3>
                           <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap bg-gray-50 dark:bg-gray-900 p-3 rounded">
                              {selectedRequest.adminNotes}
                           </p>
                        </div>
                     )}

                     {/* Status & Dates */}
                     <div>
                        <h3 className="text-lg font-semibold mb-3">Status & Dates</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</h4>
                              <Badge className={getStatusColor(selectedRequest.status)}>{selectedRequest.status}</Badge>
                           </div>
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Submitted</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedRequest.createdAt)}</p>
                           </div>
                           {selectedRequest.updatedAt && selectedRequest.updatedAt !== selectedRequest.createdAt && (
                              <div>
                                 <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Last Updated</h4>
                                 <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedRequest.updatedAt)}</p>
                              </div>
                           )}
                        </div>
                     </div>

                     {/* Actions */}
                     <div className="flex justify-end gap-2 pt-4 border-t">
                        <Button
                           variant="destructive"
                           onClick={() => handleDeleteRequest(selectedRequest._id)}
                           disabled={isDeleting}
                        >
                           <Trash2 className="h-4 w-4 mr-2" />
                           {isDeleting ? 'Deleting...' : 'Delete Request'}
                        </Button>
                        <Button
                           onClick={() => {
                              setStatusUpdateModal(selectedRequest);
                              setStatusUpdateData({ status: selectedRequest.status, adminNotes: selectedRequest.adminNotes || '' });
                              setSelectedRequest(null);
                           }}
                        >
                           <Settings
                              className="h-4 w-4 mr-2"
                           /> Update Status
                        </Button>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>

         {/* Status Update Dialog */}
         <Dialog open={!!statusUpdateModal} onOpenChange={(open) => !open && setStatusUpdateModal(null)}>
            <DialogContent>
               <DialogHeader>
                  <DialogTitle>Update Affiliation Status</DialogTitle>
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
                           <SelectItem value="under-review">Under Review</SelectItem>
                           <SelectItem value="approved">Approved</SelectItem>
                           <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                     </Select>
                  </div>
                  <div>
                     <Label>Admin Notes</Label>
                     <Textarea
                        placeholder="Add notes about this request..."
                        value={statusUpdateData.adminNotes}
                        onChange={(e) => setStatusUpdateData({ ...statusUpdateData, adminNotes: e.target.value })}
                        rows={4}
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

export default AdminAffiliationReq;
