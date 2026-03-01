import Payment from '../models/payment.model.js';
import { extractPublicId, deleteImageFromCloudinary } from '../config/cloudinary.js';

/**
 * Get Payment Settings (Admin Only)
 * Returns full payment configuration including history
 */
export const getPaymentSettings = async (req, res) => {
   try {
      // Find the single payment settings document
      let paymentSettings = await Payment.findOne();

      // Create default document if doesn't exist
      if (!paymentSettings) {
         paymentSettings = new Payment({
            isEnabled: false,
            qrCodeUrl: null,
            qrCodePublicId: null,
            upiId: null,
            instructions: null,
            changeHistory: [],
         });
         await paymentSettings.save();
      }

      res.status(200).json({
         success: true,
         data: paymentSettings.toJSON(),
      });

   } catch (error) {
      console.error('Get payment settings error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch payment settings',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

/**
 * Update Payment Settings (Admin Only)
 * Handles QR code updates, history tracking, and Cloudinary cleanup
 */
export const updatePaymentSettings = async (req, res) => {
   try {
      const { qrCodeUrl, isEnabled, upiId, instructions, reason } = req.body;
      const adminEmail = req.admin?.email || 'Unknown Admin';

      // Find existing settings or create new
      let paymentSettings = await Payment.findOne();

      if (!paymentSettings) {
         paymentSettings = new Payment();
      }

      // Validate: QR code required when enabling system
      if (isEnabled && !qrCodeUrl && !paymentSettings.qrCodeUrl) {
         return res.status(400).json({
            success: false,
            message: 'QR code image is required when enabling payment system',
         });
      }

      // Track QR code changes in history
      if (qrCodeUrl && qrCodeUrl !== paymentSettings.qrCodeUrl) {
         // Add current QR to history before updating
         if (paymentSettings.qrCodeUrl) {
            const historyEntry = {
               previousQrCodeUrl: paymentSettings.qrCodeUrl,
               previousQrCodePublicId: paymentSettings.qrCodePublicId,
               changedBy: adminEmail,
               changedAt: new Date(),
               reason: reason || 'QR code updated',
            };

            // Add to beginning of history array
            paymentSettings.changeHistory.unshift(historyEntry);

            // Delete old QR image from Cloudinary (asynchronously)
            if (paymentSettings.qrCodePublicId) {
               deleteImageFromCloudinary(paymentSettings.qrCodePublicId)
                  .then((result) => {
                     console.log(`Cloudinary deletion: ${result.message}`);
                  })
                  .catch((error) => {
                     console.error('Cloudinary deletion error:', error);
                  });
            }
         }

         // Extract and store new public ID
         const newPublicId = extractPublicId(qrCodeUrl);
         paymentSettings.qrCodeUrl = qrCodeUrl;
         paymentSettings.qrCodePublicId = newPublicId;
      }

      // Update other fields
      if (typeof isEnabled !== 'undefined') {
         paymentSettings.isEnabled = isEnabled;
      }
      if (typeof upiId !== 'undefined') {
         paymentSettings.upiId = upiId || null;
      }
      if (typeof instructions !== 'undefined') {
         paymentSettings.instructions = instructions || null;
      }

      // Save (pre-save hook will limit history to 10 records)
      await paymentSettings.save();

      res.status(200).json({
         success: true,
         message: 'Payment settings updated successfully',
         data: paymentSettings.toJSON(),
      });

   } catch (error) {
      console.error('Update payment settings error:', error);

      // Handle validation errors
      if (error.name === 'ValidationError') {
         const validationErrors = Object.values(error.errors).map(err => err.message);
         return res.status(400).json({
            success: false,
            message: 'Validation failed',
            validationErrors,
         });
      }

      res.status(500).json({
         success: false,
         message: 'Failed to update payment settings',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};

/**
 * Get Active QR Code (Public)
 * Returns only active payment information for customer display
 */
export const getActiveQRCode = async (req, res) => {
   try {
      // Fetch payment settings
      const paymentSettings = await Payment.findOne();

      // Check if payment system is configured and enabled
      if (!paymentSettings || !paymentSettings.isEnabled || !paymentSettings.qrCodeUrl) {
         return res.status(404).json({
            success: false,
            message: 'Payment system is currently unavailable',
         });
      }

      // Return only public-facing data (exclude sensitive info)
      res.status(200).json({
         success: true,
         data: {
            qrCodeUrl: paymentSettings.qrCodeUrl,
            upiId: paymentSettings.upiId,
            instructions: paymentSettings.instructions,
            isEnabled: paymentSettings.isEnabled,
         },
      });

   } catch (error) {
      console.error('Get active QR code error:', error);
      res.status(500).json({
         success: false,
         message: 'Failed to fetch payment information',
         ...(process.env.NODE_ENV === 'development' && { error: error.message }),
      });
   }
};
