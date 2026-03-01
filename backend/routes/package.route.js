import express from 'express';
import { getPublicPackages, getPublicPackageById } from '../controllers/package.controller.js';

const router = express.Router();

// ==================== PUBLIC ROUTES (No Authentication) ====================

// @route   GET /api/packages
// @desc    Get all packages with filters and pagination
// @access  Public
router.get('/', getPublicPackages);

// @route   GET /api/packages/:id
// @desc    Get single package by ID
// @access  Public
router.get('/:id', getPublicPackageById);

export default router;
