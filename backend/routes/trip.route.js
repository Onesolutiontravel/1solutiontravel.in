import express from 'express';
import {
   createTripRequest,
   getAllTripRequests,
   updateTripRequestStatus,
   bulkDeleteTripRequests,
} from '../controllers/trip.controller.js';
import { isAuthenticatedAdmin } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public route - Create trip planning request
router.post('/request', createTripRequest);

// Admin routes
router.get('/all', isAuthenticatedAdmin, getAllTripRequests);
router.put('/:id/status', isAuthenticatedAdmin, updateTripRequestStatus);
router.delete('/bulk', isAuthenticatedAdmin, bulkDeleteTripRequests);

export default router;
