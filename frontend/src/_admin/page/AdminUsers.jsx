import React, { useState } from 'react';
import { useAdminGetAllUsers } from '@/hooks';
import { format } from 'date-fns';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import UserFilters from '@/components/admin/UserFilters';
import UserTable from '@/components/admin/UserTable';
import UserEmptyState from '@/components/admin/UserEmptyState';
import UserPagination from '@/components/admin/UserPagination';

const AdminUsers = () => {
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
   const [selectedUser, setSelectedUser] = useState(null);

   // Build query params
   const queryParams = {
      ...(searchTerm && { search: searchTerm }),
      ...(statusFilter && { status: statusFilter }),
      ...(startDate && { startDate: format(startDate, 'yyyy-MM-dd') }),
      ...(endDate && { endDate: format(endDate, 'yyyy-MM-dd') }),
      sortBy,
      order: sortOrder,
      page,
      limit,
   };

   // Fetch data
   const { data, isLoading, isError, error, refetch } = useAdminGetAllUsers(queryParams);
   const users = data?.data || [];
   const totalUsers = data?.pagination?.totalItems || 0;
   const totalPages = data?.pagination?.totalPages || 0;
   const currentPage = data?.pagination?.currentPage || 1;

   // Handlers
   const handleViewDetails = (user) => {
      setSelectedUser(user);
   };

   const handleCloseDetails = () => {
      setSelectedUser(null);
   };

   const handleResetFilters = () => {
      setSearchTerm('');
      setStatusFilter('');
      setStartDate(null);
      setEndDate(null);
      setSortBy('createdAt');
      setSortOrder('desc');
      setPage(1);
   };

   const handlePageChange = (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
   };

   const handlePageReset = () => {
      setPage(1);
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Name', key: 'name', width: 20 },
      { header: 'Email', key: 'email', width: 25 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Verified', key: 'isVerified', width: 12 },
      { header: 'Registered At', key: 'createdAt', width: 18 },
   ];

   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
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
                  <p className="text-sm text-red-800 dark:text-red-400 flex-1">{error?.message || 'Failed to load users'}</p>
                  <button onClick={refetch} className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium">
                     Retry
                  </button>
               </div>
            </div>
         )}

         {/* Header Section */}
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Users</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  View and manage registered users
               </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
               <span className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Total: <span className="font-semibold text-gray-900 dark:text-white">{totalUsers}</span>
               </span>

               {/* Export Button */}
               <ExportButton
                  data={users}
                  columns={exportColumns}
                  filename="users"
                  sheetName="Users"
                  successMessage="Users exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={refetch}>
                  <RefreshCw className="h-4 w-4" />
               </Button>
            </div>
         </div>

         {/* Filters Component */}
         <UserFilters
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

         {/* Users Table/Cards */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {isLoading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading users...</p>
                  </div>
               </div>
            ) : users.length === 0 ? (
               <UserEmptyState
                  hasFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
               />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <UserTable
                     users={users}
                     onViewDetails={handleViewDetails}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!isLoading && users.length > 0 && totalPages > 1 && (
            <UserPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalUsers={totalUsers}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Details Dialog */}
         <Dialog open={!!selectedUser} onOpenChange={(open) => !open && handleCloseDetails()}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle>User Details</DialogTitle>
               </DialogHeader>

               {selectedUser && (
                  <div className="space-y-4">
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Name</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedUser.name}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</h4>
                           <Badge className={selectedUser.isVerified
                              ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400'
                           }>
                              {selectedUser.isVerified ? 'Verified' : 'Unverified'}
                           </Badge>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Email</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedUser.email}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Phone</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{selectedUser.phone}</p>
                        </div>
                        {selectedUser.isVerified && selectedUser.verifiedAt && (
                           <div>
                              <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Verified At</h4>
                              <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedUser.verifiedAt)}</p>
                           </div>
                        )}
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Registered</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedUser.createdAt)}</p>
                        </div>
                        <div>
                           <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Last Updated</h4>
                           <p className="text-sm text-gray-900 dark:text-white">{formatDate(selectedUser.updatedAt)}</p>
                        </div>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default AdminUsers;
