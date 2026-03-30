import React, { useState, useEffect } from 'react';
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { adminCreatePackage, adminUpdatePackage, adminBulkDeleteCloudinaryImages } from '@/services/admin';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';
import CloudinaryImageUpload from '@/components/admin/CloudinaryImageUpload';

/**
 * PackageFormDialog - Reusable dialog component for creating and updating packages
 * 
 * @param {boolean} open - Controls dialog visibility
 * @param {function} onClose - Callback when dialog closes
 * @param {object|null} packageData - Package data for editing (null for create mode)
 * @param {function} onSuccess - Callback after successful create/update
 */
const PackageFormDialog = ({ open, onClose, packageData = null, onSuccess, totalPackages = 0 }) => {
   const isEditMode = !!packageData;
   const maxEditableSequence = Math.max(totalPackages, Number(packageData?.sequence || 0));

   // Form state
   const [formData, setFormData] = useState({
      title: '',
      category: '',
      sequence: '',
      duration: '',
      startingPrice: '',
      description: '',
   });

   // Dynamic fields for highlights
   const [highlights, setHighlights] = useState(['']);
   const [uploadedImages, setUploadedImages] = useState([]);
   const [initialImages, setInitialImages] = useState([]);

   const [loading, setLoading] = useState(false);
   const [errors, setErrors] = useState({});
   const [showCloseConfirm, setShowCloseConfirm] = useState(false);

   // Reset form when dialog opens/closes or packageData changes
   useEffect(() => {
      if (open) {
         if (packageData) {
            // Edit mode - populate form with existing data
            setFormData({
               title: packageData.title || '',
               category: packageData.category || '',
               sequence: packageData.sequence || '',
               duration: packageData.duration || '',
               startingPrice: packageData.startingPrice || '',
               description: packageData.description || '',
            });

            // Handle highlights array
            if (Array.isArray(packageData.highlights) && packageData.highlights.length > 0) {
               setHighlights(packageData.highlights);
            } else if (typeof packageData.highlights === 'string' && packageData.highlights) {
               setHighlights(packageData.highlights.split(',').map(item => item.trim()));
            } else {
               setHighlights(['']);
            }

            // Handle images array
            const existingImages = packageData.images && Array.isArray(packageData.images) ? packageData.images : [];
            setUploadedImages(existingImages);
            setInitialImages(existingImages); // Track initial state
         } else {
            // Create mode - reset form
            resetForm();
         }
         setErrors({});
      }
   }, [open, packageData]);

   const resetForm = () => {
      setFormData({
         title: '',
         category: '',
         sequence: '',
         duration: '',
         startingPrice: '',
         description: '',
      });
      setHighlights(['']);
      setUploadedImages([]);
      setInitialImages([]);
   };

   // Check if there are unsaved images (newly added since opening)
   const hasUnsavedImages = () => {
      return uploadedImages.length > initialImages.length;
   };

   // Get newly uploaded images that aren't in the original set
   const getNewImages = () => {
      return uploadedImages.filter(img => !initialImages.includes(img));
   };

   // Check if form has been modified
   const isFormDirty = () => {
      if (!isEditMode) {
         return !!(formData.title.trim() || formData.description.trim());
      }
      return (
         formData.title !== (packageData?.title || '') ||
         formData.description !== (packageData?.description || '') ||
         formData.category !== (packageData?.category || '') ||
         String(formData.sequence) !== String(packageData?.sequence || '') ||
         formData.duration !== (packageData?.duration || '') ||
         String(formData.startingPrice) !== String(packageData?.startingPrice || '')
      );
   };

   // Warn user before page refresh/tab close if there are unsaved changes
   useEffect(() => {
      if (!open) return;
      const handleBeforeUnload = (e) => {
         const newImages = uploadedImages.filter(img => !initialImages.includes(img));
         const hasFormContent = !isEditMode
            ? !!(formData.title.trim() || formData.description.trim())
            : (formData.title !== (packageData?.title || '') || formData.description !== (packageData?.description || ''));
         if (newImages.length > 0 || hasFormContent) {
            e.preventDefault();
            e.returnValue = '';
         }
      };
      window.addEventListener('beforeunload', handleBeforeUnload);
      return () => window.removeEventListener('beforeunload', handleBeforeUnload);
   }, [open, uploadedImages, initialImages, formData, isEditMode, packageData]);

   // Handle dialog open/close state
   const handleOpenChange = (newOpen) => {
      if (newOpen) return;

      const newImages = getNewImages();
      if ((newImages.length > 0 || isFormDirty()) && !loading) {
         setShowCloseConfirm(true);
         return;
      }

      resetForm();
      onClose();
   };

   // Cleanup uploaded images from Cloudinary and close dialog
   const cleanupAndClose = async () => {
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
      resetForm();
      onClose();
   };

   // Handle input change
   const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setFormData(prev => ({
         ...prev,
         [name]: type === 'checkbox' ? checked : value
      }));
      // Clear error for this field
      if (errors[name]) {
         setErrors(prev => ({ ...prev, [name]: '' }));
      }
   };

   // Handle highlights change
   const handleHighlightChange = (index, value) => {
      const newHighlights = [...highlights];
      newHighlights[index] = value;
      setHighlights(newHighlights);
   };

   // Add new highlight field
   const addHighlight = () => {
      setHighlights([...highlights, '']);
   };

   // Remove highlight field
   const removeHighlight = (index) => {
      if (highlights.length > 1) {
         const newHighlights = highlights.filter((_, i) => i !== index);
         setHighlights(newHighlights);
      }
   };

   // Handle upload complete
   const handleUploadComplete = (urls) => {
      setUploadedImages(urls);
   };

   // Validate form
   const validateForm = () => {
      const newErrors = {};

      if (!formData.title.trim()) {
         newErrors.title = 'Title is required';
      }

      if (!formData.description.trim()) {
         newErrors.description = 'Description is required';
      }

      if (isEditMode && formData.sequence !== '' && formData.sequence !== null) {
         const parsedSequence = Number(formData.sequence);

         if (!Number.isInteger(parsedSequence) || parsedSequence < 1) {
            newErrors.sequence = 'Sequence must be a positive integer greater than or equal to 1';
         } else if (maxEditableSequence > 0 && parsedSequence > maxEditableSequence) {
            newErrors.sequence = `Sequence cannot exceed ${maxEditableSequence}`;
         }
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
   };

   // Handle form submission
   const handleSubmit = async (e) => {
      e.preventDefault();

      if (!validateForm()) {
         // Don't show toast, let inline errors guide the user
         return;
      }

      setLoading(true);

      try {
         // Prepare data for API
         const apiData = {
            title: formData.title?.trim() || '',
            description: formData.description?.trim() || '',
         };

         // Add optional fields only if they have values
         if (formData.category?.trim()) {
            apiData.category = formData.category.trim();
         }

         if (isEditMode && formData.sequence !== '' && formData.sequence !== null) {
            const parsedSequence = Number(formData.sequence);
            const currentSequence = Number(packageData?.sequence);

            if (Number.isInteger(parsedSequence) && parsedSequence !== currentSequence) {
               apiData.sequence = parsedSequence;
            }
         }

         if (formData.duration?.trim()) {
            apiData.duration = formData.duration.trim();
         }

         // Always include startingPrice, default to 0 if empty
         apiData.startingPrice = formData.startingPrice ? Number(formData.startingPrice) : 0;

         // Process highlights - filter out empty values
         const validHighlights = highlights
            .map(item => item.trim())
            .filter(item => item);
         if (validHighlights.length > 0) {
            apiData.highlights = validHighlights;
         }

         // Use uploaded images
         if (uploadedImages.length > 0) {
            apiData.images = uploadedImages;
         }

         let response;
         if (isEditMode) {
            // Update existing package
            response = await adminUpdatePackage(packageData._id, apiData);
            toast.success(response?.message || 'Package updated successfully');
         } else {
            // Create new package
            response = await adminCreatePackage(apiData);
            toast.success(response?.message || 'Package created successfully');
         }

         // Call success callback to refresh packages list
         if (onSuccess) {
            onSuccess(response);
         }

         // Reset form and close dialog
         resetForm();
         onClose();
      } catch (error) {
         console.error('Error saving package:', error);

         // Extract error information from response
         const errorData = error.response?.data;
         let errorMessage = '';
         const newErrors = {};

         // Use message from backend, fall back to generic message
         if (errorData?.message) {
            errorMessage = errorData.message;
         } else if (error.message) {
            errorMessage = error.message;
         } else {
            errorMessage = `Failed to ${isEditMode ? 'update' : 'create'} package`;
         }

         // Handle validation errors from backend
         if (errorData?.validationErrors && Array.isArray(errorData.validationErrors)) {
            errorData.validationErrors.forEach((validationErr) => {
               // Parse validation error message to extract field name
               if (validationErr.toLowerCase().includes('title')) {
                  newErrors.title = validationErr;
               } else if (validationErr.toLowerCase().includes('description')) {
                  newErrors.description = validationErr;
               } else if (validationErr.toLowerCase().includes('sequence')) {
                  newErrors.sequence = validationErr;
               }
            });

            // Set form errors
            if (Object.keys(newErrors).length > 0) {
               setErrors(newErrors);
            }
         }

         if (errorData?.code && String(errorData.code).toLowerCase().includes('sequence')) {
            setErrors(prev => ({
               ...prev,
               sequence: errorData?.message || 'Failed to update sequence',
            }));
         }

         // Display error message - only show toast once with main message
         if (errorMessage) {
            toast.error(errorMessage);
         }
      } finally {
         setLoading(false);
      }
   };

   return (
      <>
         {/* Close confirmation dialog */}
         <Dialog open={showCloseConfirm} onOpenChange={setShowCloseConfirm}>
            <DialogContent className="max-w-md">
               <DialogHeader>
                  <DialogTitle>Unsaved Changes</DialogTitle>
                  <DialogDescription>
                     You have unsaved changes. If you close now, any newly uploaded images will be permanently deleted from storage.
                  </DialogDescription>
               </DialogHeader>
               <div className="flex gap-3 justify-end pt-2">
                  <Button variant="outline" onClick={() => setShowCloseConfirm(false)}>
                     Continue Editing
                  </Button>
                  <Button variant="destructive" onClick={cleanupAndClose}>
                     Discard Changes
                  </Button>
               </div>
            </DialogContent>
         </Dialog>

         <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
               <DialogHeader>
                  <DialogTitle>
                     {isEditMode ? 'Edit Package' : 'Create New Package'}
                  </DialogTitle>
                  <DialogDescription>
                     {isEditMode
                        ? 'Update the package details below'
                        : 'Fill in the details to create a new tour package'
                     }
                  </DialogDescription>
               </DialogHeader>

               <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Unsaved Images Warning */}
                  {hasUnsavedImages() && (
                     <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-md p-3 flex items-start gap-3">
                        <div className="text-amber-600 dark:text-amber-400 text-lg flex-shrink-0">⚠️</div>
                        <div>
                           <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
                              Unsaved images detected
                           </p>
                           <p className="text-xs text-amber-800 dark:text-amber-200 mt-1">
                              Submit the form to save these images, or remove them before closing.
                           </p>
                        </div>
                     </div>
                  )}

                  {/* Title */}
                  <div className="space-y-2">
                     <Label htmlFor="title">
                        Title <span className="text-red-500">*</span>
                     </Label>
                     <Input
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g., Golden Triangle Tour"
                        className={errors.title ? 'border-red-500 focus:ring-red-500' : ''}
                        aria-invalid={!!errors.title}
                        aria-describedby={errors.title ? 'title-error' : undefined}
                     />
                     {errors.title && (
                        <p id="title-error" className="text-sm text-red-600 font-medium flex items-center gap-1">
                           <span>⚠</span> {errors.title}
                        </p>
                     )}
                  </div>

                  {/* Category */}
                  <div className="space-y-2">
                     <Label htmlFor="category">
                        Category
                     </Label>
                     <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     >
                        <option value="">Select a category</option>
                        <option value="Adventure">Adventure</option>
                        <option value="Beach">Beach</option>
                        <option value="Honeymoon">Honeymoon</option>
                        <option value="Family">Family</option>
                        <option value="Wildlife">Wildlife</option>
                        <option value="Cultural">Cultural</option>
                        <option value="Pilgrimage">Pilgrimage</option>
                        <option value="Hill Station">Hill Station</option>
                        <option value="International">International</option>
                        <option value="Domestic">Domestic</option>
                        <option value="Other">Other</option>
                     </select>
                  </div>

                  {/* Duration and Price */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     {isEditMode && (
                        <div className="space-y-2 sm:col-span-2">
                           <Label htmlFor="sequence">
                              Display Sequence
                           </Label>
                           <Input
                              id="sequence"
                              name="sequence"
                              type="number"
                              min={1}
                              max={maxEditableSequence || undefined}
                              value={formData.sequence}
                              onChange={handleChange}
                              placeholder="e.g., 2"
                              className={errors.sequence ? 'border-red-500 focus:ring-red-500' : ''}
                              aria-invalid={!!errors.sequence}
                              aria-describedby={errors.sequence ? 'sequence-error' : 'sequence-help'}
                           />
                           {errors.sequence ? (
                              <p id="sequence-error" className="text-sm text-red-600 font-medium flex items-center gap-1">
                                 <span>!</span> {errors.sequence}
                              </p>
                           ) : (
                              <p id="sequence-help" className="text-xs text-gray-500">
                                 1 is top priority. Updating sequence swaps with the package currently at that position.
                                 {maxEditableSequence > 0 ? ` Max: ${maxEditableSequence}.` : ''}
                              </p>
                           )}
                        </div>
                     )}

                     <div className="space-y-2">
                        <Label htmlFor="duration">
                           Duration
                        </Label>
                        <Input
                           id="duration"
                           name="duration"
                           value={formData.duration}
                           onChange={handleChange}
                           placeholder="e.g., 5 Days 4 Nights"
                        />
                     </div>

                     <div className="space-y-2">
                        <Label htmlFor="startingPrice">
                           Starting Price (₹)
                        </Label>
                        <Input
                           id="startingPrice"
                           name="startingPrice"
                           type="number"
                           value={formData.startingPrice}
                           onChange={handleChange}
                           placeholder="e.g., 25000"
                        />
                     </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                     <Label htmlFor="description">
                        Description <span className="text-red-500">*</span>
                     </Label>
                     <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Brief description of the package..."
                        rows={3}
                        className={`w-full px-3 py-2 border rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.description ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-gray-600'
                           }`}
                        aria-invalid={!!errors.description}
                        aria-describedby={errors.description ? 'description-error' : undefined}
                     />
                     {errors.description && (
                        <p id="description-error" className="text-sm text-red-600 font-medium flex items-center gap-1">
                           <span>⚠</span> {errors.description}
                        </p>
                     )}
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2">
                     <Label>
                        Highlights
                        <span className="ml-2 text-xs text-gray-500">(add multiple highlights)</span>
                     </Label>
                     <div className="space-y-2">
                        {highlights.map((highlight, index) => (
                           <div key={index} className="flex gap-2">
                              <Input
                                 value={highlight}
                                 onChange={(e) => handleHighlightChange(index, e.target.value)}
                                 placeholder={`Highlight ${index + 1}`}
                                 className="flex-1"
                              />
                              <Button
                                 type="button"
                                 variant="outline"
                                 size="icon"
                                 onClick={() => removeHighlight(index)}
                                 disabled={highlights.length === 1}
                                 className="shrink-0"
                              >
                                 <X className="h-4 w-4" />
                              </Button>
                           </div>
                        ))}
                        <Button
                           type="button"
                           variant="outline"
                           size="sm"
                           onClick={addHighlight}
                           className="w-full"
                        >
                           <Plus className="h-4 w-4 mr-2" />
                           Add Highlight
                        </Button>
                     </div>
                  </div>

                  {/* Images */}
                  <div className="space-y-2">
                     <Label>
                        Package Images
                        <span className="ml-2 text-xs text-gray-500">(upload multiple images)</span>
                     </Label>
                     <CloudinaryImageUpload
                        existingImages={uploadedImages}
                        onUploadComplete={handleUploadComplete}
                        maxImages={15}
                        disabled={loading}
                     />
                  </div>

                  {/* Form Actions */}
                  <DialogFooter className="gap-2 sm:gap-0">
                     <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleOpenChange(false)}
                        disabled={loading}
                     >
                        Cancel
                     </Button>
                     <Button type="submit" disabled={loading}>
                        {loading ? (
                           <>
                              <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              {isEditMode ? 'Updating...' : 'Creating...'}
                           </>
                        ) : (
                           isEditMode ? 'Update Package' : 'Create Package'
                        )}
                     </Button>
                  </DialogFooter>
               </form>
            </DialogContent>
         </Dialog>
      </>
   );
};

export default PackageFormDialog;
