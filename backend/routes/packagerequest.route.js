import express from 'express';
import { createPackageRequest } from '../controllers/packagerequest.controller.js';

const router = express.Router();

// ==================== PUBLIC ROUTES (No Authentication) ====================

// @route   POST /api/package-request/create
// @desc    Submit a new package booking request
// @access  Public
router.post('/create', createPackageRequest);

export default router;
