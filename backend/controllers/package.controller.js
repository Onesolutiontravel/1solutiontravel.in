import Package from '../models/package.model.js';
import { extractPublicId, deleteMultipleImagesFromCloudinary } from '../config/cloudinary.js';
import {
   updatePackageSequence,
   updatePackageWithSequenceAndData,
} from '../utils/packageSequence.js';
import { buildPackageSearchFilter } from '../utils/packageSearch.js';

// @desc    Create a new package
// @route   POST /api/admin/packages
// @access  Private (Admin)
export const createPackage = async (req, res) => {
   try {
      const {
         title,
         category,
         duration,
         highlights,
         startingPrice,
         description,
         images,
         sequence,
      } = req.body;

      // Validate required fields (only title and description are mandatory)
      if (!title || !description) {
         return res.status(400).json({
            success: false,
            message: 'Please provide all required fields: title and description',
         });
      }

      // Extract publicIds from image URLs
      const publicIds = [];
      if (images && Array.isArray(images)) {
         for (const imageUrl of images) {
            const publicId = extractPublicId(imageUrl);
            if (publicId) {
               publicIds.push(publicId);
            } else {
               console.error(`Failed to extract publicId from URL: ${imageUrl}`);
            }
         }
      }

      let normalizedSequence;
      if (sequence !== undefined && sequence !== null && sequence !== '') {
         normalizedSequence = Number(sequence);

         if (!Number.isInteger(normalizedSequence) || normalizedSequence < 1) {
            return res.status(400).json({
               success: false,
               message: 'Sequence must be a positive integer greater than or equal to 1',
            });
         }

         const maxSequenceDoc = await Package.findOne({})
            .sort({ sequence: -1 })
            .select('sequence')
            .lean();

         const maxAllowedSequence = Number.isInteger(maxSequenceDoc?.sequence)
            ? maxSequenceDoc.sequence + 1
            : 1;

         if (normalizedSequence > maxAllowedSequence) {
            return res.status(400).json({
               success: false,
               message: `Sequence cannot exceed ${maxAllowedSequence} when creating a package`,
            });
         }
      }

      // Create new package
      const packagePayload = {
         title,
         category,
         duration,
         highlights: highlights || [],
         startingPrice,
         description,
         images: images || [],
         publicIds: publicIds,
      };

      if (normalizedSequence !== undefined) {
         packagePayload.sequence = normalizedSequence;
      }

      const newPackage = new Package(packagePayload);

      // Save to database
      await newPackage.save();

      res.status(201).json({
         success: true,
         message: 'Package created successfully',
         package: newPackage.toJSON(),
      });

   } catch (error) {
      console.error('Create package error:', error);

      if (error.code === 11000 && error.keyPattern?.sequence) {
         return res.status(409).json({
            success: false,
            message: 'Sequence is already in use. Please choose a different sequence number.',
         });
      }

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const validationErrors = Object.values(error.errors).map(err => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation failed. Please check the required fields.',
            validationErrors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to create package. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Get all packages with filtering and pagination
// @route   GET /api/admin/packages
// @access  Private (Admin)
export const getAllPackages = async (req, res) => {
   try {
      const {
         category,
         minPrice,
         maxPrice,
         search,
         startDate,
         endDate,
         sortBy = 'sequence',
         sortOrder = 'asc',
         page = 1,
         limit = 10
      } = req.query;

      // Build filter query
      const filter = {};

      if (category) {
         filter.category = category;
      }

      if (minPrice || maxPrice) {
         filter.startingPrice = {};
         if (minPrice) filter.startingPrice.$gte = Number(minPrice);
         if (maxPrice) filter.startingPrice.$lte = Number(maxPrice);
      }

      // Date range filter for createdAt
      if (startDate || endDate) {
         filter.createdAt = {};
         if (startDate) {
            // Start of the day for startDate
            const start = new Date(startDate);
            start.setHours(0, 0, 0, 0);
            filter.createdAt.$gte = start;
         }
         if (endDate) {
            // End of the day for endDate
            const end = new Date(endDate);
            end.setHours(23, 59, 59, 999);
            filter.createdAt.$lte = end;
         }
      }

      const { searchFilter } = buildPackageSearchFilter(search);
      if (searchFilter) {
         filter.$and = [...(filter.$and || []), searchFilter];
      }

      // Calculate pagination
      const pageNum = Number.parseInt(page, 10);
      const limitNum = Number.parseInt(limit, 10);
      const skip = (pageNum - 1) * limitNum;

      const allowedSortFields = new Set(['sequence', 'createdAt', 'title', 'startingPrice', 'category']);
      const normalizedSortBy = allowedSortFields.has(sortBy) ? sortBy : 'sequence';
      const normalizedSortOrder = sortOrder === 'desc' ? -1 : 1;

      // Always keep a deterministic fallback order for stable pagination.
      const sort = {
         [normalizedSortBy]: normalizedSortOrder,
      };

      if (normalizedSortBy !== 'sequence') {
         sort.sequence = 1;
      }

      if (normalizedSortBy !== 'createdAt') {
         sort.createdAt = -1;
      }

      // Execute query with pagination
      const [packages, totalPackages] = await Promise.all([
         Package.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limitNum),
         Package.countDocuments(filter),
      ]);

      // Calculate pagination info
      const totalPages = Math.ceil(totalPackages / limitNum);

      res.status(200).json({
         success: true,
         count: packages.length,
         totalPackages,
         currentPage: pageNum,
         totalPages,
         sortBy: normalizedSortBy,
         sortOrder: normalizedSortOrder === 1 ? 'asc' : 'desc',
         packages: packages.map(pkg => pkg.toJSON()),
      });

   } catch (error) {
      console.error('Get all packages error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch packages. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Get single package by ID
// @route   GET /api/admin/packages/:id
// @access  Private (Admin)
export const getPackageById = async (req, res) => {
   try {
      const { id } = req.params;

      // Validate ID format
      if (!id.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid package ID format',
         });
      }

      // Find package by ID
      const package_ = await Package.findById(id);

      if (!package_) {
         return res.status(404).json({
            success: false,
            message: 'Package not found',
         });
      }

      res.status(200).json({
         success: true,
         package: package_.toJSON(),
      });

   } catch (error) {
      console.error('Get package by ID error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch package. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Update package by ID
// @route   PUT /api/admin/packages/:id
// @access  Private (Admin)
export const updatePackage = async (req, res) => {
   try {
      const { id } = req.params;
      const updateData = { ...req.body };

      // Validate ID format
      if (!id.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid package ID format',
         });
      }

      const hasSequenceUpdate = Object.prototype.hasOwnProperty.call(updateData, 'sequence');
      const sequenceValue = hasSequenceUpdate ? updateData.sequence : undefined;

      if (hasSequenceUpdate) {
         delete updateData.sequence;
      }

      // If images are being updated, extract publicIds
      if (updateData.images && Array.isArray(updateData.images)) {
         const publicIds = [];
         for (const imageUrl of updateData.images) {
            const publicId = extractPublicId(imageUrl);
            if (publicId) {
               publicIds.push(publicId);
            } else {
               console.error(`Failed to extract publicId from URL: ${imageUrl}`);
            }
         }
         updateData.publicIds = publicIds;
      }

      const hasNonSequenceUpdates = Object.keys(updateData).length > 0;

      if (!hasSequenceUpdate && !hasNonSequenceUpdates) {
         return res.status(400).json({
            success: false,
            message: 'No valid fields provided for update',
         });
      }

      if (hasSequenceUpdate) {
         const updateResult = hasNonSequenceUpdates
            ? await updatePackageWithSequenceAndData(id, sequenceValue, updateData)
            : await updatePackageSequence(id, sequenceValue);

         return res.status(200).json({
            success: true,
            message: updateResult?.swapped
               ? (hasNonSequenceUpdates
                  ? 'Package updated successfully and sequence swapped'
                  : 'Package sequence swapped successfully')
               : (hasNonSequenceUpdates
                  ? 'Package updated successfully'
                  : 'Package sequence updated successfully'),
            package: updateResult.package?.toJSON(),
            sequenceSwapped: Boolean(updateResult?.swapped),
            previousSequence: updateResult?.previousSequence,
            newSequence: updateResult?.newSequence,
         });
      }

      // Check if package exists (sequence service already validates this path when used)
      const existingPackage = await Package.findById(id).select('_id');
      if (!existingPackage) {
         return res.status(404).json({
            success: false,
            message: 'Package not found',
         });
      }

      // Update package with new data
      const updatedPackage = await Package.findByIdAndUpdate(
         id,
         { $set: updateData },
         {
            new: true, // Return updated document
            runValidators: true, // Run model validators
         }
      );

      res.status(200).json({
         success: true,
         message: 'Package updated successfully',
         package: updatedPackage.toJSON(),
      });

   } catch (error) {
      console.error('Update package error:', error);

      if (error.statusCode) {
         return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            code: error.code,
         });
      }

      if (error.code === 11000 && error.keyPattern?.sequence) {
         return res.status(409).json({
            success: false,
            message: 'Sequence is already in use. Please retry your request.',
         });
      }

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const validationErrors = Object.values(error.errors).map(err => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation failed. Please check the required fields.',
            validationErrors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update package. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Delete package by ID
// @route   DELETE /api/admin/packages/:id
// @access  Private (Admin)
export const deletePackage = async (req, res) => {
   try {
      const { id } = req.params;

      // Validate ID format
      if (!id.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid package ID format',
         });
      }

      // Find and delete package
      const deletedPackage = await Package.findByIdAndDelete(id);

      if (!deletedPackage) {
         return res.status(404).json({
            success: false,
            message: 'Package not found',
         });
      }

      // Delete images from Cloudinary asynchronously (non-blocking)
      if (deletedPackage.publicIds && deletedPackage.publicIds.length > 0) {
         deleteMultipleImagesFromCloudinary(deletedPackage.publicIds)
            .then((result) => {
               console.log(`Cloudinary deletion for package ${id}: ${result.successful} successful, ${result.failed} failed`);
            })
            .catch((error) => {
               console.error('Cloudinary deletion error:', error);
            });
      }

      res.status(200).json({
         success: true,
         message: 'Package deleted successfully',
         package: deletedPackage.toJSON(),
      });

   } catch (error) {
      console.error('Delete package error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete package. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Bulk delete packages by IDs
// @route   POST /api/admin/packages/bulk-delete
// @access  Private (Admin)
export const bulkDeletePackages = async (req, res) => {
   try {
      const { packageIds } = req.body;

      // Validate request body
      if (!packageIds || !Array.isArray(packageIds) || packageIds.length === 0) {
         return res.status(400).json({
            success: false,
            message: 'Please provide an array of package IDs to delete',
         });
      }

      // Validate all IDs format
      const invalidIds = packageIds.filter(id => !id.match(/^[0-9a-fA-F]{24}$/));
      if (invalidIds.length > 0) {
         return res.status(400).json({
            success: false,
            message: 'Invalid package ID format',
            invalidIds,
         });
      }

      // Fetch packages to get publicIds before deletion
      const packages = await Package.find({ _id: { $in: packageIds } }).select('publicIds');
      const allPublicIds = packages
         .flatMap(pkg => pkg.publicIds || [])
         .filter(Boolean);

      // Bulk delete packages
      const result = await Package.deleteMany({
         _id: { $in: packageIds }
      });

      // Check if any packages were deleted
      if (result.deletedCount === 0) {
         return res.status(404).json({
            success: false,
            message: 'No packages found to delete',
         });
      }

      // Delete images from Cloudinary asynchronously (non-blocking)
      if (allPublicIds.length > 0) {
         deleteMultipleImagesFromCloudinary(allPublicIds)
            .then((cloudinaryResult) => {
               console.log(`Cloudinary bulk deletion: ${cloudinaryResult.successful} successful, ${cloudinaryResult.failed} failed`);
            })
            .catch((error) => {
               console.error('Cloudinary bulk deletion error:', error);
            });
      }

      res.status(200).json({
         success: true,
         message: `Successfully deleted ${result.deletedCount} package(s)`,
         deletedCount: result.deletedCount,
         requestedCount: packageIds.length,
      });

   } catch (error) {
      console.error('Bulk delete packages error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to delete packages. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// ==================== PUBLIC API ENDPOINTS ====================

// @desc    Get all packages for public (no authentication required)
// @route   GET /api/packages
// @access  Public
export const getPublicPackages = async (req, res) => {
   try {
      const {
         category,
         minPrice,
         maxPrice,
         search,
         cursor,
         limit = 12
      } = req.query;

      // Build filter query
      const filter = {};

      // Category filter
      if (category && category !== 'All') {
         filter.category = category;
      }

      // Price range filter
      if (minPrice || maxPrice) {
         filter.startingPrice = {};
         if (minPrice) filter.startingPrice.$gte = Number(minPrice);
         if (maxPrice) filter.startingPrice.$lte = Number(maxPrice);
      }

      // Search filter (exact phrase first, then all-token match)
      const { normalizedSearch, searchFilter } = buildPackageSearchFilter(search);
      if (searchFilter) {
         filter.$and = [...(filter.$and || []), searchFilter];
      }

      const limitNum = Number.parseInt(limit, 10);
      const normalizedLimit = Number.isInteger(limitNum)
         ? Math.min(Math.max(limitNum, 1), 50)
         : 12;

      let normalizedCursor = null;
      if (cursor !== undefined && cursor !== null && cursor !== '') {
         const parsedCursor = Number.parseInt(cursor, 10);

         if (!Number.isInteger(parsedCursor) || parsedCursor < 0) {
            return res.status(400).json({
               success: false,
               message: 'Cursor must be a non-negative integer',
            });
         }

         normalizedCursor = parsedCursor;
         filter.sequence = {
            ...(filter.sequence || {}),
            $gt: normalizedCursor,
         };
      }

      // Always return packages in deterministic sequence order for frontend display.
      const sort = { sequence: 1, createdAt: -1 };

      // Cursor pagination: request one extra document to detect whether another page exists.
      const fetchedPackages = await Package.find(filter)
         .select('-__v')
         .sort(sort)
         .limit(normalizedLimit + 1)
         .lean();

      const hasNextPage = fetchedPackages.length > normalizedLimit;
      const packages = hasNextPage
         ? fetchedPackages.slice(0, normalizedLimit)
         : fetchedPackages;
      const nextCursor = hasNextPage && packages.length > 0
         ? packages[packages.length - 1].sequence
         : null;

      res.status(200).json({
         success: true,
         data: {
            packages,
            pagination: {
               mode: 'cursor',
               cursor: normalizedCursor,
               nextCursor,
               packagesPerPage: normalizedLimit,
               deliveredCount: packages.length,
               hasNextPage,
               hasPrevPage: normalizedCursor !== null,
            },
            filters: {
               category: category || 'All',
               minPrice: minPrice ? Number(minPrice) : null,
               maxPrice: maxPrice ? Number(maxPrice) : null,
               search: normalizedSearch || null,
               sortBy: 'sequence',
               sortOrder: 'asc',
            },
         },
      });

   } catch (error) {
      console.error('Get public packages error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch packages. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

// @desc    Get single package by ID for public
// @route   GET /api/packages/:id
// @access  Public
export const getPublicPackageById = async (req, res) => {
   try {
      const { id } = req.params;

      // Validate ID format
      if (!id.match(/^[0-9a-fA-F]{24}$/)) {
         return res.status(400).json({
            success: false,
            message: 'Invalid package ID format',
         });
      }

      // Find package by ID
      const package_ = await Package.findById(id).select('-__v').lean();

      if (!package_) {
         return res.status(404).json({
            success: false,
            message: 'Package not found',
         });
      }

      res.status(200).json({
         success: true,
         data: {
            package: package_,
         },
      });

   } catch (error) {
      console.error('Get public package by ID error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch package. Please try again.',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};
