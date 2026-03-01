import express from 'express';
import {
   getAllGalleryItems,
   getGalleryItemById,
   getGalleryCategories,
   getGalleryBatches,
   createGalleryItem,
   getAllGalleryItemsAdmin,
   getGalleryItemByIdAdmin,
   updateGalleryItem,
   deleteGalleryItem,
   bulkDeleteGalleryItems,
   toggleGalleryItemActive,
   getGalleryStats,
   deleteCloudinaryImage,
   bulkDeleteCloudinaryImages,
} from '../controllers/gallery.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// ============================================
// PUBLIC ROUTES
// ============================================

// Get all categories with counts (must be before /:id route)
router.get('/categories/list', getGalleryCategories);

// Get all batches (must be before /:id route)
router.get('/batches/list', getGalleryBatches);

// Get all gallery items with pagination and filters
router.get('/', getAllGalleryItems);

// Get single gallery item by ID
router.get('/:id', getGalleryItemById);

// ============================================
// ADMIN ROUTES (Protected)
// ============================================

// Gallery statistics
router.get('/admin/stats', isAuthenticatedAdmin, getGalleryStats);

// Create new gallery item
router.post('/admin', isAuthenticatedAdmin, createGalleryItem);

// Bulk delete gallery items
router.post('/admin/bulk-delete', isAuthenticatedAdmin, bulkDeleteGalleryItems);

// Get all gallery items (including inactive)
router.get('/admin/all', isAuthenticatedAdmin, getAllGalleryItemsAdmin);

// Get single gallery item by ID (admin)
router.get('/admin/:id', isAuthenticatedAdmin, getGalleryItemByIdAdmin);

// Update gallery item
router.put('/admin/:id', isAuthenticatedAdmin, updateGalleryItem);

// Toggle active status
router.patch('/admin/:id/toggle-active', isAuthenticatedAdmin, toggleGalleryItemActive);

// Delete single image from Cloudinary
router.delete('/admin/cloudinary/image', isAuthenticatedAdmin, deleteCloudinaryImage);

// Bulk delete images from Cloudinary
router.post('/admin/cloudinary/bulk-delete', isAuthenticatedAdmin, bulkDeleteCloudinaryImages);

// Delete gallery item
router.delete('/admin/:id', isAuthenticatedAdmin, deleteGalleryItem);

export default router;
