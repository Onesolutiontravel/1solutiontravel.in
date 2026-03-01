import express from 'express';
import {
   createEnquiry,
   getAllEnquiries,
   updateEnquiryStatus,
   bulkDeleteEnquiries,
} from '../controllers/enquiry.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public route - Create enquiry
router.post('/create', createEnquiry);

// Admin routes
router.get('/all', isAuthenticatedAdmin, getAllEnquiries);
router.put('/:id/status', isAuthenticatedAdmin, updateEnquiryStatus);
router.delete('/bulk', isAuthenticatedAdmin, bulkDeleteEnquiries);

export default router;
