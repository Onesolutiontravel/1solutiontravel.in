import mongoose from 'mongoose';

const phoneSubmissionSchema = new mongoose.Schema(
   {
      phone: {
         type: String,
         required: [true, 'Phone number is required'],
         trim: true,
         validate: {
            validator: function (v) {
               // Allow international phone numbers (10-15 digits)
               return /^\d{10,15}$/.test(v);
            },
            message: 'Please provide a valid phone number (10-15 digits)',
         },
      },
      email: {
         type: String,
         trim: true,
         lowercase: true,
         validate: {
            validator: function (v) {
               // Optional email validation - only validate if provided
               if (!v) return true;
               return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
            },
            message: 'Please provide a valid email address',
         },
      },
      source: {
         type: String,
         default: 'marketing_campaign',
         trim: true,
      },
      campaignId: {
         type: String,
         trim: true,
      },
      status: {
         type: String,
         enum: {
            values: ['pending', 'contacted', 'completed'],
            message: '{VALUE} is not a valid status',
         },
         default: 'pending',
      },
   },
   {
      timestamps: true,
   }
);

// Indexes for better query performance
phoneSubmissionSchema.index({ phone: 1 });
phoneSubmissionSchema.index({ status: 1 });
phoneSubmissionSchema.index({ createdAt: -1 });

const PhoneSubmission = mongoose.model('PhoneSubmission', phoneSubmissionSchema);

export default PhoneSubmission;
