import React, { useState, useEffect } from 'react';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useAdminCreateGalleryItem, useAdminUpdateGalleryItem } from '@/hooks';
import { toast } from 'sonner';
import { adminBulkDeleteCloudinaryImages } from '@/services/admin';
import CloudinaryImageUpload from '@/components/admin/CloudinaryImageUpload';

const GALLERY_CATEGORIES = [
   'Adventure',
   'Cultural',
   'Beach',
   'Mountain',
   'Wildlife',
   'Heritage',
   'Spiritual',
   'Nature',
];

const ASPECT_RATIOS = [
   { value: '16/9', label: '16:9 (Landscape Wide)' },
   { value: '4/3', label: '4:3 (Standard)' },
   { value: '3/4', label: '3:4 (Portrait)' },
   { value: '1/1', label: '1:1 (Square)' },
];

const GalleryFormDialog = ({ open, onClose, galleryData, onSuccess }) => {
   const isEditMode = !!galleryData;

   // Form state
   const [formData, setFormData] = useState({
      title: '',
      location: '',
      date: '',
      description: '',
      category: 'Adventure',
      batch: '',
      clientName: '',
      tags: '',
      aspectRatio: '4/3',
      isActive: true,
   });

   const [uploadedImages, setUploadedImages] = useState([]);
   const [initialImages, setInitialImages] = useState([]); // Track original images
   const [errors, setErrors] = useState({});
   const [showCloseConfirm, setShowCloseConfirm] = useState(false);

   // Reset form when dialog opens/closes or data changes
   useEffect(() => {
      if (open) {
         if (galleryData) {
            const existingImages = galleryData.image ? [galleryData.image] : [];
            setFormData({
               title: galleryData.title || '',
               location: galleryData.location || '',
               date: galleryData.date || '',
               description: galleryData.description || '',
               category: galleryData.category || 'Adventure',
               batch: galleryData.batch || '',
               clientName: galleryData.clientName || '',
               tags: galleryData.tags?.join(', ') || '',
               aspectRatio: galleryData.aspectRatio || '4/3',
               isActive: galleryData.isActive ?? true,
            });
            setUploadedImages(existingImages);
            setInitialImages(existingImages); // Store initial state
         } else {
            // Reset to default values for new item
            setFormData({
               title: '',
               location: '',
               date: '',
               description: '',
               category: 'Adventure',
               batch: '',
               clientName: '',
               tags: '',
               aspectRatio: '4/3',
               isActive: true,
            });
            setUploadedImages([]);
            setInitialImages([]); // No initial images for new item
         }
         setErrors({});
      }
   }, [open, galleryData]);

   // Create mutation
   const { mutate: createMutate, isPending: isCreating } = useAdminCreateGalleryItem({
      onSuccess: (data) => {
         toast.success(data?.message || 'Gallery item created successfully');
         setUploadedImages([]);
         setInitialImages([]);
         setErrors({});
         onSuccess();
         onClose();
      },
      onError: (error) => {
         console.error('Create error:', error);
         const errorMsg = error?.response?.data?.message || 'Failed to create gallery item';
         toast.error(errorMsg);

         // Handle validation errors
         if (error?.response?.data?.validationErrors && Array.isArray(error.response.data.validationErrors)) {
            const newErrors = {};
            error.response.data.validationErrors.forEach((err) => {
               const field = err.toLowerCase().includes('title') ? 'title' :
                  err.toLowerCase().includes('location') ? 'location' :
                     err.toLowerCase().includes('date') ? 'date' :
                        err.toLowerCase().includes('description') ? 'description' :
                           err.toLowerCase().includes('image') ? 'images' : 'general';
               newErrors[field] = err;
            });
            setErrors(newErrors);
         }
      },
   });

   // Update mutation
   const { mutate: updateMutate, isPending: isUpdating } = useAdminUpdateGalleryItem({
      onSuccess: (data) => {
         toast.success(data?.message || 'Gallery item updated successfully');
         setUploadedImages([]);
         setInitialImages([]);
         setErrors({});
         onSuccess();
         onClose();
      },
      onError: (error) => {
         console.error('Update error:', error);
         const errorMsg = error?.response?.data?.message || 'Failed to update gallery item';
         toast.error(errorMsg);

         // Handle validation errors
         if (error?.response?.data?.validationErrors && Array.isArray(error.response.data.validationErrors)) {
            const newErrors = {};
            error.response.data.validationErrors.forEach((err) => {
               const field = err.toLowerCase().includes('title') ? 'title' :
                  err.toLowerCase().includes('location') ? 'location' :
                     err.toLowerCase().includes('date') ? 'date' :
                        err.toLowerCase().includes('description') ? 'description' :
                           err.toLowerCase().includes('image') ? 'images' : 'general';
               newErrors[field] = err;
            });
            setErrors(newErrors);
         }
      },
   });

   const isPending = isCreating || isUpdating;

   // Check if new images were uploaded (not just existing ones)
   const hasNewImages = () => {
      if (uploadedImages.length === 0) return false;
      if (isEditMode && JSON.stringify(uploadedImages) === JSON.stringify(initialImages)) {
         return false;
      }
      if (!isEditMode && uploadedImages.length > 0) return true;
      return uploadedImages.length !== initialImages.length ||
         uploadedImages.some(img => !initialImages.includes(img));
   };

   // Get newly uploaded images that aren't in the original set
   const getNewImages = () => {
      return uploadedImages.filter(img => !initialImages.includes(img));
   };

   // Check if form has been modified
   const isFormDirty = () => {
      if (!isEditMode) {
         return !!(formData.title.trim() || formData.description.trim() || formData.location.trim());
      }
      return (
         formData.title !== (galleryData?.title || '') ||
         formData.description !== (galleryData?.description || '') ||
         formData.location !== (galleryData?.location || '') ||
         formData.category !== (galleryData?.category || 'Adventure')
      );
   };

   // Warn user before page refresh/tab close if there are unsaved changes
   useEffect(() => {
      if (!open) return;
      const handleBeforeUnload = (e) => {
         const newImages = uploadedImages.filter(img => !initialImages.includes(img));
         const hasFormContent = !isEditMode
            ? !!(formData.title.trim() || formData.description.trim() || formData.location.trim())
            : (formData.title !== (galleryData?.title || '') || formData.description !== (galleryData?.description || ''));
         if (newImages.length > 0 || hasFormContent) {
            e.preventDefault();
            e.returnValue = '';
         }
      };
      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
   }, [open, uploadedImages, initialImages, formData, isEditMode, galleryData]);

   // Handle dialog close with smart validation
   const handleDialogClose = (open) => {
      if (!open) {
         if (hasNewImages() || isFormDirty()) {
            setShowCloseConfirm(true);
            return;
         }
         onClose();
      }
   };

   // Cleanup uploaded images from Cloudinary and close dialog
   const confirmClose = async () => {
      setShowCloseConfirm(false);
      const newImages = getNewImages();
      if (newImages.length > 0) {
         try {
            await adminBulkDeleteCloudinaryImages(newImages);
            toast.success('Unsaved images cleaned up successfully');
         } catch (error) {
            console.error('Failed to cleanup images from Cloudinary:', error);
         }
      }
      setUploadedImages([]);
      setInitialImages([]);
      setErrors({});
      onClose();
   };

   // Validation
   const validateForm = () => {
      const newErrors = {};

      if (!formData.title.trim()) {
         newErrors.title = 'Title is required';
      }
      if (!formData.location.trim()) {
         newErrors.location = 'Location is required';
      }
      if (!formData.date.trim()) {
         newErrors.date = 'Date is required';
      }
      if (!formData.description.trim()) {
         newErrors.description = 'Description is required';
      }

      if (uploadedImages.length === 0) {
         newErrors.images = 'At least one image is required';
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
   };

   // Handle form submission
   const handleSubmit = (e) => {
      e.preventDefault();

      if (!validateForm()) {
         // Don't show toast, let inline field errors guide the user
         return;
      }

      // Prepare data
      const tagsArray = formData.tags
         .split(',')
         .map(tag => tag.trim())
         .filter(tag => tag !== '');

      const submitData = {
         title: formData.title.trim(),
         location: formData.location.trim(),
         date: formData.date.trim(),
         description: formData.description.trim(),
         images: uploadedImages,
         category: formData.category,
         batch: formData.batch.trim() || null,
         clientName: formData.clientName.trim() || null,
         tags: tagsArray,
         aspectRatio: formData.aspectRatio,
         isActive: formData.isActive,
      };

      if (isEditMode) {
         updateMutate({ itemId: galleryData._id, itemData: submitData });
      } else {
         createMutate(submitData);
      }
   };

   // Handle input changes
   const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData((prev) => ({
         ...prev,
         [name]: type === 'checkbox' ? checked : value,
      }));

      // Clear error for this field
      if (errors[name]) {
         setErrors((prev) => ({ ...prev, [name]: '' }));
      }
   };

   // Handle image upload completion
   const handleUploadComplete = (urls) => {
      setUploadedImages(urls);

      // Clear image error if exists
      if (errors.images) {
         setErrors((prev) => ({ ...prev, images: '' }));
      }
   };

   return (
      <>
         {/* Close confirmation dialog - Using proper Dialog component */}
         <Dialog open={showCloseConfirm} onOpenChange={setShowCloseConfirm}>
            <DialogContent className="max-w-md">
               <DialogHeader>
                  <div className="flex items-start gap-3">
                     <div className="flex-shrink-0 w-10 h-10 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                        <svg className="w-6 h-6 text-yellow-600 dark:text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                     </div>
                     <DialogTitle className="text-left">Unsaved Changes</DialogTitle>
                  </div>
               </DialogHeader>

               <div className="space-y-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                     You have unsaved changes. If you close now, any newly uploaded images will be permanently deleted from storage.
                  </p>

                  <div className="flex gap-3 justify-end pt-2">
                     <Button
                        variant="outline"
                        onClick={() => setShowCloseConfirm(false)}
                     >
                        Continue Editing
                     </Button>
                     <Button
                        variant="destructive"
                        onClick={confirmClose}
                     >
                        Discard Changes
                     </Button>
                  </div>
               </div>
            </DialogContent>
         </Dialog>

         <Dialog open={open} onOpenChange={handleDialogClose}>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle>
                     {isEditMode ? 'Edit Gallery Item' : 'Create New Gallery Item'}
                  </DialogTitle>
               </DialogHeader>

               <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                  {/* Image Upload Section */}
                  <div>
                     <Label className="mb-3 block">
                        Upload Images <span className="text-red-500">*</span>
                     </Label>
                     <CloudinaryImageUpload
                        existingImages={uploadedImages}
                        onUploadComplete={handleUploadComplete}
                        maxImages={20}
                        disabled={isPending}
                     />
                     {errors.images && (
                        <p className="text-red-500 text-sm mt-2">{errors.images}</p>
                     )}
                  </div>

                  {/* Divider */}
                  <div className="border-t border-gray-200 dark:border-gray-700 my-6"></div>

                  {/* Gallery Details Section */}
                  <div className="space-y-4">
                     <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wide">
                        Gallery Details
                     </h3>

                     {/* Title */}
                     <div>
                        <Label htmlFor="title">
                           Title <span className="text-red-500">*</span>
                        </Label>
                        <Input
                           id="title"
                           name="title"
                           value={formData.title}
                           onChange={handleChange}
                           placeholder="Enter gallery item title"
                           className={errors.title ? 'border-red-500' : ''}
                        />
                        {errors.title && (
                           <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                        )}
                     </div>

                     {/* Location & Date */}
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <Label htmlFor="location">
                              Location <span className="text-red-500">*</span>
                           </Label>
                           <Input
                              id="location"
                              name="location"
                              value={formData.location}
                              onChange={handleChange}
                              placeholder="e.g., Agra, Uttar Pradesh"
                              className={errors.location ? 'border-red-500' : ''}
                           />
                           {errors.location && (
                              <p className="text-red-500 text-sm mt-1">{errors.location}</p>
                           )}
                        </div>

                        <div>
                           <Label htmlFor="date">
                              Date <span className="text-red-500">*</span>
                           </Label>
                           <Input
                              id="date"
                              name="date"
                              value={formData.date}
                              onChange={handleChange}
                              placeholder="e.g., Nov 2025"
                              className={errors.date ? 'border-red-500' : ''}
                           />
                           {errors.date && (
                              <p className="text-red-500 text-sm mt-1">{errors.date}</p>
                           )}
                        </div>
                     </div>

                     {/* Description */}
                     <div>
                        <Label htmlFor="description">
                           Description <span className="text-red-500">*</span>
                        </Label>
                        <Textarea
                           id="description"
                           name="description"
                           value={formData.description}
                           onChange={handleChange}
                           placeholder="Enter a detailed description"
                           rows={4}
                           className={errors.description ? 'border-red-500' : ''}
                        />
                        {errors.description && (
                           <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                        )}
                     </div>

                     {/* Category & Aspect Ratio */}
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <Label htmlFor="category">
                              Category <span className="text-red-500">*</span>
                           </Label>
                           <select
                              id="category"
                              name="category"
                              value={formData.category}
                              onChange={handleChange}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                           >
                              {GALLERY_CATEGORIES.map((cat) => (
                                 <option key={cat} value={cat}>
                                    {cat}
                                 </option>
                              ))}
                           </select>
                        </div>

                        <div>
                           <Label htmlFor="aspectRatio">Aspect Ratio</Label>
                           <select
                              id="aspectRatio"
                              name="aspectRatio"
                              value={formData.aspectRatio}
                              onChange={handleChange}
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                           >
                              {ASPECT_RATIOS.map((ratio) => (
                                 <option key={ratio.value} value={ratio.value}>
                                    {ratio.label}
                                 </option>
                              ))}
                           </select>
                        </div>
                     </div>

                     {/* Batch & Client Name */}
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                           <Label htmlFor="batch">Batch (Optional)</Label>
                           <Input
                              id="batch"
                              name="batch"
                              value={formData.batch}
                              onChange={handleChange}
                              placeholder="e.g., Batch 2025-A"
                           />
                        </div>

                        <div>
                           <Label htmlFor="clientName">Client Name (Optional)</Label>
                           <Input
                              id="clientName"
                              name="clientName"
                              value={formData.clientName}
                              onChange={handleChange}
                              placeholder="e.g., John Doe"
                           />
                        </div>
                     </div>

                     {/* Tags */}
                     <div>
                        <Label htmlFor="tags">Tags (Optional)</Label>
                        <Input
                           id="tags"
                           name="tags"
                           value={formData.tags}
                           onChange={handleChange}
                           placeholder="Separate tags with commas: Adventure, Trek, Mountains"
                        />
                        <p className="text-xs text-gray-500 mt-1">
                           Enter multiple tags separated by commas
                        </p>
                     </div>

                     {/* Status */}
                     <div className="flex items-center space-x-2">
                        <input
                           type="checkbox"
                           id="isActive"
                           name="isActive"
                           checked={formData.isActive}
                           onChange={handleChange}
                           className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <Label htmlFor="isActive" className="cursor-pointer">
                           Active (visible to public)
                        </Label>
                     </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end gap-3 pt-4">
                     <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleDialogClose(false)}
                        disabled={isPending}
                     >
                        Cancel
                     </Button>
                     <Button type="submit" disabled={isPending}>
                        {isPending ? (
                           <>
                              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              {isEditMode ? 'Updating...' : 'Creating...'}
                           </>
                        ) : (
                           <>{isEditMode ? 'Update' : 'Create'} Gallery Item</>
                        )}
                     </Button>
                  </div>
               </form>
            </DialogContent>
         </Dialog>
      </>
   );
};

export default GalleryFormDialog;
