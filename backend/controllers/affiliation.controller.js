import AffiliationRequest from '../models/affiliationrequest.js';

// @desc    Create a new affiliation request (Public)
// @route   POST /api/affiliation/request
// @access  Public
export const createAffiliationRequest = async (req, res) => {
   try {
      const {
         companyName,
         contactPersonName,
         email,
         phone,
         alternatePhone,
         companyWebsite,
         businessType,
         address,
         yearsInBusiness,
         numberOfEmployees,
         servicesOffered,
         message,
      } = req.body;

      // Validate required fields
      if (!email || !phone) {
         return res.status(400).json({
            success: false,
            message: 'Phone and email are required fields',
         });
      }

      // Check if affiliation request already exists with same email
      const existingRequest = await AffiliationRequest.findOne({ email });
      if (existingRequest) {
         return res.status(409).json({
            success: false,
            message: 'An affiliation request with this email already exists',
         });
      }

      // Create new affiliation request
      const affiliationRequest = await AffiliationRequest.create({
         companyName,
         contactPersonName,
         email,
         phone,
         alternatePhone,
         companyWebsite,
         businessType,
         address,
         yearsInBusiness,
         numberOfEmployees,
         servicesOffered,
         message,
         status: 'pending',
      });

      res.status(201).json({
         success: true,
         message: 'Affiliation request submitted successfully. We will contact you soon.',
         data: affiliationRequest,
      });
   } catch (error) {
      console.error('Create affiliation request error:', error);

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
         message: 'Failed to submit affiliation request. Please try again.',
      });
   }
};

// @desc    Get all affiliation requests (Admin)
// @route   GET /api/affiliation/all
// @access  Private (Admin)
export const getAllAffiliationRequests = async (req, res) => {
   try {
      const {
         page = 1,
         limit = 10,
         status,
         businessType,
         search,
         sortBy = 'createdAt',
         order = 'desc',
      } = req.query;

      // Build query
      const query = {};

      // Filter by status
      if (status && status !== 'all') {
         query.status = status;
      }

      // Filter by business type
      if (businessType && businessType !== 'all') {
         query.businessType = businessType;
      }

      // Search functionality
      if (search) {
         query.$or = [
            { companyName: { $regex: search, $options: 'i' } },
            { contactPersonName: { $regex: search, $options: 'i' } },
            { email: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
         ];
      }

      // Calculate pagination
      const skip = (parseInt(page) - 1) * parseInt(limit);

      // Sort object
      const sortOrder = order === 'desc' ? -1 : 1;
      const sort = { [sortBy]: sortOrder };

      // Execute query
      const [requests, total] = await Promise.all([
         AffiliationRequest.find(query)
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit))
            .populate('reviewedBy', 'name email'),
         AffiliationRequest.countDocuments(query),
      ]);

      // Calculate total pages
      const totalPages = Math.ceil(total / parseInt(limit));

      res.status(200).json({
         success: true,
         data: requests,
         pagination: {
            currentPage: parseInt(page),
            totalPages,
            totalItems: total,
            itemsPerPage: parseInt(limit),
         },
      });
   } catch (error) {
      console.error('Get affiliation requests error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch affiliation requests',
      });
   }
};

// @desc    Get single affiliation request by ID (Admin)
// @route   GET /api/affiliation/:id
// @access  Private (Admin)
export const getAffiliationRequestById = async (req, res) => {
   try {
      const { id } = req.params;

      const request = await AffiliationRequest.findById(id).populate(
         'reviewedBy',
         'name email'
      );

      if (!request) {
         return res.status(404).json({
            success: false,
            message: 'Affiliation request not found',
         });
      }

      res.status(200).json({
         success: true,
         data: request,
      });
   } catch (error) {
      console.error('Get affiliation request error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid request ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to fetch affiliation request',
      });
   }
};

// @desc    Update affiliation request status (Admin)
// @route   PUT /api/affiliation/:id/status
// @access  Private (Admin)
export const updateAffiliationStatus = async (req, res) => {
   try {
      const { id } = req.params;
      const { status, adminNotes } = req.body;

      // Validate status
      const validStatuses = ['pending', 'approved', 'rejected', 'under-review'];
      if (!status || !validStatuses.includes(status)) {
         return res.status(400).json({
            success: false,
            message: `Status must be one of: ${validStatuses.join(', ')}`,
         });
      }

      // Find and update the request
      const request = await AffiliationRequest.findById(id);

      if (!request) {
         return res.status(404).json({
            success: false,
            message: 'Affiliation request not found',
         });
      }

      // Update fields
      request.status = status;
      if (adminNotes) {
         request.adminNotes = adminNotes;
      }
      request.reviewedBy = req.admin._id;
      request.reviewedAt = new Date();

      await request.save();

      // Populate reviewedBy before sending response
      await request.populate('reviewedBy', 'name email');

      res.status(200).json({
         success: true,
         message: 'Affiliation request status updated successfully',
         data: request,
      });
   } catch (error) {
      console.error('Update affiliation status error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid request ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update affiliation request status',
      });
   }
};

