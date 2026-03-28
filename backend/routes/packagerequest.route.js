import express from 'express';
import { createPackageRequest } from '../controllers/packagerequest.controller.js';
import { formSubmitLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

// ==================== PUBLIC ROUTES (No Authentication) ====================

// @route   POST /api/package-request/create
// @desc    Submit a new package booking request
// @access  Public
router.post('/create', formSubmitLimiter, createPackageRequest);

export default router;
