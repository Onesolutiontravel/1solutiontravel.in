import React, { useState, useRef, useCallback } from 'react';
import { Upload, X, CheckCircle2, AlertCircle, Image as ImageIcon, Loader2, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { uploadMultipleImages, createThumbnailPreview, formatFileSize } from '@/services/cloudinary.service';
import { validateImageFile } from '@/config/cloudinary';
import { adminDeleteCloudinaryImage } from '@/services/admin';

/**
 * File Upload Status Constants
 */
const UPLOAD_STATUS = {
   IDLE: 'idle',
   PENDING: 'pending',
   UPLOADING: 'uploading',
   COMPLETED: 'completed',
   FAILED: 'failed',
};

/**
 * CloudinaryImageUpload Component
 * Handles multiple image uploads to Cloudinary with queue management
 * 
 * @param {Array<string>} existingImages - Array of existing image URLs (for edit mode)
 * @param {Function} onUploadComplete - Callback with array of all image URLs
 * @param {Number} maxImages - Maximum number of images allowed (default: 20)
 * @param {Boolean} disabled - Disable upload functionality
 */
const CloudinaryImageUpload = ({
   existingImages = [],
   onUploadComplete,
   maxImages = 20,
   disabled = false,
}) => {
   const fileInputRef = useRef(null);
   const [uploadQueue, setUploadQueue] = useState([]);
   const [uploadedUrls, setUploadedUrls] = useState(existingImages);
   const [isDragging, setIsDragging] = useState(false);
   const [deletingImages, setDeletingImages] = useState(new Set());

   /**
    * Calculate overall upload statistics
    */
   const uploadStats = {
      total: uploadQueue.length,
      completed: uploadQueue.filter(item => item.status === UPLOAD_STATUS.COMPLETED).length,
      failed: uploadQueue.filter(item => item.status === UPLOAD_STATUS.FAILED).length,
      inProgress: uploadQueue.filter(item =>
         item.status === UPLOAD_STATUS.UPLOADING ||
         item.status === UPLOAD_STATUS.PENDING
      ).length,
   };

   const totalImages = uploadedUrls.length + uploadStats.inProgress;

   /**
    * Start uploading files from queue
    */
   const startUpload = useCallback(async (filesToUpload) => {
      const files = filesToUpload.map(item => item.file);
      const fileIds = filesToUpload.map(item => item.id);

      try {
         const results = await uploadMultipleImages(
            files,
            // Progress callback
            (fileIndex, progress) => {
               const fileId = fileIds[fileIndex];
               setUploadQueue(prev => prev.map(item =>
                  item.id === fileId
                     ? { ...item, status: UPLOAD_STATUS.UPLOADING, progress }
                     : item
               ));
            },
            // File complete callback
            (fileIndex, result, error) => {
               const fileId = fileIds[fileIndex];

               if (error) {
                  setUploadQueue(prev => prev.map(item =>
                     item.id === fileId
                        ? { ...item, status: UPLOAD_STATUS.FAILED, error: error.message }
                        : item
                  ));
               } else {
                  setUploadQueue(prev => prev.map(item =>
                     item.id === fileId
                        ? { ...item, status: UPLOAD_STATUS.COMPLETED, progress: 100, url: result.url }
                        : item
                  ));

                  // Add to uploaded URLs
                  setUploadedUrls(prev => {
                     const newUrls = [...prev, result.url];
                     onUploadComplete?.(newUrls);
                     return newUrls;
                  });
               }
            }
         );

         // Show summary toast
         if (results.successful.length > 0) {
            toast.success(`Successfully uploaded ${results.successful.length} image(s)`);
         }

         if (results.failed.length > 0) {
            toast.error(`Failed to upload ${results.failed.length} image(s)`);
         }
      } catch (error) {
         console.error('Upload error:', error);
         toast.error('Upload failed. Please try again.');
      }
   }, [onUploadComplete]);

   /**
    * Handle file selection
    */
   const handleFileSelect = useCallback(async (files) => {
      if (disabled) return;

      const fileArray = Array.from(files);

      // Check max images limit - use current state
      const currentTotal = uploadedUrls.length + uploadQueue.filter(item =>
         item.status === UPLOAD_STATUS.UPLOADING ||
         item.status === UPLOAD_STATUS.PENDING ||
         item.status === UPLOAD_STATUS.COMPLETED
      ).length;

      if (currentTotal + fileArray.length > maxImages) {
         toast.error(`Maximum ${maxImages} images allowed. You can upload ${maxImages - currentTotal} more.`);
         return;
      }

      // Validate files and create queue items
      const validFiles = [];
      for (const file of fileArray) {
         const validation = validateImageFile(file);
         if (!validation.valid) {
            toast.error(`${file.name}: ${validation.error}`);
            continue;
         }

         // Create thumbnail preview
         try {
            const preview = await createThumbnailPreview(file);
            validFiles.push({
               id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
               file,
               fileName: file.name,
               fileSize: formatFileSize(file.size),
               preview,
               status: UPLOAD_STATUS.PENDING,
               progress: 0,
               url: null,
               error: null,
               retries: 0,
            });
         } catch (error) {
            toast.error(`Failed to preview ${file.name}`);
         }
      }

      if (validFiles.length === 0) {
         return;
      }

      // Add to queue
      setUploadQueue(prev => {
         const newQueue = [...prev, ...validFiles];
         // Start upload after state update using setTimeout
         Promise.resolve().then(() => startUpload(validFiles));
         return newQueue;
      });
   }, [disabled, uploadedUrls.length, uploadQueue, maxImages, startUpload]);



   /**
    * Retry failed upload
    */
   const retryUpload = (item) => {
      if (item.status !== UPLOAD_STATUS.FAILED) return;

      setUploadQueue(prev => prev.map(queueItem =>
         queueItem.id === item.id
            ? { ...queueItem, status: UPLOAD_STATUS.PENDING, progress: 0, error: null, retries: queueItem.retries + 1 }
            : queueItem
      ));

      startUpload([{ ...item, status: UPLOAD_STATUS.PENDING }]);
   };

   /**
    * Remove item from queue
    */
   const removeFromQueue = (itemId) => {
      setUploadQueue(prev => prev.filter(item => item.id !== itemId));
   };

   /**
    * Remove uploaded image and delete from Cloudinary
    */
   const removeUploadedImage = async (index) => {
      const imageUrl = uploadedUrls[index];

      // Optimistic UI update
      setUploadedUrls(prev => {
         const newUrls = prev.filter((_, i) => i !== index);
         onUploadComplete?.(newUrls);
         return newUrls;
      });

      // Track deleting state
      setDeletingImages(prev => new Set(prev).add(imageUrl));

      try {
         // Delete from Cloudinary
         await adminDeleteCloudinaryImage(imageUrl);
         toast.success('Image removed and deleted from Cloudinary');
      } catch (error) {
         console.error('Failed to delete image from Cloudinary:', error);
         // Still show success since image was removed from UI
         // The user can continue, but log the error for debugging
         toast.warning('Image removed from gallery, but failed to delete from Cloudinary');
      } finally {
         setDeletingImages(prev => {
            const newSet = new Set(prev);
            newSet.delete(imageUrl);
            return newSet;
         });
      }
   };

   /**
    * Clear completed/failed items from queue
    */
   const clearQueue = () => {
      setUploadQueue(prev => prev.filter(item =>
         item.status === UPLOAD_STATUS.UPLOADING ||
         item.status === UPLOAD_STATUS.PENDING
      ));
   };

   /**
    * Drag and drop handlers
    */
   const handleDragEnter = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) setIsDragging(true);
   };

   const handleDragLeave = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
   };

   const handleDragOver = (e) => {
      e.preventDefault();
      e.stopPropagation();
   };

   const handleDrop = (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (disabled) return;

      const files = e.dataTransfer.files;
      if (files?.length > 0) {
         handleFileSelect(files);
      }
   };

   /**
    * File input change handler
    */
   const handleInputChange = (e) => {
      const files = e.target.files;
      if (files?.length > 0) {
         handleFileSelect(files);
      }
      // Reset input
      e.target.value = '';
   };

   /**
    * Open file picker
    */
   const openFilePicker = () => {
      if (!disabled) {
         fileInputRef.current?.click();
      }
   };

   return (
      <div className="space-y-4">
         {/* Upload Zone */}
         <div
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={openFilePicker}
            className={`
               relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
               transition-all duration-200
               ${isDragging
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
               }
               ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
         >
            <input
               ref={fileInputRef}
               type="file"
               accept=".jpg,.jpeg,.png,.webp,.gif"
               multiple
               onChange={handleInputChange}
               disabled={disabled}
               className="hidden"
            />

            <div className="flex flex-col items-center gap-3">
               <div className={`p-3 rounded-full ${isDragging ? 'bg-blue-100 dark:bg-blue-800' : 'bg-gray-100 dark:bg-gray-800'}`}>
                  <Upload className={`h-8 w-8 ${isDragging ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'}`} />
               </div>

               <div>
                  <p className="text-base font-medium text-gray-900 dark:text-white">
                     {isDragging ? 'Drop images here' : 'Click to upload or drag and drop'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                     JPG, PNG, WEBP, GIF up to 10MB each
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                     {uploadedUrls.length} / {maxImages} images uploaded
                  </p>
               </div>

               {!disabled && totalImages < maxImages && (
                  <Button
                     type="button"
                     variant="outline"
                     size="sm"
                     onClick={(e) => {
                        e.stopPropagation();
                        openFilePicker();
                     }}
                  >
                     <ImageIcon className="h-4 w-4 mr-2" />
                     Select Images
                  </Button>
               )}
            </div>
         </div>

         {/* Upload Queue */}
         {uploadQueue.length > 0 && (
            <div className="border rounded-lg p-4 space-y-3 bg-gray-50 dark:bg-gray-900/50">
               <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                     Upload Queue ({uploadStats.completed} / {uploadStats.total} completed)
                  </h4>
                  <Button
                     type="button"
                     variant="ghost"
                     size="sm"
                     onClick={clearQueue}
                     disabled={uploadStats.inProgress > 0}
                  >
                     Clear Completed
                  </Button>
               </div>

               <div className="space-y-2 max-h-60 overflow-y-auto">
                  {uploadQueue.map((item) => (
                     <div
                        key={item.id}
                        className="flex items-center gap-3 p-2 bg-white dark:bg-gray-800 rounded border border-gray-200 dark:border-gray-700"
                     >
                        {/* Thumbnail */}
                        <div className="relative w-12 h-12 flex-shrink-0 rounded overflow-hidden bg-gray-100 dark:bg-gray-700">
                           <img
                              src={item.preview}
                              alt={item.fileName}
                              className="w-full h-full object-cover"
                           />
                           {item.status === UPLOAD_STATUS.UPLOADING && (
                              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                 <Loader2 className="h-4 w-4 text-white animate-spin" />
                              </div>
                           )}
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                           <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                              {item.fileName}
                           </p>
                           <p className="text-xs text-gray-500 dark:text-gray-400">
                              {item.fileSize}
                           </p>

                           {/* Progress Bar */}
                           {item.status === UPLOAD_STATUS.UPLOADING && (
                              <div className="mt-1 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                                 <div
                                    className="bg-blue-600 h-1.5 rounded-full transition-all duration-300"
                                    style={{ width: `${item.progress}%` }}
                                 />
                              </div>
                           )}

                           {/* Error Message */}
                           {item.error && (
                              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                 {item.error}
                              </p>
                           )}
                        </div>

                        {/* Status Icon */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                           {item.status === UPLOAD_STATUS.PENDING && (
                              <div className="text-gray-400">
                                 <Loader2 className="h-4 w-4 animate-spin" />
                              </div>
                           )}
                           {item.status === UPLOAD_STATUS.UPLOADING && (
                              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                                 {item.progress}%
                              </span>
                           )}
                           {item.status === UPLOAD_STATUS.COMPLETED && (
                              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                           )}
                           {item.status === UPLOAD_STATUS.FAILED && (
                              <>
                                 <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                                 <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => retryUpload(item)}
                                    className="text-xs"
                                 >
                                    Retry
                                 </Button>
                              </>
                           )}

                           {/* Remove Button */}
                           {(item.status === UPLOAD_STATUS.COMPLETED || item.status === UPLOAD_STATUS.FAILED) && (
                              <Button
                                 type="button"
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => removeFromQueue(item.id)}
                              >
                                 <X className="h-4 w-4" />
                              </Button>
                           )}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         )}

         {/* Uploaded Images Grid */}
         {uploadedUrls.length > 0 && (
            <div className="border rounded-lg p-4 space-y-3">
               <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                  Uploaded Images ({uploadedUrls.length})
               </h4>

               <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {uploadedUrls.map((url, index) => (
                     <div
                        key={`${url}-${index}`}
                        className="relative group aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                     >
                        <img
                           src={url}
                           alt={`Upload ${index + 1}`}
                           className="w-full h-full object-cover"
                        />

                        {/* Overlay with remove button */}
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                           <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              onClick={() => removeUploadedImage(index)}
                              disabled={disabled || deletingImages.has(url)}
                           >
                              {deletingImages.has(url) ? (
                                 <>
                                    <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                    Deleting...
                                 </>
                              ) : (
                                 <>
                                    <Trash2 className="h-4 w-4 mr-1" />
                                    Remove
                                 </>
                              )}
                           </Button>
                        </div>

                        {/* Image number badge */}
                        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                           #{index + 1}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         )}
      </div>
   );
};

export default CloudinaryImageUpload;
