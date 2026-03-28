import PackageRequest from '../models/pakagerequest.model.js';
import Package from '../models/package.model.js';
import FlightBooking from '../models/flightbooking.model.js';
import TrainBooking from '../models/trainbooking.model.js';
import BusBooking from '../models/busbooking.model.js';
import CarBooking from '../models/carbooking.model.js';
import HotelBooking from '../models/hotelbooking.model.js';
import { sendPackageRequestConfirmationEmail } from '../utils/emailQueue.js';

// ==================== CLIENT SIDE (PUBLIC) ====================

// @desc    Create a new package request (Client Side)
// @route   POST /api/package-request/create
// @access  Public
export const createPackageRequest = async (req, res) => {
   try {
      const {
         packageId,
         name,
         email,
         phone,
         travelDate,
         passengers,
         flightBooking,
         trainBooking,
         busBooking,
         carBooking,
         hotelBooking,
      } = req.body;

      // Validate required fields
      if (!packageId || !name || !email || !phone || !travelDate || !passengers) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields: packageId, name, email, phone, travelDate, passengers',
         });
      }

      // Validate passengers
      if (!passengers.adults || passengers.adults < 1) {
         return res.status(400).json({
            success: false,
            message: 'At least 1 adult traveler is required',
         });
      }

      // Verify package exists
      const packageData = await Package.findById(packageId);
      if (!packageData) {
         return res.status(404).json({
            success: false,
            message: 'Package not found',
         });
      }

      // Validate travel date is in the future
      const selectedDate = new Date(travelDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      if (selectedDate <= today) {
         return res.status(400).json({
            success: false,
            message: 'Travel date must be in the future',
         });
      }

      // Create the package request first
      const packageRequest = new PackageRequest({
         packageId,
         packageTitle: packageData.title,
         name,
         email,
         phone,
         travelDate: selectedDate,
         passengers: {
            adults: passengers.adults || 1,
            children: passengers.children || 0,
            seniors: passengers.seniors || 0,
         },
      });

      await packageRequest.save();

      // Create optional bookings if provided
      const bookingIds = {};

      // Flight Booking
      if (flightBooking && Object.keys(flightBooking).length > 0) {
         const flight = new FlightBooking({
            ...flightBooking,
            packageRequestId: packageRequest._id,
         });
         await flight.save();
         packageRequest.flightBookingId = flight._id;
         bookingIds.flightBookingId = flight._id;
      }

      // Train Booking
      if (trainBooking && Object.keys(trainBooking).length > 0) {
         const train = new TrainBooking({
            ...trainBooking,
            packageRequestId: packageRequest._id,
         });
         await train.save();
         packageRequest.trainBookingId = train._id;
         bookingIds.trainBookingId = train._id;
      }

      // Bus Booking
      if (busBooking && Object.keys(busBooking).length > 0) {
         const bus = new BusBooking({
            ...busBooking,
            packageRequestId: packageRequest._id,
         });
         await bus.save();
         packageRequest.busBookingId = bus._id;
         bookingIds.busBookingId = bus._id;
      }

      // Car Booking
      if (carBooking && Object.keys(carBooking).length > 0) {
         const car = new CarBooking({
            ...carBooking,
            packageRequestId: packageRequest._id,
         });
         await car.save();
         packageRequest.carBookingId = car._id;
         bookingIds.carBookingId = car._id;
      }

      // Hotel Booking
      if (hotelBooking && Object.keys(hotelBooking).length > 0) {
         const hotel = new HotelBooking({
            ...hotelBooking,
            packageRequestId: packageRequest._id,
         });
         await hotel.save();
         packageRequest.hotelBookingId = hotel._id;
         bookingIds.hotelBookingId = hotel._id;
      }

      // Save package request with booking IDs
      await packageRequest.save();

      res.status(201).json({
         success: true,
         message: 'Package request submitted successfully! We will contact you soon.',
         data: {
            packageRequest: packageRequest.toJSON(),
            bookingIds,
         },
      });

      // Fire-and-forget confirmation email
      if (email) {
         const linkedBookings = Object.keys(bookingIds)
            .map(k => k.replace('BookingId', '').replace(/^./, c => c.toUpperCase()))
            .join(', ');
         sendPackageRequestConfirmationEmail(email, name, [
            { label: 'Reference', value: packageRequest.bookingReference },
            { label: 'Package', value: packageData.title },
            { label: 'Travel Date', value: new Date(travelDate).toLocaleDateString() },
            { label: 'Passengers', value: `${passengers.adults || 0} Adults, ${passengers.children || 0} Children, ${passengers.seniors || 0} Seniors` },
            { label: 'Linked Bookings', value: linkedBookings || null },
         ]);
      }
   } catch (error) {
      console.error('Create package request error:', error);

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const errors = Object.values(error.errors).map((err) => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to submit package request. Please try again.',
      });
   }
};

