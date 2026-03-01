import express from 'express';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';
import {
   getPaymentSettings,
   updatePaymentSettings,
   getActiveQRCode,
} from '../controllers/payment.controller.js';

const router = express.Router();

/**
 * Admin Protected Routes
 * Requires admin authentication
 */
router.get('/admin', isAuthenticatedAdmin, getPaymentSettings);
router.put('/admin', isAuthenticatedAdmin, updatePaymentSettings);

/**
 * Public Routes
 * No authentication required
 */
router.get('/', getActiveQRCode);

export default router;
