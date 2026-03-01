/**
 * Transforms a Cloudinary URL by inserting image optimization parameters
 * @param {string} url - The Cloudinary image URL
 * @param {string} transformations - Transformation parameters to insert (default: optimized for tables)
 * @returns {string} - Optimized Cloudinary URL
 */
export const getOptimizedImageUrl = (url, transformations = 'q_auto:eco,f_auto,w_600') => {
   if (!url) return url;

   // Check if it's a Cloudinary URL
   if (!url.includes('cloudinary.com')) return url;

   // Find the /upload/ portion in the URL
   const uploadIndex = url.indexOf('/upload/');
   if (uploadIndex === -1) return url;

   // Insert transformation parameters after /upload/
   const beforeUpload = url.substring(0, uploadIndex + 8); // includes /upload/
   const afterUpload = url.substring(uploadIndex + 8);

   return `${beforeUpload}${transformations}/${afterUpload}`;
};

/**
 * Optimizes gallery items for table display
 * @param {Array} items - Array of gallery items
 * @returns {Array} - Gallery items with optimized image URLs
 */
export const optimizeGalleryItemsForTable = (items) => {
   if (!items || !Array.isArray(items)) return items;

   return items.map(item => ({
      ...item,
      image: getOptimizedImageUrl(item.image)
   }));
};
