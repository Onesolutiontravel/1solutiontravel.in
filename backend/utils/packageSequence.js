import mongoose from 'mongoose';
import Package from '../models/package.model.js';

const SEQUENCE_ERROR_CODES = {
   INVALID_PACKAGE_ID: 'INVALID_PACKAGE_ID',
   INVALID_SEQUENCE: 'INVALID_SEQUENCE',
   PACKAGE_NOT_FOUND: 'PACKAGE_NOT_FOUND',
   SEQUENCE_OUT_OF_RANGE: 'SEQUENCE_OUT_OF_RANGE',
   DUPLICATE_SEQUENCE: 'DUPLICATE_SEQUENCE',
   CONCURRENT_SEQUENCE_UPDATE: 'CONCURRENT_SEQUENCE_UPDATE',
   INVALID_EXISTING_SEQUENCE: 'INVALID_EXISTING_SEQUENCE',
};

const createSequenceError = (statusCode, message, code) => {
   const error = new Error(message);
   error.statusCode = statusCode;
   error.code = code;
   return error;
};

const isPositiveInteger = value => Number.isInteger(value) && value >= 1;

const getMaxSequence = async session => {
   const maxSequenceDoc = await Package.findOne({})
      .sort({ sequence: -1 })
      .select('sequence')
      .session(session)
      .lean();

   return isPositiveInteger(maxSequenceDoc?.sequence)
      ? maxSequenceDoc.sequence
      : 0;
};

const normalizeSequenceValue = value => {
   const parsedSequence = Number(value);

   if (!isPositiveInteger(parsedSequence)) {
      throw createSequenceError(
         400,
         'Sequence must be a positive integer greater than or equal to 1',
         SEQUENCE_ERROR_CODES.INVALID_SEQUENCE
      );
   }

   return parsedSequence;
};

const executeSequenceUpdate = async ({ packageId, parsedSequence, session }) => {
   const currentPackage = await Package.findById(packageId).session(session);

   if (!currentPackage) {
      throw createSequenceError(
         404,
         'Package not found',
         SEQUENCE_ERROR_CODES.PACKAGE_NOT_FOUND
      );
   }

   if (!isPositiveInteger(currentPackage.sequence)) {
      throw createSequenceError(
         409,
         'Current package has an invalid sequence. Please run sequence backfill before updating.',
         SEQUENCE_ERROR_CODES.INVALID_EXISTING_SEQUENCE
      );
   }

   const maxSequence = await getMaxSequence(session);
   if (parsedSequence > maxSequence) {
      throw createSequenceError(
         400,
         `Sequence cannot exceed ${maxSequence} for updates`,
         SEQUENCE_ERROR_CODES.SEQUENCE_OUT_OF_RANGE
      );
   }

   const previousSequence = currentPackage.sequence;

   if (previousSequence === parsedSequence) {
      return {
         package: currentPackage,
         swapped: false,
         previousSequence,
         newSequence: parsedSequence,
      };
   }

   const targetPackage = await Package.findOne({
      sequence: parsedSequence,
      _id: { $ne: currentPackage._id },
   }).session(session);

   if (targetPackage) {
      // Keep temporary sequence unique and outside positive production range.
      const temporarySequence = -(maxSequence + previousSequence + 1);

      await Package.updateOne(
         { _id: currentPackage._id },
         { $set: { sequence: temporarySequence } },
         { session }
      );

      await Package.updateOne(
         { _id: targetPackage._id },
         { $set: { sequence: previousSequence } },
         { session }
      );

      await Package.updateOne(
         { _id: currentPackage._id },
         { $set: { sequence: parsedSequence } },
         { session }
      );

      const refreshedPackage = await Package.findById(packageId).session(session);

      return {
         package: refreshedPackage,
         swapped: true,
         previousSequence,
         newSequence: parsedSequence,
         swappedWithPackageId: targetPackage._id,
         swappedWithPreviousSequence: targetPackage.sequence,
      };
   }

   currentPackage.sequence = parsedSequence;
   await currentPackage.save({ session });

   return {
      package: currentPackage,
      swapped: false,
      previousSequence,
      newSequence: parsedSequence,
   };
};

const wrapDuplicateSequenceError = error => {
   if (error.code !== 11000) {
      throw error;
   }

   throw createSequenceError(
      409,
      'Sequence is already in use due to a concurrent update. Please retry.',
      SEQUENCE_ERROR_CODES.CONCURRENT_SEQUENCE_UPDATE
   );
};

export const updatePackageSequence = async (packageId, newSequenceValue) => {
   if (!mongoose.Types.ObjectId.isValid(packageId)) {
      throw createSequenceError(
         400,
         'Invalid package ID format',
         SEQUENCE_ERROR_CODES.INVALID_PACKAGE_ID
      );
   }

   const parsedSequence = normalizeSequenceValue(newSequenceValue);

   const session = await mongoose.startSession();

   try {
      let result;

      await session.withTransaction(async () => {
         result = await executeSequenceUpdate({
            packageId,
            parsedSequence,
            session,
         });
      });

      return result;
   } catch (error) {
      wrapDuplicateSequenceError(error);
   } finally {
      await session.endSession();
   }
};

export const updatePackageWithSequenceAndData = async (
   packageId,
   newSequenceValue,
   updateData = {}
) => {
   if (!mongoose.Types.ObjectId.isValid(packageId)) {
      throw createSequenceError(
         400,
         'Invalid package ID format',
         SEQUENCE_ERROR_CODES.INVALID_PACKAGE_ID
      );
   }

   const parsedSequence = normalizeSequenceValue(newSequenceValue);
   const hasNonSequenceUpdates = Object.keys(updateData).length > 0;

   const session = await mongoose.startSession();

   try {
      let sequenceResult;
      let finalPackage;

      await session.withTransaction(async () => {
         sequenceResult = await executeSequenceUpdate({
            packageId,
            parsedSequence,
            session,
         });

         finalPackage = sequenceResult.package;

         if (hasNonSequenceUpdates) {
            finalPackage = await Package.findByIdAndUpdate(
               packageId,
               { $set: updateData },
               {
                  new: true,
                  runValidators: true,
                  session,
               }
            );

            if (!finalPackage) {
               throw createSequenceError(
                  404,
                  'Package not found',
                  SEQUENCE_ERROR_CODES.PACKAGE_NOT_FOUND
               );
            }
         }
      });

      return {
         package: finalPackage,
         swapped: Boolean(sequenceResult?.swapped),
         previousSequence: sequenceResult?.previousSequence,
         newSequence: sequenceResult?.newSequence,
         swappedWithPackageId: sequenceResult?.swappedWithPackageId,
         swappedWithPreviousSequence: sequenceResult?.swappedWithPreviousSequence,
      };
   } catch (error) {
      wrapDuplicateSequenceError(error);
   } finally {
      await session.endSession();
   }
};

export { SEQUENCE_ERROR_CODES };
