import TripRequest from '../models/triprequest.js';
import { sendTripRequestConfirmationEmail } from '../utils/emailQueue.js';

// @desc    Create a new trip planning request (Public)
// @route   POST /api/trip/request
// @access  Public
export const createTripRequest = async (req, res) => {
   try {
      const { email, phone, destination, name, description } = req.body;

      // Validate required fields
      if (!email || !phone || !destination || !name || !description) {
         return res.status(400).json({
            success: false,
            message: 'All fields are required (email, phone, destination, name, description)',
         });
      }

      // Create new trip request
      const tripRequest = await TripRequest.create({
         email,
         phone,
         destination,
         name,
         description,
         status: 'pending',
      });

      res.status(201).json({
         success: true,
         message: 'Trip planning request submitted successfully. We will contact you soon!',
         data: tripRequest,
      });

      // Fire-and-forget confirmation email
      if (email) {
         sendTripRequestConfirmationEmail(email, name, [
            { label: 'Destination', value: destination },
            { label: 'Description', value: description.length > 150 ? description.substring(0, 150) + '...' : description },
            { label: 'Phone', value: phone },
         ]);
      }
   } catch (error) {
      console.error('Create trip request error:', error);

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
         message: 'Failed to submit trip planning request. Please try again.',
      });
   }
};

// @desc    Get trip requests with filters and pagination (Admin)
// @route   GET /api/trip/all
// @access  Private (Admin)
export const getAllTripRequests = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         status,
         search,
         startDate,
         endDate,
         sortBy = 'createdAt',
         order = 'desc',
      } = req.query;

      const query = {};

      if (status && status !== 'all') {
         query.status = status;
      }

      if (search) {
         const regex = { $regex: search, $options: 'i' };
         query.$or = [
            { name: regex },
            { email: regex },
            { phone: regex },
            { destination: regex },
         ];
      }

      if (startDate || endDate) {
         query.createdAt = {};

         if (startDate) {
            const parsedStart = new Date(startDate);
            if (Number.isNaN(parsedStart.getTime())) {
               return res.status(400).json({
                  success: false,
                  message: 'Invalid startDate. Use a valid date string.',
               });
            }
            query.createdAt.$gte = parsedStart;
         }

         if (endDate) {
            const parsedEnd = new Date(endDate);
            if (Number.isNaN(parsedEnd.getTime())) {
               return res.status(400).json({
                  success: false,
                  message: 'Invalid endDate. Use a valid date string.',
               });
            }
            parsedEnd.setHours(23, 59, 59, 999);
            query.createdAt.$lte = parsedEnd;
         }
      }

      const skip = (parseInt(page) - 1) * parseInt(limit);
      const sortOrder = order === 'asc' ? 1 : -1;
      const sort = { [sortBy]: sortOrder };

      const [requests, total] = await Promise.all([
         TripRequest.find(query).sort(sort).skip(skip).limit(parseInt(limit)),
         TripRequest.countDocuments(query),
      ]);

      res.status(200).json({
         success: true,
         data: requests,
         pagination: {
            currentPage: parseInt(page),
            totalItems: total,
            itemsPerPage: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
         },
      });
   } catch (error) {
      console.error('Get trip requests error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch trip requests',
      });
   }
};

// @desc    Update trip request status (Admin)
// @route   PUT /api/trip/:id/status
// @access  Private (Admin)
export const updateTripRequestStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;

      const validStatuses = ['pending', 'contacted', 'completed', 'cancelled'];

      if (!status || !validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Status must be one of: ${validStatuses.join(', ')}`,
         });
      }

      const request = await TripRequest.findById(id);

      if (!request) {
         return res.status(404).json({
            success: false,
            message: 'Trip request not found',
         });
      }

      request.status = status;

      if (adminNotes !== undefined) {
         request.adminNotes = adminNotes;
      }

      await request.save();

      res.status(200).json({
         success: true,
         message: 'Trip request status updated successfully',
         data: request,
      });
   } catch (error) {
      console.error('Update trip request status error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid trip request ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update trip request status',
      });
   }
};

// @desc    Bulk delete trip requests (Admin)
// @route   DELETE /api/trip/bulk
// @access  Private (Admin)
export const bulkDeleteTripRequests = async (req, res) => {
   try {
      const { ids } = req.body;

      if (!Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'ids array is required',
         });
      }

      const result = await TripRequest.deleteMany({ _id: { $in: ids } });

      res.status(200).json({
         success: true,
         message: 'Trip requests deleted successfully',
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete trip requests error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete trip requests',
      });
   }
};
