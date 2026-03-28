import React, { useState } from 'react';
import { useAdminGetAllGalleryItems, useAdminDeleteGalleryItem, useAdminBulkDeleteGalleryItems } from '@/hooks';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { MapPin, Calendar, User, Tag, Eye } from 'lucide-react';
import GalleryFormDialog from '@/components/admin/GalleryFormDialog';
import GalleryFilters from '@/components/admin/GalleryFilters';
import GalleryTable from '@/components/admin/GalleryTable';
import FlightBookingPagination from '@/components/admin/FlightBookingPagination';
import GalleryEmptyState from '@/components/admin/GalleryEmptyState';
import { optimizeGalleryItemsForTable } from '@/utils/cloudinaryOptimizer';

/**
 * AdminGallery Component
 * Main page for managing gallery items in admin panel
 */
const AdminGallery = () => {
   // State management
   const [searchTerm, setSearchTerm] = useState('');
   const [category, setCategory] = useState('');
   const [batch, setBatch] = useState('');
   const [isActive, setIsActive] = useState('all');
   const [sortBy, setSortBy] = useState('createdAt');
   const [sortOrder, setSortOrder] = useState('desc');
   const [page, setPage] = useState(1);
   const [limit] = useState(12);
   const [dialogOpen, setDialogOpen] = useState(false);
   const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);
   const [selectedIds, setSelectedIds] = useState([]);
   const [viewItem, setViewItem] = useState(null);

   // Build query params for API
   const queryParams = {
      page,
      limit,
      sortBy,
      sortOrder,
   };

   if (searchTerm) queryParams.search = searchTerm;
   if (category && category !== 'All') queryParams.category = category;
   if (batch) queryParams.batch = batch;
   if (isActive !== 'all') queryParams.isActive = isActive;

   // Fetch gallery items using React Query
   const {
      data: galleryData,
      isLoading: loading,
      isError,
      error: queryError,
      refetch: fetchGalleryItems,
   } = useAdminGetAllGalleryItems(queryParams, {
      onError: (error) => {
         console.error('Error fetching gallery items:', error);
         toast.error('Failed to fetch gallery items. Please try again.');
      },
   });

   // Delete gallery item mutation
   const { mutate: deleteMutate, isPending: isDeleting } = useAdminDeleteGalleryItem({
      onSuccess: (data) => {
         toast.success(data?.message || 'Gallery item deleted successfully');
         fetchGalleryItems();
      },
      onError: (error) => {
         console.error('Delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete gallery item');
      },
   });

   // Bulk delete gallery items mutation
   const { mutate: bulkDeleteMutate, isPending: isBulkDeleting } = useAdminBulkDeleteGalleryItems({
      onSuccess: (data) => {
         toast.success(data?.message || `Successfully deleted ${data?.deletedCount} gallery item(s)`);
         setSelectedIds([]); // Clear selection
         fetchGalleryItems();
      },
      onError: (error) => {
         console.error('Bulk delete error:', error);
         toast.error(error?.response?.data?.message || 'Failed to delete gallery items');
      },
   });

   // Extract data from API response
   const galleryItems = optimizeGalleryItemsForTable(galleryData?.data) || [];
   const totalItems = galleryData?.pagination?.totalItems || 0;
   const currentPage = galleryData?.pagination?.currentPage || 1;
   const totalPages = galleryData?.pagination?.totalPages || 1;
   const error = isError
      ? queryError?.response?.data?.message ||
      queryError?.message ||
      'Failed to fetch gallery items. Please try again.'
      : null;

   // Handler functions
   const handleCreateGalleryItem = () => {
      setSelectedGalleryItem(null);
      setDialogOpen(true);
   };

   const handleEditGalleryItem = (item) => {
      setSelectedGalleryItem(item);
      setDialogOpen(true);
   };

   const handleViewGalleryItem = (item) => {
      setViewItem(item);
   };

   const handleDeleteGalleryItem = (item) => {
      if (!window.confirm(`Are you sure you want to delete "${item.title}"?`)) {
         return;
      }
      deleteMutate(item._id);
   };

   const handleBulkDelete = () => {
      if (selectedIds.length === 0) {
         toast.warning('Please select gallery items to delete');
         return;
      }

      if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} gallery item(s)?`)) {
         return;
      }

      bulkDeleteMutate(selectedIds);
   };

   const handleSelectChange = (itemId) => {
      setSelectedIds((prev) =>
         prev.includes(itemId)
            ? prev.filter((id) => id !== itemId)
            : [...prev, itemId]
      );
   };

   const handleSelectAll = () => {
      if (selectedIds.length === galleryItems.length && galleryItems.length > 0) {
         setSelectedIds([]);
      } else {
         setSelectedIds(galleryItems.map((item) => item._id));
      }
   };

   const isAllSelected = galleryItems.length > 0 && selectedIds.length === galleryItems.length;

   const handleCloseDialog = () => {
      setDialogOpen(false);
      setSelectedGalleryItem(null);
   };

   const handleGalleryItemSuccess = () => {
      fetchGalleryItems();
   };

   const handleResetFilters = () => {
      setSearchTerm('');
      setCategory('');
      setBatch('');
      setIsActive('all');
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
   const hasActiveFilters = searchTerm || category || batch || isActive !== 'all';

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
                     onClick={fetchGalleryItems}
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
               <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">Gallery</h2>
               <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage your travel gallery
               </p>
            </div>
            <button
               onClick={handleCreateGalleryItem}
               className="inline-flex items-center justify-center px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors whitespace-nowrap text-sm sm:text-base flex-shrink-0"
            >
               <svg className="h-4 w-4 sm:h-5 sm:w-5 mr-1.5 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M12 4v16m8-8H4"
                  />
               </svg>
               <span className="hidden xs:inline">Add New Image</span>
               <span className="xs:hidden">Add Image</span>
            </button>
         </div>

         {/* Filters Component */}
         <GalleryFilters
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            category={category}
            setCategory={setCategory}
            batch={batch}
            setBatch={setBatch}
            isActive={isActive}
            setIsActive={setIsActive}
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
                        {selectedIds.length} item(s) selected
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

         {/* Gallery Table/Cards - Responsive container */}
         <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            {loading ? (
               <div className="flex items-center justify-center py-12 px-4">
                  <div className="flex flex-col items-center gap-2">
                     <div className="h-8 w-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                     <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Loading gallery items...</p>
                  </div>
               </div>
            ) : galleryItems.length === 0 ? (
               <GalleryEmptyState hasFilters={hasActiveFilters} onCreateNew={handleCreateGalleryItem} />
            ) : (
               <div className="p-2 sm:p-4 md:p-6">
                  <GalleryTable
                     items={galleryItems}
                     onEdit={handleEditGalleryItem}
                     onView={handleViewGalleryItem}
                     onDelete={handleDeleteGalleryItem}
                     selectedIds={selectedIds}
                     onSelectChange={handleSelectChange}
                     onSelectAll={handleSelectAll}
                     isAllSelected={isAllSelected}
                  />
               </div>
            )}
         </div>

         {/* Pagination Component */}
         {!loading && galleryItems.length > 0 && (
            <FlightBookingPagination
               currentPage={currentPage}
               totalPages={totalPages}
               totalBookings={totalItems}
               limit={limit}
               onPageChange={handlePageChange}
            />
         )}

         {/* Gallery Form Dialog */}
         <GalleryFormDialog
            open={dialogOpen}
            onClose={handleCloseDialog}
            galleryData={selectedGalleryItem}
            onSuccess={handleGalleryItemSuccess}
         />

         {/* View Gallery Item Dialog */}
         <Dialog open={!!viewItem} onOpenChange={(open) => !open && setViewItem(null)}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle className="text-xl">Gallery Item Details</DialogTitle>
               </DialogHeader>

               {viewItem && (
                  <div className="space-y-5 mt-2">
                     {/* Image */}
                     {viewItem.image && (
                        <div className="rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                           <img
                              src={viewItem.image}
                              alt={viewItem.title}
                              className="w-full max-h-80 object-cover"
                           />
                        </div>
                     )}

                     {/* Title & Status */}
                     <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                           {viewItem.title}
                        </h3>
                        <Badge variant={viewItem.isActive ? 'default' : 'secondary'}>
                           {viewItem.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                     </div>

                     {/* Info Grid */}
                     <div className="grid grid-cols-2 gap-3">
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                           <div className="flex items-center gap-2 mb-1">
                              <MapPin className="h-4 w-4 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Location</p>
                           </div>
                           <p className="text-sm font-medium">{viewItem.location}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                           <div className="flex items-center gap-2 mb-1">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Date</p>
                           </div>
                           <p className="text-sm font-medium">{viewItem.date}</p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                           <div className="flex items-center gap-2 mb-1">
                              <Tag className="h-4 w-4 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Category</p>
                           </div>
                           <Badge variant="outline">{viewItem.category}</Badge>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                           <div className="flex items-center gap-2 mb-1">
                              <Eye className="h-4 w-4 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">Aspect Ratio</p>
                           </div>
                           <p className="text-sm font-medium">{viewItem.aspectRatio || '4/3'}</p>
                        </div>
                     </div>

                     {/* Optional Fields */}
                     {(viewItem.batch || viewItem.clientName) && (
                        <div className="grid grid-cols-2 gap-3">
                           {viewItem.batch && (
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                                 <p className="text-xs text-muted-foreground mb-1">Batch</p>
                                 <p className="text-sm font-medium">{viewItem.batch}</p>
                              </div>
                           )}
                           {viewItem.clientName && (
                              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                                 <div className="flex items-center gap-2 mb-1">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    <p className="text-xs text-muted-foreground">Client</p>
                                 </div>
                                 <p className="text-sm font-medium">{viewItem.clientName}</p>
                              </div>
                           )}
                        </div>
                     )}

                     {/* Description */}
                     {viewItem.description && (
                        <div>
                           <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Description</h4>
                           <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                              {viewItem.description}
                           </p>
                        </div>
                     )}

                     {/* Tags */}
                     {viewItem.tags?.length > 0 && (
                        <div>
                           <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Tags</h4>
                           <div className="flex flex-wrap gap-2">
                              {viewItem.tags.map((tag, idx) => (
                                 <Badge key={idx} variant="secondary" className="text-xs">
                                    {tag}
                                 </Badge>
                              ))}
                           </div>
                        </div>
                     )}

                     {/* Timestamps */}
                     <div className="border-t pt-3 flex flex-col sm:flex-row sm:justify-between gap-1">
                        <p className="text-xs text-muted-foreground">
                           Created: {viewItem.createdAt ? new Date(viewItem.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                        </p>
                        <p className="text-xs text-muted-foreground">
                           ID: <span className="font-mono">{viewItem._id}</span>
                        </p>
                     </div>

                     {/* Actions */}
                     <div className="flex justify-end gap-2 pt-2">
                        <Button variant="outline" onClick={() => setViewItem(null)}>
                           Close
                        </Button>
                        <Button onClick={() => { setViewItem(null); handleEditGalleryItem(viewItem); }}>
                           Edit Item
                        </Button>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default AdminGallery;
