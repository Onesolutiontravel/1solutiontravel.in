import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

// Validate required environment variables
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
   throw new Error('Missing required Cloudinary environment variables. Please check your .env file.');
}

// Configure Cloudinary - NO HARDCODED FALLBACKS FOR SECURITY
cloudinary.config({
   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
   api_key: process.env.CLOUDINARY_API_KEY,
   api_secret: process.env.CLOUDINARY_API_SECRET,
   secure: true, // Always use HTTPS
});

/**
 * Extract public_id from Cloudinary URL
 * @param {string} url - Full Cloudinary URL
 * @returns {string|null} - Public ID or null if invalid
 */
export const extractPublicId = (url) => {
   try {
      if (!url || typeof url !== 'string') {
         return null;
      }

      // Example URL: https://res.cloudinary.com/dnnvq0dg6/image/upload/v1234567890/samples/image.jpg
      // Public ID: samples/image

      const urlParts = url.split('/upload/');
      if (urlParts.length !== 2) {
         return null;
      }

      let pathAfterUpload = urlParts[1];

      // Remove version number (v1234567890)
      pathAfterUpload = pathAfterUpload.replace(/v\d+\//, '');

      // Remove file extension
      const publicId = pathAfterUpload.replace(/\.[^/.]+$/, '');

      return publicId;
   } catch (error) {
      console.error('Error extracting public_id:', error);
      return null;
   }
};

/**
 * Delete image from Cloudinary by public_id
 * @param {string} publicId - Cloudinary public ID
 * @returns {Promise<Object>} - Deletion result
 */
export const deleteImageFromCloudinary = async (publicId) => {
   try {
      if (!publicId) {
         throw new Error('Public ID is required');
      }

      const result = await cloudinary.uploader.destroy(publicId);

      if (result.result === 'ok') {
         return {
            success: true,
            message: 'Image deleted successfully',
            publicId,
         };
      } else if (result.result === 'not found') {
         return {
            success: false,
            message: 'Image not found in Cloudinary',
            publicId,
         };
      } else {
         return {
            success: false,
            message: 'Failed to delete image',
            result,
         };
      }
   } catch (error) {
      console.error('Cloudinary deletion error:', error);
      throw error;
   }
};

/**
 * Delete multiple images from Cloudinary
 * @param {Array<string>} publicIds - Array of public IDs
 * @returns {Promise<Object>} - Bulk deletion results
 */
export const deleteMultipleImagesFromCloudinary = async (publicIds) => {
   try {
      if (!Array.isArray(publicIds) || publicIds.length === 0) {
         throw new Error('Array of public IDs is required');
      }

      const results = await Promise.allSettled(
         publicIds.map((publicId) => deleteImageFromCloudinary(publicId))
      );

      const successful = results.filter((r) => r.status === 'fulfilled' && r.value.success);
      const failed = results.filter((r) => r.status === 'rejected' || !r.value.success);

      return {
         total: publicIds.length,
         successful: successful.length,
         failed: failed.length,
         results,
      };
   } catch (error) {
      console.error('Bulk cloudinary deletion error:', error);
      throw error;
   }
};

/**
 * Delete image from Cloudinary by URL
 * @param {string} url - Full Cloudinary URL
 * @returns {Promise<Object>} - Deletion result
 */
export const deleteImageByUrl = async (url) => {
   const publicId = extractPublicId(url);

   if (!publicId) {
      throw new Error('Invalid Cloudinary URL - could not extract public_id');
   }

   return await deleteImageFromCloudinary(publicId);
};

export default cloudinary;
