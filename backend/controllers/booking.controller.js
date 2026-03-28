import FlightBooking from '../models/flightbooking.model.js';
import CarBooking from '../models/carbooking.model.js';
import BusBooking from '../models/busbooking.model.js';
import TrainBooking from '../models/trainbooking.model.js';
import HotelBooking from '../models/hotelbooking.model.js';
import { sendBookingConfirmationEmail } from '../utils/emailQueue.js';

// @desc    Create flight booking
// @route   POST /api/bookings/flight
// @access  Public (User or Guest)
export const createFlightBooking = async (req, res) => {
   try {
      const { tripType, from, to, departureDate, returnDate, passengers, class: flightClass, guestName, guestEmail, guestPhone } = req.body;

      // Validate required fields
      if (!tripType || !from || !to || !departureDate) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields',
         });
      }

      // Validate return date for round trip
      if (tripType === 'roundtrip' && !returnDate) {
         return res.status(400).json({
            success: false,
            message: 'Return date is required for round trip',
         });
      }

      // Check if user is authenticated or guest data is provided
      const isAuthenticated = req.user && req.user._id;
      if (!isAuthenticated && (!guestName || !guestEmail || !guestPhone)) {
         return res.status(400).json({
            success: false,
            message: 'Guest name, email, and phone are required for non-authenticated bookings',
         });
      }

      // Create booking with user ID (if authenticated) or guest data
      const bookingData = {
         tripType,
         from,
         to,
         departureDate,
         returnDate,
         passengers,
         class: flightClass,
      };

      if (isAuthenticated) {
         bookingData.userId = req.user._id;
      } else {
         bookingData.guestName = guestName;
         bookingData.guestEmail = guestEmail;
         bookingData.guestPhone = guestPhone;
      }

      const booking = await FlightBooking.create(bookingData);

      res.status(201).json({
         success: true,
         message: 'Flight booking request submitted successfully',
         booking,
      });

      // Fire-and-forget confirmation email
      const email = req.user?.email || guestEmail;
      if (email) {
         sendBookingConfirmationEmail(email, req.user?.name || guestName || 'Traveler', 'Flight', [
            { label: 'Reference', value: booking.bookingReference },
            { label: 'Trip Type', value: tripType },
            { label: 'Route', value: `${from} → ${to}` },
            { label: 'Departure', value: new Date(departureDate).toLocaleDateString() },
            { label: 'Return', value: returnDate ? new Date(returnDate).toLocaleDateString() : null },
            { label: 'Passengers', value: passengers ? `${passengers.adults || 0} Adults, ${passengers.children || 0} Children, ${passengers.infants || 0} Infants` : null },
            { label: 'Class', value: flightClass },
         ]);
      }

   } catch (error) {
      console.error('Create flight booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to create booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Create car booking
// @route   POST /api/bookings/car
// @access  Public (User or Guest)
export const createCarBooking = async (req, res) => {
   try {
      const { pickupLocation, dropoffLocation, pickupDateTime, returnDateTime, passengers, carType, additionalOptions, guestName, guestEmail, guestPhone } = req.body;

      // Validate required fields
      if (!pickupLocation || !dropoffLocation || !pickupDateTime || !returnDateTime) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields',
         });
      }

      // Check if user is authenticated or guest data is provided
      const isAuthenticated = req.user && req.user._id;
      if (!isAuthenticated && (!guestName || !guestEmail || !guestPhone)) {
         return res.status(400).json({
            success: false,
            message: 'Guest name, email, and phone are required for non-authenticated bookings',
         });
      }

      // Create booking with user ID (if authenticated) or guest data
      const bookingData = {
         pickupLocation,
         dropoffLocation,
         pickupDateTime,
         returnDateTime,
         passengers,
         carType,
         additionalOptions,
      };

      if (isAuthenticated) {
         bookingData.userId = req.user._id;
      } else {
         bookingData.guestName = guestName;
         bookingData.guestEmail = guestEmail;
         bookingData.guestPhone = guestPhone;
      }

      const booking = await CarBooking.create(bookingData);

      res.status(201).json({
         success: true,
         message: 'Car booking request submitted successfully',
         booking,
      });

      // Fire-and-forget confirmation email
      const email = req.user?.email || guestEmail;
      if (email) {
         sendBookingConfirmationEmail(email, req.user?.name || guestName || 'Traveler', 'Car', [
            { label: 'Reference', value: booking.bookingReference },
            { label: 'Pickup', value: pickupLocation },
            { label: 'Drop-off', value: dropoffLocation },
            { label: 'Pickup Date', value: new Date(pickupDateTime).toLocaleDateString() },
            { label: 'Return Date', value: new Date(returnDateTime).toLocaleDateString() },
            { label: 'Passengers', value: passengers ? `${passengers.adults || 0} Adults, ${passengers.children || 0} Children, ${passengers.seniors || 0} Seniors` : null },
            { label: 'Car Type', value: carType },
         ]);
      }

   } catch (error) {
      console.error('Create car booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to create booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Create bus booking
// @route   POST /api/bookings/bus
// @access  Public (User or Guest)
export const createBusBooking = async (req, res) => {
   try {
      const { tripType, from, to, departureDate, returnDate, passengers, busType, guestName, guestEmail, guestPhone } = req.body;

      // Validate required fields
      if (!from || !to || !departureDate) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields',
         });
      }

      // Validate return date for round trip
      if (tripType === 'roundtrip' && !returnDate) {
         return res.status(400).json({
            success: false,
            message: 'Return date is required for round trip',
         });
      }

      // Check if user is authenticated or guest data is provided
      const isAuthenticated = req.user && req.user._id;
      if (!isAuthenticated && (!guestName || !guestEmail || !guestPhone)) {
         return res.status(400).json({
            success: false,
            message: 'Guest name, email, and phone are required for non-authenticated bookings',
         });
      }

      // Create booking with user ID (if authenticated) or guest data
      const bookingData = {
         tripType,
         from,
         to,
         departureDate,
         returnDate,
         passengers,
         busType,
      };

      if (isAuthenticated) {
         bookingData.userId = req.user._id;
      } else {
         bookingData.guestName = guestName;
         bookingData.guestEmail = guestEmail;
         bookingData.guestPhone = guestPhone;
      }

      const booking = await BusBooking.create(bookingData);

      res.status(201).json({
         success: true,
         message: 'Bus booking request submitted successfully',
         booking,
      });

      // Fire-and-forget confirmation email
      const email = req.user?.email || guestEmail;
      if (email) {
         sendBookingConfirmationEmail(email, req.user?.name || guestName || 'Traveler', 'Bus', [
            { label: 'Reference', value: booking.bookingReference },
            { label: 'Trip Type', value: tripType },
            { label: 'Route', value: `${from} → ${to}` },
            { label: 'Departure', value: new Date(departureDate).toLocaleDateString() },
            { label: 'Return', value: returnDate ? new Date(returnDate).toLocaleDateString() : null },
            { label: 'Passengers', value: passengers ? `${passengers.adults || 0} Adults, ${passengers.children || 0} Children, ${passengers.seniors || 0} Seniors` : null },
            { label: 'Bus Type', value: busType },
         ]);
      }

   } catch (error) {
      console.error('Create bus booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to create booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Create train booking
// @route   POST /api/bookings/train
// @access  Public (User or Guest)
export const createTrainBooking = async (req, res) => {
   try {
      const { tripType, fromStation, toStation, departureDate, returnDate, passengers, travelClass, preferences, guestName, guestEmail, guestPhone } = req.body;

      // Validate required fields
      if (!fromStation || !toStation || !departureDate) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields',
         });
      }

      // Validate return date for round trip
      if (tripType === 'roundtrip' && !returnDate) {
         return res.status(400).json({
            success: false,
            message: 'Return date is required for round trip',
         });
      }

      // Check if user is authenticated or guest data is provided
      const isAuthenticated = req.user && req.user._id;
      if (!isAuthenticated && (!guestName || !guestEmail || !guestPhone)) {
         return res.status(400).json({
            success: false,
            message: 'Guest name, email, and phone are required for non-authenticated bookings',
         });
      }

      // Create booking with user ID (if authenticated) or guest data
      const bookingData = {
         tripType,
         fromStation,
         toStation,
         departureDate,
         returnDate,
         passengers,
         travelClass,
         preferences,
      };

      if (isAuthenticated) {
         bookingData.userId = req.user._id;
      } else {
         bookingData.guestName = guestName;
         bookingData.guestEmail = guestEmail;
         bookingData.guestPhone = guestPhone;
      }

      const booking = await TrainBooking.create(bookingData);

      res.status(201).json({
         success: true,
         message: 'Train booking request submitted successfully',
         booking,
      });

      // Fire-and-forget confirmation email
      const email = req.user?.email || guestEmail;
      if (email) {
         sendBookingConfirmationEmail(email, req.user?.name || guestName || 'Traveler', 'Train', [
            { label: 'Reference', value: booking.bookingReference },
            { label: 'Trip Type', value: tripType },
            { label: 'Route', value: `${fromStation} → ${toStation}` },
            { label: 'Departure', value: new Date(departureDate).toLocaleDateString() },
            { label: 'Return', value: returnDate ? new Date(returnDate).toLocaleDateString() : null },
            { label: 'Passengers', value: passengers ? `${passengers.adults || 0} Adults, ${passengers.children || 0} Children, ${passengers.seniors || 0} Seniors` : null },
            { label: 'Class', value: travelClass },
         ]);
      }

   } catch (error) {
      console.error('Create train booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to create booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Create hotel booking
// @route   POST /api/bookings/hotel
// @access  Public (User or Guest)
export const createHotelBooking = async (req, res) => {
   try {
      const { fromCity, destination, checkInDate, checkOutDate, roomDetails, rooms, guests, hotelCategory, amenities, guestName, guestEmail, guestPhone } = req.body;

      // Validate required fields
      if (!destination || !checkInDate || !checkOutDate) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields',
         });
      }

      // Check if user is authenticated or guest data is provided
      const isAuthenticated = req.user && req.user._id;
      if (!isAuthenticated && !guestPhone) {
         return res.status(400).json({
            success: false,
            message: 'Phone number is required for non-authenticated bookings',
         });
      }

      // Build roomDetails: support new format or convert from legacy fields
      let finalRoomDetails;
      if (roomDetails && Array.isArray(roomDetails) && roomDetails.length > 0) {
         finalRoomDetails = roomDetails.map(r => ({
            adults: Math.min(Math.max(parseInt(r.adults) || 1, 1), 3),
            children: Math.min(Math.max(parseInt(r.children) || 0, 0), 3),
         }));
      } else if (rooms || guests) {
         // Backward compat: convert legacy flat rooms/guests to roomDetails
         const numRooms = parseInt(rooms) || 1;
         const totalAdults = parseInt(guests?.adults) || 1;
         const totalChildren = parseInt(guests?.children) || 0;
         const adultsPerRoom = Math.min(Math.ceil(totalAdults / numRooms), 3);
         const childrenPerRoom = Math.min(Math.ceil(totalChildren / numRooms), 3);
         finalRoomDetails = Array.from({ length: numRooms }, () => ({
            adults: adultsPerRoom,
            children: childrenPerRoom,
         }));
      } else {
         finalRoomDetails = [{ adults: 1, children: 0 }];
      }

      // Create booking with user ID (if authenticated) or guest data
      const bookingData = {
         fromCity: fromCity || undefined,
         destination,
         checkInDate,
         checkOutDate,
         roomDetails: finalRoomDetails,
         hotelCategory,
         amenities,
      };

      if (isAuthenticated) {
         bookingData.userId = req.user._id;
      } else {
         if (guestName) bookingData.guestName = guestName;
         if (guestEmail) bookingData.guestEmail = guestEmail;
         bookingData.guestPhone = guestPhone;
      }

      const booking = await HotelBooking.create(bookingData);

      res.status(201).json({
         success: true,
         message: 'Hotel booking request submitted successfully',
         booking,
      });

      // Fire-and-forget confirmation email
      const email = req.user?.email || guestEmail;
      if (email) {
         const totalRooms = finalRoomDetails.length;
         const totalAdults = finalRoomDetails.reduce((sum, r) => sum + r.adults, 0);
         const totalChildren = finalRoomDetails.reduce((sum, r) => sum + r.children, 0);
         sendBookingConfirmationEmail(email, req.user?.name || guestName || 'Traveler', 'Hotel', [
            { label: 'Reference', value: booking.bookingReference },
            { label: 'Route', value: fromCity ? `${fromCity} → ${destination}` : destination },
            { label: 'Check-in', value: new Date(checkInDate).toLocaleDateString() },
            { label: 'Check-out', value: new Date(checkOutDate).toLocaleDateString() },
            { label: 'Rooms', value: `${totalRooms} Room${totalRooms > 1 ? 's' : ''}, ${totalAdults} Adults, ${totalChildren} Children` },
            { label: 'Category', value: hotelCategory || undefined },
         ]);
      }

   } catch (error) {
      console.error('Create hotel booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to create booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// ============================================
// ADMIN BOOKING MANAGEMENT
// ============================================

// @desc    Get all flight bookings
// @route   GET /api/admin/bookings/flight
// @access  Private (Admin)
export const getAllFlightBookings = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         search = '',
         from = '',
         to = '',
         tripType = '',
         class: flightClass = '',
         startDate = '',
         endDate = '',
         passengerMin = '',
         passengerMax = '',
         sortBy = 'createdAt',
         sortOrder = 'desc',
      } = req.query;

      // Build filter object
      const filter = {};

      // Search filter (booking reference, user name, email, from, to)
      if (search) {
         filter.$or = [
            { bookingReference: { $regex: search, $options: 'i' } },
            { from: { $regex: search, $options: 'i' } },
            { to: { $regex: search, $options: 'i' } },
         ];
      }

      // Route filters
      if (from) filter.from = { $regex: from, $options: 'i' };
      if (to) filter.to = { $regex: to, $options: 'i' };

      // Trip type filter
      if (tripType) filter.tripType = tripType;

      // Class filter
      if (flightClass) filter.class = flightClass;

      // Date range filter (departure date)
      if (startDate || endDate) {
         filter.departureDate = {};
         if (startDate) filter.departureDate.$gte = new Date(startDate);
         if (endDate) filter.departureDate.$lte = new Date(endDate);
      }

      // Calculate pagination
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);
      const skip = (pageNum - 1) * limitNum;

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Execute query with pagination
      const bookings = await FlightBooking.find(filter)
         .populate('userId', 'name email phone')
         .sort(sort)
         .skip(skip)
         .limit(limitNum);

      // Get total count for pagination
      const totalBookings = await FlightBooking.countDocuments(filter);
      const totalPages = Math.ceil(totalBookings / limitNum);

      // Filter by passenger count if specified (post-query since it's in subdocument)
      let filteredBookings = bookings;
      if (passengerMin || passengerMax) {
         filteredBookings = bookings.filter(booking => {
            const totalPassengers = (booking.passengers?.adults || 0) +
               (booking.passengers?.children || 0) +
               (booking.passengers?.seniors || 0);
            if (passengerMin && totalPassengers < parseInt(passengerMin)) return false;
            if (passengerMax && totalPassengers > parseInt(passengerMax)) return false;
            return true;
         });
      }

      res.status(200).json({
         success: true,
         bookings: filteredBookings,
         totalBookings,
         currentPage: pageNum,
         totalPages,
         hasMore: pageNum < totalPages,
      });
   } catch (error) {
      console.error('Get all flight bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch flight bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get flight booking by ID
// @route   GET /api/admin/bookings/flight/:id
// @access  Private (Admin)
export const getFlightBookingById = async (req, res) => {
   try {
      const booking = await FlightBooking.findById(req.params.id)
         .populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: 'Flight booking not found',
         });
      }

      res.status(200).json({
         success: true,
         booking,
      });
   } catch (error) {
      console.error('Get flight booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch flight booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all car bookings
// @route   GET /api/admin/bookings/car
// @access  Private (Admin)
export const getAllCarBookings = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         search = '',
         pickupLocation = '',
         dropoffLocation = '',
         carType = '',
         startDate = '',
         endDate = '',
         passengerMin = '',
         passengerMax = '',
         sortBy = 'createdAt',
         sortOrder = 'desc',
      } = req.query;

      // Build filter object
      const filter = {};

      // Search filter
      if (search) {
         filter.$or = [
            { bookingReference: { $regex: search, $options: 'i' } },
            { pickupLocation: { $regex: search, $options: 'i' } },
            { dropoffLocation: { $regex: search, $options: 'i' } },
         ];
      }

      // Location filters
      if (pickupLocation) filter.pickupLocation = { $regex: pickupLocation, $options: 'i' };
      if (dropoffLocation) filter.dropoffLocation = { $regex: dropoffLocation, $options: 'i' };

      // Car type filter
      if (carType) filter.carType = carType;

      // Date range filter (pickup date)
      if (startDate || endDate) {
         filter.pickupDateTime = {};
         if (startDate) filter.pickupDateTime.$gte = new Date(startDate);
         if (endDate) filter.pickupDateTime.$lte = new Date(endDate);
      }

      // Calculate pagination
      const pageNum = parseInt(page);
      const limitNum = parseInt(limit);
      const skip = (pageNum - 1) * limitNum;

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Execute query with pagination
      const bookings = await CarBooking.find(filter)
         .populate('userId', 'name email phone')
         .sort(sort)
         .skip(skip)
         .limit(limitNum);

      // Get total count for pagination
      const totalBookings = await CarBooking.countDocuments(filter);
      const totalPages = Math.ceil(totalBookings / limitNum);

      // Filter by passenger count if specified
      let filteredBookings = bookings;
      if (passengerMin || passengerMax) {
         filteredBookings = bookings.filter(booking => {
            const totalPassengers = (booking.passengers?.adults || 0) + (booking.passengers?.children || 0);
            if (passengerMin && totalPassengers < parseInt(passengerMin)) return false;
            if (passengerMax && totalPassengers > parseInt(passengerMax)) return false;
            return true;
         });
      }

      res.status(200).json({
         success: true,
         bookings: filteredBookings,
         totalBookings,
         currentPage: pageNum,
         totalPages,
         hasMore: pageNum < totalPages,
      });
   } catch (error) {
      console.error('Get all car bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch car bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get car booking by ID
// @route   GET /api/admin/bookings/car/:id
// @access  Private (Admin)
export const getCarBookingById = async (req, res) => {
   try {
      const booking = await CarBooking.findById(req.params.id)
         .populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: 'Car booking not found',
         });
      }

      res.status(200).json({
         success: true,
         booking,
      });
   } catch (error) {
      console.error('Get car booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch car booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all bus bookings
// @route   GET /api/admin/bookings/bus
// @access  Private (Admin)
export const getAllBusBookings = async (req, res) => {
   try {
      const {
         search,
         from,
         to,
         busType,
         tripType,
         startDate,
         endDate,
         passengerMin,
         passengerMax,
         sortBy = 'createdAt',
         sortOrder = 'desc',
         page = 1,
         limit = 10
      } = req.query;

      // Build filter object
      const filter = {};

      // Search filter (booking reference, user name, email)
      if (search) {
         const users = await User.find({
            $or: [
               { name: { $regex: search, $options: 'i' } },
               { email: { $regex: search, $options: 'i' } }
            ]
         }).select('_id');
         const userIds = users.map(u => u._id);

         filter.$or = [
            { bookingReference: { $regex: search, $options: 'i' } },
            { userId: { $in: userIds } }
         ];
      }

      // Route filters
      if (from) filter.from = { $regex: from, $options: 'i' };
      if (to) filter.to = { $regex: to, $options: 'i' };

      // Bus type filter
      if (busType) filter.busType = busType;

      // Trip type filter
      if (tripType) filter.tripType = tripType;

      // Date range filter
      if (startDate || endDate) {
         filter.departureDate = {};
         if (startDate) filter.departureDate.$gte = new Date(startDate);
         if (endDate) filter.departureDate.$lte = new Date(endDate);
      }

      // Passenger count filter
      if (passengerMin || passengerMax) {
         const passengerFilter = [];
         if (passengerMin) {
            passengerFilter.push({
               $expr: {
                  $gte: [
                     { $add: [{ $ifNull: ['$passengers.adults', 0] }, { $ifNull: ['$passengers.children', 0] }] },
                     parseInt(passengerMin)
                  ]
               }
            });
         }
         if (passengerMax) {
            passengerFilter.push({
               $expr: {
                  $lte: [
                     { $add: [{ $ifNull: ['$passengers.adults', 0] }, { $ifNull: ['$passengers.children', 0] }] },
                     parseInt(passengerMax)
                  ]
               }
            });
         }
         if (passengerFilter.length > 0) {
            filter.$and = filter.$and ? [...filter.$and, ...passengerFilter] : passengerFilter;
         }
      }

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Execute query with pagination
      const [bookings, total] = await Promise.all([
         BusBooking.find(filter)
            .populate('userId', 'name email phone')
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit)),
         BusBooking.countDocuments(filter)
      ]);

      res.status(200).json({
         success: true,
         bookings,
         pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(total / parseInt(limit))
         }
      });
   } catch (error) {
      console.error('Get all bus bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch bus bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get bus booking by ID
// @route   GET /api/admin/bookings/bus/:id
// @access  Private (Admin)
export const getBusBookingById = async (req, res) => {
   try {
      const booking = await BusBooking.findById(req.params.id)
         .populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: 'Bus booking not found',
         });
      }

      res.status(200).json({
         success: true,
         booking,
      });
   } catch (error) {
      console.error('Get bus booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch bus booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all train bookings
// @route   GET /api/admin/bookings/train
// @access  Private (Admin)
export const getAllTrainBookings = async (req, res) => {
   try {
      const {
         search,
         fromStation,
         toStation,
         travelClass,
         tripType,
         startDate,
         endDate,
         passengerMin,
         passengerMax,
         sortBy = 'createdAt',
         sortOrder = 'desc',
         page = 1,
         limit = 10
      } = req.query;

      // Build filter object
      const filter = {};

      // Search filter (booking reference, user name, email)
      if (search) {
         const users = await User.find({
            $or: [
               { name: { $regex: search, $options: 'i' } },
               { email: { $regex: search, $options: 'i' } }
            ]
         }).select('_id');
         const userIds = users.map(u => u._id);

         filter.$or = [
            { bookingReference: { $regex: search, $options: 'i' } },
            { userId: { $in: userIds } }
         ];
      }

      // Route filters
      if (fromStation) filter.fromStation = { $regex: fromStation, $options: 'i' };
      if (toStation) filter.toStation = { $regex: toStation, $options: 'i' };

      // Travel class filter
      if (travelClass) filter.travelClass = travelClass;

      // Trip type filter
      if (tripType) filter.tripType = tripType;

      // Date range filter
      if (startDate || endDate) {
         filter.departureDate = {};
         if (startDate) filter.departureDate.$gte = new Date(startDate);
         if (endDate) filter.departureDate.$lte = new Date(endDate);
      }

      // Passenger count filter
      if (passengerMin || passengerMax) {
         const passengerFilter = [];
         if (passengerMin) {
            passengerFilter.push({
               $expr: {
                  $gte: [
                     { $add: [{ $ifNull: ['$passengers.adults', 0] }, { $ifNull: ['$passengers.children', 0] }] },
                     parseInt(passengerMin)
                  ]
               }
            });
         }
         if (passengerMax) {
            passengerFilter.push({
               $expr: {
                  $lte: [
                     { $add: [{ $ifNull: ['$passengers.adults', 0] }, { $ifNull: ['$passengers.children', 0] }] },
                     parseInt(passengerMax)
                  ]
               }
            });
         }
         if (passengerFilter.length > 0) {
            filter.$and = filter.$and ? [...filter.$and, ...passengerFilter] : passengerFilter;
         }
      }

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Execute query with pagination
      const [bookings, total] = await Promise.all([
         TrainBooking.find(filter)
            .populate('userId', 'name email phone')
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit)),
         TrainBooking.countDocuments(filter)
      ]);

      res.status(200).json({
         success: true,
         bookings,
         pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(total / parseInt(limit))
         }
      });
   } catch (error) {
      console.error('Get all train bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch train bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get train booking by ID
// @route   GET /api/admin/bookings/train/:id
// @access  Private (Admin)
export const getTrainBookingById = async (req, res) => {
   try {
      const booking = await TrainBooking.findById(req.params.id)
         .populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: 'Train booking not found',
         });
      }

      res.status(200).json({
         success: true,
         booking,
      });
   } catch (error) {
      console.error('Get train booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch train booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get all hotel bookings
// @route   GET /api/admin/bookings/hotel
// @access  Private (Admin)
export const getAllHotelBookings = async (req, res) => {
   try {
      const {
         search,
         destination,
         hotelCategory,
         startDate,
         endDate,
         roomsMin,
         roomsMax,
         guestsMin,
         guestsMax,
         sortBy = 'createdAt',
         sortOrder = 'desc',
         page = 1,
         limit = 10
      } = req.query;

      // Build filter object
      const filter = {};

      // Search filter (booking reference, user name, email, fromCity)
      if (search) {
         const users = await User.find({
            $or: [
               { name: { $regex: search, $options: 'i' } },
               { email: { $regex: search, $options: 'i' } }
            ]
         }).select('_id');
         const userIds = users.map(u => u._id);

         filter.$or = [
            { bookingReference: { $regex: search, $options: 'i' } },
            { userId: { $in: userIds } },
            { fromCity: { $regex: search, $options: 'i' } },
            { guestPhone: { $regex: search, $options: 'i' } }
         ];
      }

      // Destination filter
      if (destination) filter.destination = { $regex: destination, $options: 'i' };

      // Hotel category filter (handle both string and object format)
      if (hotelCategory) {
         filter.$or = [
            { hotelCategory: hotelCategory },
            { [`hotelCategory.${hotelCategory}`]: true }
         ];
      }

      // Date range filter (check-in date)
      if (startDate || endDate) {
         filter.checkInDate = {};
         if (startDate) filter.checkInDate.$gte = new Date(startDate);
         if (endDate) filter.checkInDate.$lte = new Date(endDate);
      }

      // Rooms count filter
      if (roomsMin || roomsMax) {
         filter.rooms = {};
         if (roomsMin) filter.rooms.$gte = parseInt(roomsMin);
         if (roomsMax) filter.rooms.$lte = parseInt(roomsMax);
      }

      // Guests count filter
      if (guestsMin || guestsMax) {
         const guestsFilter = [];
         if (guestsMin) {
            guestsFilter.push({
               $expr: {
                  $gte: [
                     { $add: [{ $ifNull: ['$guests.adults', 0] }, { $ifNull: ['$guests.children', 0] }] },
                     parseInt(guestsMin)
                  ]
               }
            });
         }
         if (guestsMax) {
            guestsFilter.push({
               $expr: {
                  $lte: [
                     { $add: [{ $ifNull: ['$guests.adults', 0] }, { $ifNull: ['$guests.children', 0] }] },
                     parseInt(guestsMax)
                  ]
               }
            });
         }
         if (guestsFilter.length > 0) {
            filter.$and = filter.$and ? [...filter.$and, ...guestsFilter] : guestsFilter;
         }
      }

      // Build sort object
      const sort = {};
      sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Execute query with pagination
      const [bookings, total] = await Promise.all([
         HotelBooking.find(filter)
            .populate('userId', 'name email phone')
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit)),
         HotelBooking.countDocuments(filter)
      ]);

      res.status(200).json({
         success: true,
         bookings,
         pagination: {
            total,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(total / parseInt(limit))
         }
      });
   } catch (error) {
      console.error('Get all hotel bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch hotel bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get hotel booking by ID
// @route   GET /api/admin/bookings/hotel/:id
// @access  Private (Admin)
export const getHotelBookingById = async (req, res) => {
   try {
      const booking = await HotelBooking.findById(req.params.id)
         .populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: 'Hotel booking not found',
         });
      }

      res.status(200).json({
         success: true,
         booking,
      });
   } catch (error) {
      console.error('Get hotel booking error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch hotel booking',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Update booking status (Universal for all booking types)
// @route   PUT /api/admin/bookings/:type/:id/status
// @access  Private (Admin)
export const updateBookingStatus = async (req, res) => {
   try {
      const { type, id } = req.params;
      const { status } = req.body;

      // Validate booking type
      const validTypes = ['flight', 'car', 'bus', 'train', 'hotel'];
      if (!validTypes.includes(type)) {
         return res.status(400).json({
            success: false,
            message: `Invalid booking type. Must be one of: ${validTypes.join(', ')}`,
         });
      }

      // Validate status
      const validStatuses = ['new', 'contacted', 'closed'];
      if (!status || !validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
         });
      }

      // Map booking type to model
      const modelMap = {
         flight: FlightBooking,
         car: CarBooking,
         bus: BusBooking,
         train: TrainBooking,
         hotel: HotelBooking,
      };

      const Model = modelMap[type];

      // Find and update booking
      const booking = await Model.findByIdAndUpdate(
         id,
         { status },
         { new: true, runValidators: true }
      ).populate('userId', 'name email phone');

      if (!booking) {
         return res.status(404).json({
            success: false,
            message: `${type.charAt(0).toUpperCase() + type.slice(1)} booking not found`,
         });
      }

      res.status(200).json({
         success: true,
         message: `Booking status updated to ${status}`,
         booking,
      });
   } catch (error) {
      console.error('Update booking status error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to update booking status',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// ============================================
// BULK DELETE OPERATIONS
// ============================================

// @desc    Bulk delete flight bookings
// @route   POST /api/admin/bookings/flight/bulk-delete
// @access  Private (Admin)
export const bulkDeleteFlightBookings = async (req, res) => {
   try {
      const { bookingIds } = req.body;

      // Validate request body
      if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of booking IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = bookingIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid booking ID format',
            invalidIds,
         });
      }

      // Bulk delete bookings
      const result = await FlightBooking.deleteMany({
         _id: { $in: bookingIds }
      });

      // Check if any bookings were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No flight bookings found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} flight booking(s)`,
         deletedCount: result.deletedCount,
         requestedCount: bookingIds.length,
      });

   } catch (error) {
      console.error('Bulk delete flight bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete flight bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete car bookings
// @route   POST /api/admin/bookings/car/bulk-delete
// @access  Private (Admin)
export const bulkDeleteCarBookings = async (req, res) => {
   try {
      const { bookingIds } = req.body;

      // Validate request body
      if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of booking IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = bookingIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid booking ID format',
            invalidIds,
         });
      }

      // Bulk delete bookings
      const result = await CarBooking.deleteMany({
         _id: { $in: bookingIds }
      });

      // Check if any bookings were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No car bookings found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} car booking(s)`,
         deletedCount: result.deletedCount,
         requestedCount: bookingIds.length,
      });

   } catch (error) {
      console.error('Bulk delete car bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete car bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete bus bookings
// @route   POST /api/admin/bookings/bus/bulk-delete
// @access  Private (Admin)
export const bulkDeleteBusBookings = async (req, res) => {
   try {
      const { bookingIds } = req.body;

      // Validate request body
      if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of booking IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = bookingIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid booking ID format',
            invalidIds,
         });
      }

      // Bulk delete bookings
      const result = await BusBooking.deleteMany({
         _id: { $in: bookingIds }
      });

      // Check if any bookings were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No bus bookings found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} bus booking(s)`,
         deletedCount: result.deletedCount,
         requestedCount: bookingIds.length,
      });

   } catch (error) {
      console.error('Bulk delete bus bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete bus bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete train bookings
// @route   POST /api/admin/bookings/train/bulk-delete
// @access  Private (Admin)
export const bulkDeleteTrainBookings = async (req, res) => {
   try {
      const { bookingIds } = req.body;

      // Validate request body
      if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of booking IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = bookingIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid booking ID format',
            invalidIds,
         });
      }

      // Bulk delete bookings
      const result = await TrainBooking.deleteMany({
         _id: { $in: bookingIds }
      });

      // Check if any bookings were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No train bookings found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} train booking(s)`,
         deletedCount: result.deletedCount,
         requestedCount: bookingIds.length,
      });

   } catch (error) {
      console.error('Bulk delete train bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete train bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete hotel bookings
// @route   POST /api/admin/bookings/hotel/bulk-delete
// @access  Private (Admin)
export const bulkDeleteHotelBookings = async (req, res) => {
   try {
      const { bookingIds } = req.body;

      // Validate request body
      if (!bookingIds || !Array.isArray(bookingIds) || bookingIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of booking IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = bookingIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid booking ID format',
            invalidIds,
         });
      }

      // Bulk delete bookings
      const result = await HotelBooking.deleteMany({
         _id: { $in: bookingIds }
      });

      // Check if any bookings were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No hotel bookings found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} hotel booking(s)`,
         deletedCount: result.deletedCount,
         requestedCount: bookingIds.length,
      });

   } catch (error) {
      console.error('Bulk delete hotel bookings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete hotel bookings',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};
