import React, { useState } from 'react';
import { useAdminGetAllPackages, useAdminDeletePackage, useAdminBulkDeletePackages } from '@/hooks';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { RefreshCw, MapPin, Clock, IndianRupee, Calendar, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { ExportButton } from '@/components/admin';
import PackageFormDialog from '@/components/PackageFormDialog';
import PackageFilters from '@/components/admin/PackageFilters';
import PackageTable from '@/components/admin/PackageTable';
import PackagePagination from '@/components/admin/PackagePagination';
import EmptyState from '@/components/admin/EmptyState';

/**
 * AdminPackages Component
 * Main page for managing tour packages in admin panel
 */
const AdminPackages = () => {
   // State management
   const [searchTerm, setSearchTerm] = useState('');
   const [category, setCategory] = useState('');
   const [startDate, setStartDate] = useState(null); // Changed to null for Date object
   const [endDate, setEndDate] = useState(null); // Changed to null for Date object
   const [sortBy, setSortBy] = useState('sequence');
   const [sortOrder, setSortOrder] = useState('asc');
   const [page, setPage] = useState(1);
   const [limit] = useState(10);
   const [dialogOpen, setDialogOpen] = useState(false);
   const [selectedPackage, setSelectedPackage] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);
   const [viewPackage, setViewPackage] = useState(null);
   const [viewImageIndex, setViewImageIndex] = useState(0);

   // Build query params for API
   const queryParams = {
      page,
      limit,
      sortBy,
      sortOrder,
   };

   if (searchTerm) queryParams.search = searchTerm;
   if (category) queryParams.category = category;
   if (startDate) queryParams.startDate = startDate.toISOString();
   if (endDate) queryParams.endDate = endDate.toISOString();

   // Fetch packages using React Query
   const {
      data: packagesData,
      isLoading: loading,
      isError,
      error: queryError,
      refetch: fetchPackages,
   } = useAdminGetAllPackages(queryParams, {
      onError: (error) => {
         console.error('Error fetching packages:', error);
         toast.error('Failed to fetch packages. Please try again.');
      },
   });

   // Delete package mutation
   const { mutate: deleteMutate } = useAdminDeletePackage({
      onSuccess: (data) => {
         toast.success(data?.message || 'Package deleted successfully');
         fetchPackages();
      },
      onError: (error) => {
         console.error('Delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete package');
      },
   });

   // Bulk delete packages mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeletePackages({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} package(s)`);
         setSelectedIds([]); // Clear selection
         fetchPackages();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete packages');
      },
   });

   // Extract data from API response
   const packages = packagesData?.packages || [];
   const totalPackages = packagesData?.totalPackages || 0;
   const currentPage = packagesData?.currentPage || 1;
   const totalPages = packagesData?.totalPages || 1;
   const error = isError
      ? queryError?.response?.data?.message ||
      queryError?.message ||
      'Failed to fetch packages. Please try again.'
      : null;

   // Handler functions
   const handleCreatePackage = () => {
      setSelectedPackage(null);
      setDialogOpen(true);
   };

   const handleEditPackage = (pkg) => {
      setSelectedPackage(pkg);
      setDialogOpen(true);
   };

   const handleViewPackage = (pkg) => {
      setViewPackage(pkg);
      setViewImageIndex(0);
   };

   const handleDeletePackage = (pkg) => {
      if (!window.confirm(`Are you sure you want to delete "${pkg.title}"?`)) {
         return;
      }
      deleteMutate(pkg._id);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select packages to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} package(s)?`)) {
         return;
      }

      bulkDeleteMutate(selectedIds);
   };

   const handleSelectChange = (packageId) => {
      setSelectedIds((prev) =>
         prev.includes(packageId)
            ? prev.filter((id) => id !== packageId)
            : [...prev, packageId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === packages.length && packages.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(packages.map((pkg) => pkg._id));
      }
   };

   const isAllSelected = packages.length > 0 && selectedIds.length === packages.length;

   const handleCloseDialog = () => {
      setDialogOpen(false);
      setSelectedPackage(null);
   };

   const handlePackageSuccess = () => {
      fetchPackages();
   };

   const handleResetFilters = () => {
      setSearchTerm('');
      setCategory('');
      setStartDate(null); // Changed to null
      setEndDate(null); // Changed to null
      setSortBy('sequence');
      setSortOrder('asc');
      setPage(1);
      setSelectedIds([]); // Clear selection when resetting
   };

   const handlePageChange = (newPage) => {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
   };

   const handlePageReset = () => {
      setPage(1);
   };

   // Check if any filters are active
   const hasActiveFilters = searchTerm || category || startDate || endDate;

   // Export columns configuration for the ExportButton
   const exportColumns = [
      { header: 'Package ID', key: '_id', width: 25 },
      { header: 'Sequence', key: 'sequence', width: 12 },
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Category', key: 'category', width: 20 },
      { header: 'Duration', key: 'duration', width: 12 },
      { header: 'Starting Price', key: 'startingPrice', width: 15 },
      { header: 'Description', key: 'description', width: 40, accessor: (row) => row.description?.substring(0, 100) || 'N/A' },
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
                     onClick={fetchPackages}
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
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Packages</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage your tour packages
               </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
               {/* Export Button */}
               <ExportButton
                  data={packages}
                  columns={exportColumns}
                  filename="packages"
                  sheetName="Packages"
                  successMessage="Packages exported as {format} successfully"
               />

               {/* Refresh Button */}
               <Button variant="outline" size="sm" onClick={fetchPackages}>
                  <RefreshCw className="h-4 w-4" />
               </Button>

               {/* Add New Package Button */}
               <button
                  onClick={handleCreatePackage}
                  className="inline-flex items-center justify-center px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap text-sm sm:text-base"
               >
                  <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                     />
                  </svg>
                  <span className="hidden xs:inline">Add New Package</span>
                  <span className="xs:hidden">Add Package</span>
               </button>
            </div>
         </div>

         {/* Filters Component */}
         <PackageFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            category={category}
            setCategory={setCategory}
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
                        {selectedIds.length} package(s) selected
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

         {/* Packages Table/Cards - Responsive container */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {loading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading packages...</p>
                  </div>
               </div>
            ) : packages.length === 0 ? (
               <EmptyState hasFilters={hasActiveFilters} onCreateNew={handleCreatePackage} />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <PackageTable
                     packages={packages}
                     onEdit={handleEditPackage}
                     onView={handleViewPackage}
                     onDelete={handleDeletePackage}
                     selectedIds={selectedIds}
                     onSelectChange={handleSelectChange}
                     onSelectAll={handleSelectAll}
                     isAllSelected={isAllSelected}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!loading && packages.length > 0 && (
            <PackagePagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalPackages={totalPackages}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Package Form Dialog */}
         <PackageFormDialog
            open={dialogOpen}
            onClose={handleCloseDialog}
            packageData={selectedPackage}
            totalPackages={totalPackages}
            onSuccess={handlePackageSuccess}
         />

         {/* View Package Details Dialog */}
         <Dialog open={!!viewPackage} onOpenChange={(open) => !open && setViewPackage(null)}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle className="text-xl">Package Details</DialogTitle>
               </DialogHeader>

               {viewPackage && (
                  <div className="space-y-6 mt-2">
                     {/* Image Gallery */}
                     {viewPackage.images?.length > 0 && (
                        <div className="relative rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                           <img
                              src={viewPackage.images[viewImageIndex]}
                              alt={`${viewPackage.title} - Image ${viewImageIndex + 1}`}
                              className="w-full h-64 sm:h-80 object-cover"
                           />
                           {viewPackage.images.length > 1 && (
                              <>
                                 <button
                                    onClick={() => setViewImageIndex((prev) => (prev - 1 + viewPackage.images.length) % viewPackage.images.length)}
                                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
                                 >
                                    <ChevronLeft className="h-5 w-5" />
                                 </button>
                                 <button
                                    onClick={() => setViewImageIndex((prev) => (prev + 1) % viewPackage.images.length)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-colors"
                                 >
                                    <ChevronRight className="h-5 w-5" />
                                 </button>
                                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full">
                                    {viewImageIndex + 1} / {viewPackage.images.length}
                                 </div>
                              </>
                           )}
                        </div>
                     )}

                     {/* Thumbnail Strip */}
                     {viewPackage.images?.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-1">
                           {viewPackage.images.map((img, idx) => (
                              <button
                                 key={idx}
                                 onClick={() => setViewImageIndex(idx)}
                                 className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${idx === viewImageIndex
                                    ? 'border-blue-500 ring-1 ring-blue-500'
                                    : 'border-transparent opacity-60 hover:opacity-100'
                                    }`}
                              >
                                 <img src={img} alt={`Thumb ${idx + 1}`} className="w-full h-full object-cover" />
                              </button>
                           ))}
                        </div>
                     )}

                     {/* Title & Category */}
                     <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                           {viewPackage.title}
                        </h3>
                        {viewPackage.category && (
                           <Badge variant="secondary" className="mt-1">
                              <MapPin className="h-3 w-3 mr-1" />
                              {viewPackage.category}
                           </Badge>
                        )}
                     </div>

                     {/* Quick Info Grid */}
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {viewPackage.duration && (
                           <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                              <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Duration</p>
                              <p className="text-sm font-medium">{viewPackage.duration}</p>
                           </div>
                        )}
                        {viewPackage.startingPrice != null && (
                           <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                              <IndianRupee className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Starting Price</p>
                              <p className="text-sm font-medium">{`\u20B9${viewPackage.startingPrice.toLocaleString()}`}</p>
                           </div>
                        )}
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                           <Calendar className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                           <p className="text-xs text-muted-foreground">Created</p>
                           <p className="text-sm font-medium">
                              {viewPackage.createdAt ? new Date(viewPackage.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                           </p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3 text-center">
                           <Calendar className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
                           <p className="text-xs text-muted-foreground">Updated</p>
                           <p className="text-sm font-medium">
                              {viewPackage.updatedAt ? new Date(viewPackage.updatedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                           </p>
                        </div>
                     </div>

                     {/* Description */}
                     {viewPackage.description && (
                        <div>
                           <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                           <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                              {viewPackage.description}
                           </p>
                        </div>
                     )}

                     {/* Highlights */}
                     {viewPackage.highlights?.length > 0 && (
                        <div>
                           <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Highlights</h4>
                           <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {viewPackage.highlights.map((highlight, idx) => (
                                 <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                    <Star className="h-4 w-4 text-yellow-500 flex-shrink-0 mt-0.5" />
                                    {highlight}
                                 </li>
                              ))}
                           </ul>
                        </div>
                     )}

                     {/* Package ID */}
                     <div className="border-t pt-3">
                        <p className="text-xs text-muted-foreground">
                           Package ID: <span className="font-mono">{viewPackage._id}</span>
                        </p>
                     </div>

                     {/* Actions */}
                     <div className="flex justify-end gap-2 pt-2">
                        <Button
                           variant="outline"
                           onClick={() => setViewPackage(null)}
                        >
                           Close
                        </Button>
                        <Button
                           onClick={() => {
                              setViewPackage(null);
                              handleEditPackage(viewPackage);
                           }}
                        >
                           Edit Package
                        </Button>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default AdminPackages;
