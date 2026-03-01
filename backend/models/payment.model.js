import mongoose from 'mongoose';

/**
 * Payment Settings Schema
 * Stores QR code payment configuration and change history
 */
const paymentSchema = new mongoose.Schema({
   // QR Code Details
   qrCodeUrl: {
      type: String,
      default: null,
      trim: true,
   },
   qrCodePublicId: {
      type: String,
      default: null,
      trim: true,
   },

   // System Status
   isEnabled: {
      type: Boolean,
      default: true,
   },

   // Payment Information
   upiId: {
      type: String,
      default: null,
      trim: true,
      maxlength: [100, 'UPI ID cannot exceed 100 characters'],
   },
   instructions: {
      type: String,
      default: null,
      trim: true,
      maxlength: [1000, 'Instructions cannot exceed 1000 characters'],
   },

   // Change History (Last 10 records)
   changeHistory: [{
      previousQrCodeUrl: {
         type: String,
         trim: true,
      },
      previousQrCodePublicId: {
         type: String,
         trim: true,
      },
      changedBy: {
         type: String,
         required: false,
         trim: true,
      },
      changedAt: {
         type: Date,
         default: Date.now,
      },
      reason: {
         type: String,
         trim: true,
         maxlength: [500, 'Reason cannot exceed 500 characters'],
      },
   }],

}, {
   timestamps: true,
});

// Pre-save middleware to maintain max 10 history records
paymentSchema.pre('save', function () {
   if (this.changeHistory && this.changeHistory.length > 10) {
      // Keep only the last 10 records (newest first)
      this.changeHistory = this.changeHistory.slice(0, 10);
   }
});

// Indexes
paymentSchema.index({ isEnabled: 1 });
paymentSchema.index({ 'changeHistory.changedAt': -1 });

// JSON transformation
paymentSchema.set('toJSON', {
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
