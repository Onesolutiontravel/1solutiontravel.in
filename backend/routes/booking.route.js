import express from 'express';
import {
   createFlightBooking,
   createCarBooking,
   createBusBooking,
   createTrainBooking,
   createHotelBooking,
} from '../controllers/booking.controller.js';
import { isAuthenticated, optionalAuth } from '../middleware/auth.middleware.js';
import { bookingLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

// All booking routes allow guest users (optional authentication)
router.post('/flight', bookingLimiter, optionalAuth, createFlightBooking);
router.post('/car', bookingLimiter, optionalAuth, createCarBooking);
router.post('/bus', bookingLimiter, optionalAuth, createBusBooking);
router.post('/train', bookingLimiter, optionalAuth, createTrainBooking);
router.post('/hotel', bookingLimiter, optionalAuth, createHotelBooking);

export default router;
