/**
 * Cloudinary Configuration
 * Provides configuration for Cloudinary SDK and upload operations
 * 
 * SECURITY NOTE: Only cloud name and upload preset are exposed to frontend.
 * API key and secret are NEVER exposed to the browser (handled by backend).
 */

// Validate required environment variables
if (!import.meta.env.VITE_CLOUDINARY_CLOUD_NAME) {
   console.error('Missing VITE_CLOUDINARY_CLOUD_NAME in environment variables');
}

if (!import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET) {
   console.error('Missing VITE_CLOUDINARY_UPLOAD_PRESET in environment variables');
}

export const cloudinaryConfig = {
   cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
   uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
   // NOTE: API key is NOT needed for unsigned uploads
   // API secret should NEVER be in frontend code
};

/**
 * Get Cloudinary upload URL
 */
export const getCloudinaryUploadUrl = () => {
   return `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`;
};

/**
 * Get Cloudinary image transformation URL
 * @param {string} publicId - Cloudinary public ID
 * @param {Object} options - Transformation options (width, height, crop, quality, etc.)
 */
export const getTransformedImageUrl = (publicId, options = {}) => {
   const {
      width,
      height,
      crop = 'fill',
      quality = 'auto',
      format = 'auto',
   } = options;

   let transformations = [];

   if (width) transformations.push(`w_${width}`);
   if (height) transformations.push(`h_${height}`);
   if (crop) transformations.push(`c_${crop}`);
   if (quality) transformations.push(`q_${quality}`);
   if (format) transformations.push(`f_${format}`);

   const transformString = transformations.join(',');

   return `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/image/upload/${transformString}/${publicId}`;
};

/**
 * Validate file before upload
 * @param {File} file - File to validate
 * @returns {Object} - { valid: boolean, error: string }
 */
export const validateImageFile = (file) => {
   const maxSize = 10 * 1024 * 1024; // 10MB
   const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];

   if (!file) {
      return { valid: false, error: 'No file provided' };
   }

   if (!allowedTypes.includes(file.type)) {
      return {
         valid: false,
         error: `Invalid file type. Allowed types: ${allowedTypes.map(t => t.split('/')[1]).join(', ')}`
      };
   }

   if (file.size > maxSize) {
      return {
         valid: false,
         error: `File size exceeds 10MB. Current size: ${(file.size / 1024 / 1024).toFixed(2)}MB`
      };
   }

   return { valid: true, error: null };
};

export default cloudinaryConfig;
