import Gallery from '../models/gallery.model.js';
import { deleteImageByUrl, deleteMultipleImagesFromCloudinary, extractPublicId, deleteImageFromCloudinary } from '../config/cloudinary.js';

// @desc    Get all gallery items with pagination and filters (Public)
// @route   GET /api/gallery
// @access  Public
export const getAllGalleryItems = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 12,
         category,
         search,
         sortBy = 'createdAt',
         order = 'desc',
         batch,
      } = req.query;

      // Build query
      const query = { isActive: true };

      // Category filter
      if (category && category !== 'All') {
         query.category = category;
      }

      // Batch filter
      if (batch) {
         query.batch = batch;
      }

      // Search filter - searches in title, location, and description
      if (search) {
         query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { tags: { $in: [new RegExp(search, 'i')] } },
         ];
      }

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Sort object
      const sortOrder = order === 'desc' ? -1 : 1;
      const sort = { [sortBy]: sortOrder };

      // Execute query
      const [items, total] = await Promise.all([
         Gallery.find(query)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit))
            .select('-__v'),
         Gallery.countDocuments(query),
      ]);

      // Calculate total pages
      const totalPages = Math.ceil(total / parseInt(limit));

      res.status(200).json({
         success: true,
         data: items,
         pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalItems: total,
            itemsPerPage: parseInt(limit),
            hasNextPage: parseInt(page) < totalPages,
            hasPrevPage: parseInt(page) > 1,
         },
      });
   } catch (error) {
      console.error('Get all gallery items error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch gallery items',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get single gallery item by ID (Public)
// @route   GET /api/gallery/:id
// @access  Public
export const getGalleryItemById = async (req, res) => {
   try {
      const { id } = req.params;

      const item = await Gallery.findOne({ _id: id, isActive: true }).select('-__v');

      if (!item) {
         return res.status(404).json({
            success: false,
            message: 'Gallery item not found',
         });
      }

      res.status(200).json({
         success: true,
         data: item,
      });
   } catch (error) {
      console.error('Get gallery item by ID error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch gallery item',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all categories (Public)
// @route   GET /api/gallery/categories/list
// @access  Public
export const getGalleryCategories = async (req, res) => {
   try {
      const categories = [
         'All',
         'Adventure',
         'Cultural',
         'Beach',
         'Mountain',
         'Wildlife',
         'Heritage',
         'Spiritual',
         'Nature',
      ];

      // Get count for each category
      const categoryCounts = await Gallery.aggregate([
         { $match: { isActive: true } },
         { $group: { _id: '$category', count: { $sum: 1 } } },
      ]);

      const categoriesWithCount = categories.map((cat) => {
         if (cat === 'All') {
            const totalCount = categoryCounts.reduce((sum, item) => sum + item.count, 0);
            return { name: cat, count: totalCount };
         }
         const found = categoryCounts.find((item) => item._id === cat);
         return { name: cat, count: found ? found.count : 0 };
      });

      res.status(200).json({
         success: true,
         data: categoriesWithCount,
      });
   } catch (error) {
      console.error('Get gallery categories error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch categories',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all batches (Public)
// @route   GET /api/gallery/batches/list
// @access  Public
export const getGalleryBatches = async (req, res) => {
   try {
      const batches = await Gallery.distinct('batch', { isActive: true, batch: { $ne: null } });

      res.status(200).json({
         success: true,
         data: batches,
      });
   } catch (error) {
      console.error('Get gallery batches error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch batches',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// ============================================
// ADMIN CONTROLLERS (Protected Routes)
// ============================================

// @desc    Create new gallery item (Admin)
// @route   POST /api/admin/gallery
// @access  Private (Admin)
export const createGalleryItem = async (req, res) => {
   try {
      const {
         title,
         location,
         date,
         description,
         images,
         category,
         batch,
         clientName,
         tags,
         aspectRatio,
      } = req.body;

      // Validate required fields
      if (!title || !location || !date || !description || !images || !category) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields: title, location, date, description, images, and category',
         });
      }

      // Validate images array
      if (!Array.isArray(images) || images.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'At least one image URL is required',
         });
      }

      // Create separate gallery item for each image
      const galleryItems = [];
      for (const imageUrl of images) {
         // Extract public_id from Cloudinary URL
         const publicId = extractPublicId(imageUrl);

         if (!publicId) {
            console.error(`Failed to extract publicId from URL: ${imageUrl}`);
            continue; // Skip this image if publicId extraction fails
         }

         const galleryItem = await Gallery.create({
            title,
            location,
            date,
            description,
            image: imageUrl,
            publicId: publicId,
            category,
            batch,
            clientName,
            tags: tags || [],
            aspectRatio: aspectRatio || '4/3',
         });
         galleryItems.push(galleryItem);
      }

      res.status(201).json({
         success: true,
         message: `${galleryItems.length} gallery item(s) created successfully`,
         data: galleryItems,
         count: galleryItems.length,
      });
   } catch (error) {
      console.error('Create gallery item error:', error);

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const errors = Object.values(error.errors).map((err) => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to create gallery item',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all gallery items for admin (including inactive)
// @route   GET /api/admin/gallery
// @access  Private (Admin)
export const getAllGalleryItemsAdmin = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 12,
         category,
         search,
         sortBy = 'createdAt',
         order = 'desc',
         batch,
         isActive,
      } = req.query;

      // Build query (no isActive filter unless specified)
      const query = {};

      // Category filter
      if (category && category !== 'All') {
         query.category = category;
      }

      // Batch filter
      if (batch) {
         query.batch = batch;
      }

      // Active status filter
      if (isActive !== undefined) {
         query.isActive = isActive === 'true';
      }

      // Search filter
      if (search) {
         query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { tags: { $in: [new RegExp(search, 'i')] } },
         ];
      }

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Sort object
      const sortOrder = order === 'desc' ? -1 : 1;
      const sort = { [sortBy]: sortOrder };

      // Execute query
      const [items, total] = await Promise.all([
         Gallery.find(query)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit))
            .select('-__v'),
         Gallery.countDocuments(query),
      ]);

      // Calculate total pages
      const totalPages = Math.ceil(total / parseInt(limit));

      res.status(200).json({
         success: true,
         data: items,
         pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalItems: total,
            itemsPerPage: parseInt(limit),
            hasNextPage: parseInt(page) < totalPages,
            hasPrevPage: parseInt(page) > 1,
         },
      });
   } catch (error) {
      console.error('Get all gallery items admin error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch gallery items',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get single gallery item by ID for admin
// @route   GET /api/admin/gallery/:id
// @access  Private (Admin)
export const getGalleryItemByIdAdmin = async (req, res) => {
   try {
      const { id } = req.params;

      const item = await Gallery.findById(id).select('-__v');

      if (!item) {
         return res.status(404).json({
            success: false,
            message: 'Gallery item not found',
         });
      }

      res.status(200).json({
         success: true,
         data: item,
      });
   } catch (error) {
      console.error('Get gallery item by ID admin error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch gallery item',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Update gallery item (Admin)
// @route   PUT /api/admin/gallery/:id
// @access  Private (Admin)
export const updateGalleryItem = async (req, res) => {
   try {
      const { id } = req.params;
      const {
         title,
         location,
         date,
         description,
         images,
         category,
         batch,
         clientName,
         tags,
         aspectRatio,
         isActive,
      } = req.body;

      // Find gallery item
      const galleryItem = await Gallery.findById(id);

      if (!galleryItem) {
         return res.status(404).json({
            success: false,
            message: 'Gallery item not found',
         });
      }

      // Update fields
      if (title) galleryItem.title = title;
      if (location) galleryItem.location = location;
      if (date) galleryItem.date = date;
      if (description) galleryItem.description = description;
      if (images) {
         // If images array is provided, update with first image only
         const imageUrl = Array.isArray(images) ? images[0] : images;
         if (!imageUrl) {
            return res.status(400).json({
               success: false,
               message: 'Image URL is required',
            });
         }

         // Extract and update publicId
         const publicId = extractPublicId(imageUrl);
         if (!publicId) {
            return res.status(400).json({
               success: false,
               message: 'Invalid Cloudinary image URL',
            });
         }

         galleryItem.image = imageUrl;
         galleryItem.publicId = publicId;
      }
      if (category) galleryItem.category = category;
      if (batch !== undefined) galleryItem.batch = batch;
      if (clientName !== undefined) galleryItem.clientName = clientName;
      if (tags !== undefined) galleryItem.tags = tags;
      if (aspectRatio) galleryItem.aspectRatio = aspectRatio;
      if (isActive !== undefined) galleryItem.isActive = isActive;

      // Save
      await galleryItem.save();

      res.status(200).json({
         success: true,
         message: 'Gallery item updated successfully',
         data: galleryItem,
      });
   } catch (error) {
      console.error('Update gallery item error:', error);

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const errors = Object.values(error.errors).map((err) => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update gallery item',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Delete gallery item (Admin)
// @route   DELETE /api/admin/gallery/:id
// @access  Private (Admin)
export const deleteGalleryItem = async (req, res) => {
   try {
      const { id } = req.params;

      const galleryItem = await Gallery.findByIdAndDelete(id);

      if (!galleryItem) {
         return res.status(404).json({
            success: false,
            message: 'Gallery item not found',
         });
      }

      // Delete image from Cloudinary asynchronously (non-blocking)
      if (galleryItem.publicId) {
         deleteImageFromCloudinary(galleryItem.publicId)
            .then((result) => {
               if (result.success) {
                  console.log(`Image deleted from Cloudinary: ${galleryItem.publicId}`);
               } else {
                  console.error(`Failed to delete image from Cloudinary: ${result.message}`);
               }
            })
            .catch((error) => {
               console.error('Cloudinary deletion error:', error);
            });
      }

      res.status(200).json({
         success: true,
         message: 'Gallery item deleted successfully',
      });
   } catch (error) {
      console.error('Delete gallery item error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete gallery item',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete gallery items (Admin)
// @route   POST /api/admin/gallery/bulk-delete
// @access  Private (Admin)
export const bulkDeleteGalleryItems = async (req, res) => {
   try {
      const { ids } = req.body;

      // Validate input
      if (!Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of gallery item IDs',
         });
      }

      // Fetch gallery items to get publicIds before deletion
      const galleryItems = await Gallery.find({ _id: { $in: ids } }).select('publicId');
      const publicIds = galleryItems.map(item => item.publicId).filter(Boolean);

      // Delete gallery items from database
      const result = await Gallery.deleteMany({ _id: { $in: ids } });

      // Delete images from Cloudinary asynchronously (non-blocking)
      if (publicIds.length > 0) {
         deleteMultipleImagesFromCloudinary(publicIds)
            .then((cloudinaryResult) => {
               console.log(`Cloudinary bulk deletion: ${cloudinaryResult.successful} successful, ${cloudinaryResult.failed} failed`);
            })
            .catch((error) => {
               console.error('Cloudinary bulk deletion error:', error);
            });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} gallery item(s)`,
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete gallery items error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete gallery items',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Toggle gallery item active status (Admin)
// @route   PATCH /api/admin/gallery/:id/toggle-active
// @access  Private (Admin)
export const toggleGalleryItemActive = async (req, res) => {
   try {
      const { id } = req.params;

      const galleryItem = await Gallery.findById(id);

      if (!galleryItem) {
         return res.status(404).json({
            success: false,
            message: 'Gallery item not found',
         });
      }

      // Toggle active status
      galleryItem.isActive = !galleryItem.isActive;
      await galleryItem.save();

      res.status(200).json({
         success: true,
         message: `Gallery item ${galleryItem.isActive ? 'activated' : 'deactivated'} successfully`,
         data: galleryItem,
      });
   } catch (error) {
      console.error('Toggle gallery item active error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to toggle gallery item status',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get gallery statistics (Admin)
// @route   GET /api/admin/gallery/stats
// @access  Private (Admin)
export const getGalleryStats = async (req, res) => {
   try {
      const [totalItems, activeItems, inactiveItems, categoryCounts, recentItems] =
         await Promise.all([
            Gallery.countDocuments(),
            Gallery.countDocuments({ isActive: true }),
            Gallery.countDocuments({ isActive: false }),
            Gallery.aggregate([
               { $group: { _id: '$category', count: { $sum: 1 } } },
               { $sort: { count: -1 } },
            ]),
            Gallery.find()
               .sort({ createdAt: -1 })
               .limit(5)
               .select('title location category createdAt'),
         ]);

      res.status(200).json({
         success: true,
         data: {
            totalItems,
            activeItems,
            inactiveItems,
            categoryCounts,
            recentItems,
         },
      });
   } catch (error) {
      console.error('Get gallery stats error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch gallery statistics',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Delete image from Cloudinary
// @route   DELETE /api/gallery/admin/cloudinary/image
// @access  Private (Admin)
export const deleteCloudinaryImage = async (req, res) => {
   try {
      const { url } = req.body;

      if (!url) {
         return res.status(400).json({
            success: false,
            message: 'Image URL is required',
         });
      }

      // Delete from Cloudinary
      const result = await deleteImageByUrl(url);

      if (result.success) {
         res.status(200).json({
            success: true,
            message: 'Image deleted from Cloudinary successfully',
            publicId: result.publicId,
         });
      } else {
         res.status(404).json({
            success: false,
            message: result.message,
         });
      }
   } catch (error) {
      console.error('Delete Cloudinary image error:', error);
      res.status(500).json({
         success: false,
         message: error.message || 'Failed to delete image from Cloudinary',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete images from Cloudinary
// @route   POST /api/gallery/admin/cloudinary/bulk-delete
// @access  Private (Admin)
export const bulkDeleteCloudinaryImages = async (req, res) => {
   try {
      const { urls } = req.body;

      if (!Array.isArray(urls) || urls.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Array of image URLs is required',
         });
      }

      // Extract public IDs from URLs
      const publicIds = urls
         .map((url) => extractPublicId(url))
         .filter((id) => id !== null);

      if (publicIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'No valid Cloudinary URLs provided',
         });
      }

      // Delete from Cloudinary
      const result = await deleteMultipleImagesFromCloudinary(publicIds);

      res.status(200).json({
         success: true,
         message: `Deleted ${result.successful} of ${result.total} images`,
         data: {
            total: result.total,
            successful: result.successful,
            failed: result.failed,
         },
      });
   } catch (error) {
      console.error('Bulk delete Cloudinary images error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete images from Cloudinary',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};
