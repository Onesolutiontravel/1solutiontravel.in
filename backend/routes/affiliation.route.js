import express from 'express';
import {
   createAffiliationRequest,
   getAllAffiliationRequests,
   getAffiliationRequestById,
   updateAffiliationStatus,
   updateAffiliationRequest,
   deleteAffiliationRequest,
   bulkDeleteAffiliationRequests,
   getAffiliationStats,
} from '../controllers/affiliation.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.post('/request', createAffiliationRequest);

// Protected routes (Admin only)
router.get('/all', isAuthenticatedAdmin, getAllAffiliationRequests);
router.get('/stats', isAuthenticatedAdmin, getAffiliationStats);
router.get('/:id', isAuthenticatedAdmin, getAffiliationRequestById);
router.put('/:id/status', isAuthenticatedAdmin, updateAffiliationStatus);
router.put('/:id', isAuthenticatedAdmin, updateAffiliationRequest);
router.delete('/bulk', isAuthenticatedAdmin, bulkDeleteAffiliationRequests);
router.delete('/:id', isAuthenticatedAdmin, deleteAffiliationRequest);

export default router;
