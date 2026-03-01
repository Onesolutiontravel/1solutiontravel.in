import express from 'express';
import {
   submitPhone,
   getAllPhoneSubmissions,
   updatePhoneSubmissionStatus,
   bulkDeletePhoneSubmissions,
} from '../controllers/phone.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public route - Submit phone number
router.post('/submit', submitPhone);

// Admin routes
router.get('/all', isAuthenticatedAdmin, getAllPhoneSubmissions);
router.put('/:id/status', isAuthenticatedAdmin, updatePhoneSubmissionStatus);
router.delete('/bulk', isAuthenticatedAdmin, bulkDeletePhoneSubmissions);

export default router;