// ==================== ADMIN SIDE (PROTECTED) ====================

// @desc    Get all package requests with filters and pagination (Admin)
// @route   GET /api/admin/package-requests
// @access  Private (Admin)
export const getAllPackageRequests = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         status,
         packageId,
         search,
         startDate,
         endDate,
         sortBy = 'createdAt',
         order = 'desc',
      } = req.query;

      const query = {};

      // Filter by status
      if (status && status !== 'all') {
         query.status = status;
      }

      // Filter by package
      if (packageId) {
         query.packageId = packageId;
      }

      // Search by name, email, phone
      if (search) {
         const regex = { $regex: search, $options: 'i' };
         query.$or = [
            { name: regex },
            { email: regex },
            { phone: regex },
            { packageTitle: regex },
            { bookingReference: regex },
         ];
      }

      // Filter by date range (createdAt)
      if (startDate || endDate) {
         query.createdAt = {};
         if (startDate) query.createdAt.$gte = new Date(startDate);
         if (endDate) {
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            query.createdAt.$lte = end;
         }
      }

      // Calculate pagination
      const skip = (page - 1) * limit;
      const sortOrder = order === 'desc' ? -1 : 1;

      // Execute query
      const packageRequests = await PackageRequest.find(query)
         .populate('packageId', 'title category startingPrice images')
         .populate('flightBookingId')
         .populate('trainBookingId')
         .populate('busBookingId')
         .populate('carBookingId')
         .populate('hotelBookingId')
         .sort({ [sortBy]: sortOrder })
         .skip(skip)
         .limit(parseInt(limit));

      // Get total count
      const total = await PackageRequest.countDocuments(query);

      res.status(200).json({
         success: true,
         data: {
            packageRequests,
            pagination: {
               total,
               page: parseInt(page),
               pages: Math.ceil(total / limit),
               limit: parseInt(limit),
            },
         },
      });
   } catch (error) {
      console.error('Get all package requests error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch package requests',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get single package request by ID (Admin)
// @route   GET /api/admin/package-requests/:id
// @access  Private (Admin)
export const getPackageRequestById = async (req, res) => {
   try {
      const { id } = req.params;

      const packageRequest = await PackageRequest.findById(id)
         .populate('packageId')
         .populate('flightBookingId')
         .populate('trainBookingId')
         .populate('busBookingId')
         .populate('carBookingId')
         .populate('hotelBookingId');

      if (!packageRequest) {
         return res.status(404).json({
            success: false,
            message: 'Package request not found',
         });
      }

      res.status(200).json({
         success: true,
         data: packageRequest,
      });
   } catch (error) {
      console.error('Get package request by ID error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch package request',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Update package request (Admin)
// @route   PUT /api/admin/package-requests/:id
// @access  Private (Admin)
export const updatePackageRequest = async (req, res) => {
   try {
      const { id } = req.params;
      const { name, email, phone, travelDate, passengers, totalEstimatedPrice, adminNotes } = req.body;

      const packageRequest = await PackageRequest.findById(id);

      if (!packageRequest) {
         return res.status(404).json({
            success: false,
            message: 'Package request not found',
         });
      }

      // Update customer information fields
      if (name !== undefined) {
         packageRequest.name = name;
      }
      if (email !== undefined) {
         packageRequest.email = email;
      }
      if (phone !== undefined) {
         packageRequest.phone = phone;
      }
      if (travelDate !== undefined) {
         const selectedDate = new Date(travelDate);
         const today = new Date();
         today.setHours(0, 0, 0, 0);

         if (selectedDate <= today) {
            return res.status(400).json({
               success: false,
               message: 'Travel date must be in the future',
            });
         }
         packageRequest.travelDate = selectedDate;
      }
      if (passengers !== undefined) {
         if (passengers.adults && passengers.adults < 1) {
            return res.status(400).json({
               success: false,
               message: 'At least 1 adult traveler is required',
            });
         }
         packageRequest.passengers = {
            adults: passengers.adults || packageRequest.passengers.adults,
            children: passengers.children !== undefined ? passengers.children : packageRequest.passengers.children,
            seniors: passengers.seniors !== undefined ? passengers.seniors : packageRequest.passengers.seniors,
         };
      }

      // Update admin fields
      if (totalEstimatedPrice !== undefined) {
         packageRequest.totalEstimatedPrice = totalEstimatedPrice;
      }
      if (adminNotes !== undefined) {
         packageRequest.adminNotes = adminNotes;
      }

      await packageRequest.save();

      res.status(200).json({
         success: true,
         message: 'Package request updated successfully',
         data: packageRequest.toJSON(),
      });
   } catch (error) {
      console.error('Update package request error:', error);

      if (error.name === 'ValidationError') {
         const errors = Object.values(error.errors).map((err) => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update package request',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Update package request status (Admin)
// @route   PATCH /api/admin/package-requests/:id/status
// @access  Private (Admin)
export const updatePackageRequestStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status) {
         return res.status(400).json({
            success: false,
            message: 'Status is required',
         });
      }

      const validStatuses = ['pending', 'contacted', 'confirmed', 'cancelled', 'completed'];
      if (!validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
         });
      }

      const packageRequest = await PackageRequest.findById(id);

      if (!packageRequest) {
         return res.status(404).json({
            success: false,
            message: 'Package request not found',
         });
      }

      packageRequest.status = status;
      await packageRequest.save();

      res.status(200).json({
         success: true,
         message: `Status updated to ${status} successfully`,
         data: packageRequest.toJSON(),
      });
   } catch (error) {
      console.error('Update package request status error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to update status',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Delete single package request (Admin)
// @route   DELETE /api/admin/package-requests/:id
// @access  Private (Admin)
export const deletePackageRequest = async (req, res) => {
   try {
      const { id } = req.params;

      const packageRequest = await PackageRequest.findById(id);

      if (!packageRequest) {
         return res.status(404).json({
            success: false,
            message: 'Package request not found',
         });
      }

      // Optional: Delete associated bookings if needed
      // You can uncomment below if you want to cascade delete
      /*
      if (packageRequest.flightBookingId) {
         await FlightBooking.findByIdAndDelete(packageRequest.flightBookingId);
      }
      if (packageRequest.trainBookingId) {
         await TrainBooking.findByIdAndDelete(packageRequest.trainBookingId);
      }
      if (packageRequest.busBookingId) {
         await BusBooking.findByIdAndDelete(packageRequest.busBookingId);
      }
      if (packageRequest.carBookingId) {
         await CarBooking.findByIdAndDelete(packageRequest.carBookingId);
      }
      if (packageRequest.hotelBookingId) {
         await HotelBooking.findByIdAndDelete(packageRequest.hotelBookingId);
      }
      */

      await PackageRequest.findByIdAndDelete(id);

      res.status(200).json({
         success: true,
         message: 'Package request deleted successfully',
      });
   } catch (error) {
      console.error('Delete package request error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete package request',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Bulk delete package requests (Admin)
// @route   POST /api/admin/package-requests/bulk-delete
// @access  Private (Admin)
export const bulkDeletePackageRequests = async (req, res) => {
   try {
      const { ids } = req.body;

      if (!ids || !Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of IDs to delete',
         });
      }

      const result = await PackageRequest.deleteMany({
         _id: { $in: ids },
      });

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} package request(s)`,
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete package requests error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete package requests',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};

// @desc    Get package request statistics (Admin)
// @route   GET /api/admin/package-requests/stats
// @access  Private (Admin)
export const getPackageRequestStats = async (req, res) => {
   try {
      const total = await PackageRequest.countDocuments();
      const pending = await PackageRequest.countDocuments({ status: 'pending' });
      const contacted = await PackageRequest.countDocuments({ status: 'contacted' });
      const confirmed = await PackageRequest.countDocuments({ status: 'confirmed' });
      const cancelled = await PackageRequest.countDocuments({ status: 'cancelled' });
      const completed = await PackageRequest.countDocuments({ status: 'completed' });

      // Get recent requests (last 10)
      const recent = await PackageRequest.find()
         .populate('packageId', 'title category')
         .sort({ createdAt: -1 })
         .limit(10);

      res.status(200).json({
         success: true,
         data: {
            stats: {
               total,
               pending,
               contacted,
               confirmed,
               cancelled,
               completed,
            },
            recent,
         },
      });
   } catch (error) {
      console.error('Get package request stats error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch statistics',
         error: process.env.NODE_ENV === 'development' ? error.message : undefined,
      });
   }
};
