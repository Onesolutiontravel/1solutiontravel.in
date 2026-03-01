import PhoneSubmission from '../models/phonesubmission.model.js';

// @desc    Submit phone number (Public)
// @route   POST /api/phone/submit
// @access  Public
export const submitPhone = async (req, res) => {
   try {
      const { phone, email, campaignId } = req.body;

      // Validate required field
      if (!phone) {
         return res.status(400).json({
            success: false,
            message: 'Phone number is required',
         });
      }

      // Check if phone already exists
      const existingSubmission = await PhoneSubmission.findOne({ phone });
      if (existingSubmission) {
         return res.status(200).json({
            success: true,
            message: 'Phone number already registered. We will contact you soon!',
            data: existingSubmission,
         });
      }

      // Create new phone submission
      const submissionData = {
         phone,
         campaignId: campaignId || 'general',
         source: 'marketing_campaign',
         status: 'pending',
      };

      // Add email if provided
      if (email && email.trim()) {
         submissionData.email = email.trim();
      }

      const phoneSubmission = await PhoneSubmission.create(submissionData);

      res.status(201).json({
         success: true,
         message: 'Phone number submitted successfully! We will contact you soon.',
         data: phoneSubmission,
      });
   } catch (error) {
      console.error('Submit phone error:', error);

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
         message: 'Failed to submit phone number. Please try again.',
      });
   }
};

// @desc    Get phone submissions with filters and pagination (Admin)
// @route   GET /api/phone/all
// @access  Private (Admin)
export const getAllPhoneSubmissions = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         status,
         campaignId,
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

      if (campaignId) {
         query.campaignId = campaignId;
      }

      if (search) {
         query.phone = { $regex: search, $options: 'i' };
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

      const [submissions, total] = await Promise.all([
         PhoneSubmission.find(query).sort(sort).skip(skip).limit(parseInt(limit)),
         PhoneSubmission.countDocuments(query),
      ]);

      res.status(200).json({
         success: true,
         data: submissions,
         pagination: {
            currentPage: parseInt(page),
            totalItems: total,
            itemsPerPage: parseInt(limit),
            totalPages: Math.ceil(total / parseInt(limit)),
         },
      });
   } catch (error) {
      console.error('Get phone submissions error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch phone submissions',
      });
   }
};

// @desc    Update phone submission status (Admin)
// @route   PUT /api/phone/:id/status
// @access  Private (Admin)
export const updatePhoneSubmissionStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status } = req.body;

      const validStatuses = ['pending', 'contacted', 'completed'];

      if (!status || !validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Status must be one of: ${validStatuses.join(', ')}`,
         });
      }

      const submission = await PhoneSubmission.findById(id);

      if (!submission) {
         return res.status(404).json({
            success: false,
            message: 'Phone submission not found',
         });
      }

      submission.status = status;
      await submission.save();

      res.status(200).json({
         success: true,
         message: 'Phone submission status updated successfully',
         data: submission,
      });
   } catch (error) {
      console.error('Update phone submission status error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid phone submission ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update phone submission status',
      });
   }
};

// @desc    Bulk delete phone submissions (Admin)
// @route   DELETE /api/phone/bulk
// @access  Private (Admin)
export const bulkDeletePhoneSubmissions = async (req, res) => {
   try {
      const { ids } = req.body;

      if (!Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'ids array is required',
         });
      }

      const result = await PhoneSubmission.deleteMany({ _id: { $in: ids } });

      res.status(200).json({
         success: true,
         message: 'Phone submissions deleted successfully',
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete phone submissions error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete phone submissions',
      });
   }
};
