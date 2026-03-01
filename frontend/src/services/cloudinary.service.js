/**
 * Cloudinary Upload Service
 * Handles image upload operations to Cloudinary with queue management and error handling
 */

import { getCloudinaryUploadUrl, cloudinaryConfig, validateImageFile } from '@/config/cloudinary';

/**
 * Upload a single image to Cloudinary
 * @param {File} file - Image file to upload
 * @param {Function} onProgress - Progress callback (0-100)
 * @returns {Promise<Object>} Upload result with URL and metadata
 */
export const uploadImage = async (file, onProgress = null) => {
   // Validate file
   const validation = validateImageFile(file);
   if (!validation.valid) {
      throw new Error(validation.error);
   }

   const formData = new FormData();
   formData.append('file', file);
   formData.append('upload_preset', cloudinaryConfig.uploadPreset);
   formData.append('cloud_name', cloudinaryConfig.cloudName);

   try {
      const xhr = new XMLHttpRequest();
      const uploadUrl = getCloudinaryUploadUrl();

      return new Promise((resolve, reject) => {
         // Track upload progress
         xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable && onProgress) {
               const percentComplete = Math.round((e.loaded / e.total) * 100);
               onProgress(percentComplete);
            }
         });

         // Handle completion
         xhr.addEventListener('load', () => {
            if (xhr.status === 200) {
               const response = JSON.parse(xhr.responseText);
               resolve({
                  url: response.secure_url,
                  publicId: response.public_id,
                  width: response.width,
                  height: response.height,
                  format: response.format,
                  bytes: response.bytes,
                  createdAt: response.created_at,
               });
            } else {
               const errorResponse = JSON.parse(xhr.responseText);
               let errorMessage = errorResponse.error?.message || 'Upload failed';

               // Provide helpful message for common "unsigned upload" error
               if (errorMessage.includes('whitelisted for unsigned')) {
                  errorMessage = 'Upload preset must be set to "Unsigned" mode. Go to Cloudinary Console > Settings > Upload > ml_default preset and change Signing Mode to "Unsigned".';
               }

               reject(new Error(errorMessage));
            }
         });

         // Handle errors
         xhr.addEventListener('error', () => {
            reject(new Error('Network error during upload'));
         });

         xhr.addEventListener('abort', () => {
            reject(new Error('Upload cancelled'));
         });

         // Send request
         xhr.open('POST', uploadUrl);
         xhr.send(formData);
      });
   } catch (error) {
      console.error('Upload error:', error);
      throw error;
   }
};

/**
 * Upload multiple images with queue management
 * @param {Array<File>} files - Array of image files
 * @param {Function} onProgress - Progress callback for individual file (fileIndex, progress)
 * @param {Function} onFileComplete - Callback when file completes (fileIndex, result, error)
 * @param {Number} concurrency - Number of concurrent uploads (default: 3)
 * @returns {Promise<Object>} Results object with successful and failed uploads
 */
export const uploadMultipleImages = async (
   files,
   onProgress = null,
   onFileComplete = null,
   concurrency = 3
) => {
   const results = {
      successful: [],
      failed: [],
      total: files.length,
   };

   // Create upload queue
   const queue = files.map((file, index) => ({ file, index }));
   const inProgress = new Set();

   /**
    * Process a single file from the queue
    */
   const processFile = async (item) => {
      const { file, index } = item;
      const maxRetries = 3;
      let attempts = 0;

      while (attempts < maxRetries) {
         try {
            const result = await uploadImage(file, (progress) => {
               if (onProgress) {
                  onProgress(index, progress);
               }
            });

            results.successful.push({
               index,
               file,
               result,
            });

            if (onFileComplete) {
               onFileComplete(index, result, null);
            }

            return result;
         } catch (error) {
            attempts++;

            if (attempts >= maxRetries) {
               // Max retries reached, mark as failed
               results.failed.push({
                  index,
                  file,
                  error: error.message,
               });

               if (onFileComplete) {
                  onFileComplete(index, null, error);
               }

               throw error;
            }

            // Wait before retry (exponential backoff)
            await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
         }
      }
   };

   /**
    * Process queue with concurrency limit
    */
   const processQueue = async () => {
      while (queue.length > 0 || inProgress.size > 0) {
         // Start new uploads up to concurrency limit
         while (queue.length > 0 && inProgress.size < concurrency) {
            const item = queue.shift();
            const promise = processFile(item)
               .catch(() => { }) // Errors already handled in processFile
               .finally(() => {
                  inProgress.delete(promise);
               });

            inProgress.add(promise);
         }

         // Wait for at least one upload to complete
         if (inProgress.size > 0) {
            await Promise.race(inProgress);
         }
      }
   };

   await processQueue();

   return results;
};

/**
 * Delete an image from Cloudinary (requires backend signature)
 * Note: This is a placeholder - actual deletion requires backend API
 * @param {string} publicId - Cloudinary public ID
 */
export const deleteImage = async (publicId) => {
   // Cloudinary deletion requires a signature from backend
   // This would need to be implemented as a backend API endpoint
   console.warn('Image deletion requires backend implementation');
   throw new Error('Image deletion not implemented - requires backend API');
};

/**
 * Create thumbnail preview from File object
 * @param {File} file - Image file
 * @returns {Promise<string>} Data URL of thumbnail
 */
export const createThumbnailPreview = (file) => {
   return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
         resolve(e.target.result);
      };

      reader.onerror = (error) => {
         reject(error);
      };

      reader.readAsDataURL(file);
   });
};

/**
 * Format file size for display
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted size string
 */
export const formatFileSize = (bytes) => {
   if (bytes === 0) return '0 Bytes';

   const k = 1024;
   const sizes = ['Bytes', 'KB', 'MB', 'GB'];
   const i = Math.floor(Math.log(bytes) / Math.log(k));

   return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
};

export default {
   uploadImage,
   uploadMultipleImages,
   deleteImage,
   createThumbnailPreview,
   formatFileSize,
};