// @desc    Update affiliation request details (Admin)
// @route   PUT /api/affiliation/:id
// @access  Private (Admin)
export const updateAffiliationRequest = async (req, res) => {
   try {
      const { id } = req.params;
      const updateData = req.body;

      // Remove fields that shouldn't be updated directly
      delete updateData.createdAt;
      delete updateData.updatedAt;
      delete updateData._id;

      // Find and update the request
      const request = await AffiliationRequest.findByIdAndUpdate(
         id,
         { $set: updateData },
         {
            new: true,
            runValidators: true,
         }
      ).populate('reviewedBy', 'name email');

      if (!request) {
         return res.status(404).json({
            success: false,
            message: 'Affiliation request not found',
         });
      }

      res.status(200).json({
         success: true,
         message: 'Affiliation request updated successfully',
         data: request,
      });
   } catch (error) {
      console.error('Update affiliation request error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid request ID',
         });
      }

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
         message: 'Failed to update affiliation request',
      });
   }
};

// @desc    Delete affiliation request (Admin)
// @route   DELETE /api/affiliation/:id
// @access  Private (Admin)
export const deleteAffiliationRequest = async (req, res) => {
   try {
      const { id } = req.params;

      const request = await AffiliationRequest.findByIdAndDelete(id);

      if (!request) {
         return res.status(404).json({
            success: false,
            message: 'Affiliation request not found',
         });
      }

      res.status(200).json({
         success: true,
         message: 'Affiliation request deleted successfully',
      });
   } catch (error) {
      console.error('Delete affiliation request error:', error);

      if (error.name === 'CastError') {
         return res.status(400).json({
            success: false,
            message: 'Invalid request ID',
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to delete affiliation request',
      });
   }
};

// @desc    Bulk delete affiliation requests (Admin)
// @route   DELETE /api/affiliation/bulk
// @access  Private (Admin)
export const bulkDeleteAffiliationRequests = async (req, res) => {
   try {
      const { ids } = req.body;

      // Validate ids array
      if (!ids || !Array.isArray(ids) || ids.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of affiliation request IDs to delete',
         });
      }

      // Delete affiliation requests
      const result = await AffiliationRequest.deleteMany({
         _id: { $in: ids },
      });

      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No affiliation requests found to delete',
         });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} affiliation request(s)`,
         deletedCount: result.deletedCount,
      });
   } catch (error) {
      console.error('Bulk delete affiliation requests error:', error);

      res.status(500).json({
         success: false,
         message: 'Failed to delete affiliation requests',
      });
   }
};

// @desc    Get affiliation statistics (Admin)
// @route   GET /api/affiliation/stats
// @access  Private (Admin)
export const getAffiliationStats = async (req, res) => {
   try {
      const stats = await AffiliationRequest.aggregate([
         {
            $group: {
               _id: '$status',
               count: { $sum: 1 },
            },
         },
      ]);

      // Get business type distribution
      const businessTypeStats = await AffiliationRequest.aggregate([
         {
            $group: {
               _id: '$businessType',
               count: { $sum: 1 },
            },
         },
      ]);

      // Get total count
      const totalRequests = await AffiliationRequest.countDocuments();

      // Get recent requests
      const recentRequests = await AffiliationRequest.find()
         .sort({ createdAt: -1 })
         .limit(5)
         .select('companyName contactPersonName email status createdAt');

      // Format stats
      const statusStats = {
         pending: 0,
         approved: 0,
         rejected: 0,
         'under-review': 0,
      };

      stats.forEach((stat) => {
         statusStats[stat._id] = stat.count;
      });

      const businessTypes = {};
      businessTypeStats.forEach((stat) => {
         businessTypes[stat._id] = stat.count;
      });

      res.status(200).json({
         success: true,
         data: {
            totalRequests,
            statusStats,
            businessTypes,
            recentRequests,
         },
      });
   } catch (error) {
      console.error('Get affiliation stats error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch affiliation statistics',
      });
   }
};
