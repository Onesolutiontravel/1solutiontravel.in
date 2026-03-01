import Enquiry from '../models/enquiry.model.js';

// @desc    Create a new enquiry (Public)
// @route   POST /api/enquiry/create
// @access  Public
export const createEnquiry = async (req, res) => {
   try {
      const { name, phone, email, destination, travelDate, travelersCount, message } = req.body;

      // Validate required fields
      if (!name || !phone || !email || !destination || !travelDate || !travelersCount) {
         return res.status(400).json({
            success: false,
            message: 'All required fields must be provided (name, phone, email, destination, travelDate, travelersCount)',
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

      // Create new enquiry
      const enquiry = await Enquiry.create({
         name,
         phone,
         email,
         destination,
         travelDate: selectedDate,
         travelersCount,
         message: message || '',
         status: 'pending',
      });

      res.status(201).json({
         success: true,
         message: 'Enquiry submitted successfully! We will contact you soon.',
         data: enquiry,
      });
   } catch (error) {
      console.error('Create enquiry error:', error);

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
         message: 'Failed to submit enquiry. Please try again.',
      });
   }
};

// @desc    Get enquiries with filters and pagination (Admin)
// @route   GET /api/enquiry/all
// @access  Private (Admin)
export const getAllEnquiries = async (req, res) => {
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

      const [enquiries, total] = await Promise.all([
         Enquiry.find(query)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit))
            .populate('assignedTo', 'name email'),
         Enquiry.countDocuments(query),
      ]);

      res.status(200).json({
         success: true,
         data: enquiries,
         pagination: {
            currentPage: parseInt(page),
            totalItems: total,
            itemsPerPage: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
         },
      });
   } catch (error) {
      console.error('Get enquiries error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch enquiries',
      });
   }
};

// @desc    Update enquiry status and optionally assign (Admin)
// @route   PUT /api/enquiry/:id/status
// @access  Private (Admin)
export const updateEnquiryStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status, assignedTo, note } = req.body;

      const validStatuses = ['pending', 'in-progress', 'contacted', 'converted', 'closed'];

      if (!status || !validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Status must be one of: ${validStatuses.join(', ')}`,
         });
      }

      const enquiry = await Enquiry.findById(id).populate('assignedTo', 'name email');

      if (!enquiry) {
         return res.status(404).json({
            success: false,
            message: 'Enquiry not found',
         });
      }

      enquiry.status = status;

      if (assignedTo !== undefined) {
         enquiry.assignedTo = assignedTo || null;
      }

      if (note) {
         enquiry.notes.push({ content: note, addedBy: req.admin._id });
      }

      await enquiry.save();

      res.status(200).json({
         success: true,
         message: 'Enquiry status updated successfully',
         data: enquiry,
      });
   } catch (error) {
      console.error('Update enquiry status error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid enquiry ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update enquiry status',
      });
   }
};

// @desc    Bulk delete enquiries (Admin)
// @route   DELETE /api/enquiry/bulk
// @access  Private (Admin)
export const bulkDeleteEnquiries = async (req, res) => {
   try {
      const { ids } = req.body;

      if (!Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'ids array is required',
         });
      }

      const result = await Enquiry.deleteMany({ _id: { $in: ids } });

      res.status(200).json({
         success: true,
         message: 'Enquiries deleted successfully',
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete enquiries error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete enquiries',
      });
   }
};
