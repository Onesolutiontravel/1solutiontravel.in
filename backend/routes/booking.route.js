import express from 'express';
import {
   createFlightBooking,
   createCarBooking,
   createBusBooking,
   createTrainBooking,
   createHotelBooking,
} from '../controllers/booking.controller.js';
import { isAuthenticated, optionalAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

// All booking routes allow guest users (optional authentication)
router.post('/flight', optionalAuth, createFlightBooking);
router.post('/car', optionalAuth, createCarBooking);
router.post('/bus', optionalAuth, createBusBooking);
router.post('/train', optionalAuth, createTrainBooking);
router.post('/hotel', optionalAuth, createHotelBooking);

export default router;
