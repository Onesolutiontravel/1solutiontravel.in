import mongoose from 'mongoose';

const affiliationRequestSchema = new mongoose.Schema(
   {
      accountType: {
         type: String,
         required: [true, 'Account type is required'],
         enum: {
            values: ['Business', 'Influencer'],
            message: '{VALUE} is not a valid account type',
         },
         default: 'Business',
      },
      companyName: {
         type: String,
         trim: true,
         minlength: [2, 'Company name must be at least 2 characters long'],
         maxlength: [200, 'Company name cannot exceed 200 characters'],
      },
      contactPersonName: {
         type: String,
         trim: true,
         minlength: [2, 'Name must be at least 2 characters long'],
         maxlength: [100, 'Name cannot exceed 100 characters'],
      },
      email: {
         type: String,
         required: [true, 'Email is required'],
         trim: true,
         lowercase: true,
         validate: {
            validator: function (v) {
               return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
            },
            message: 'Please enter a valid email address',
         },
      },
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
      alternatePhone: {
         type: String,
         trim: true,
         validate: {
            validator: function (v) {
               if (!v) return true; // Optional field
               // Allow international phone numbers (10-15 digits)
               return /^\d{10,15}$/.test(v);
            },
            message: 'Please provide a valid phone number (10-15 digits)',
         },
      },
      companyWebsite: {
         type: String,
         trim: true,
         validate: {
            validator: function (v) {
               if (!v) return true; // Optional field
               return /^(https?:\/\/)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/.test(v);
            },
            message: 'Please enter a valid website URL',
         },
      },
      businessType: {
         type: String,
         enum: {
            values: ['Travel Agency', 'Tour Operator', 'Hotel', 'Transportation', 'Other'],
            message: '{VALUE} is not a valid business type',
         },
      },
      address: {
         street: {
            type: String,
            trim: true,
         },
         city: {
            type: String,
            trim: true,
         },
         state: {
            type: String,
            trim: true,
         },
         country: {
            type: String,
            trim: true,
         },
         zipCode: {
            type: String,
            trim: true,
         },
      },
      yearsInBusiness: {
         type: Number,
         min: [0, 'Years in business cannot be negative'],
         max: [100, 'Years in business seems invalid'],
      },
      numberOfEmployees: {
         type: String,
         enum: {
            values: ['1-10', '11-50', '51-200', '201-500', '500+'],
            message: '{VALUE} is not a valid employee range',
         },
      },
      servicesOffered: {
         type: [String],
         default: [],
      },
      message: {
         type: String,
         trim: true,
         maxlength: [1000, 'Message cannot exceed 1000 characters'],
      },
      status: {
         type: String,
         enum: {
            values: ['pending', 'approved', 'rejected', 'under-review'],
            message: '{VALUE} is not a valid status',
         },
         default: 'pending',
      },
      adminNotes: {
         type: String,
         trim: true,
         maxlength: [500, 'Admin notes cannot exceed 500 characters'],
      },
      reviewedBy: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Admin',
      },
      reviewedAt: {
         type: Date,
      },
   },
   {
      timestamps: true,
   }
);

// Indexes for better query performance
affiliationRequestSchema.index({ email: 1 });
affiliationRequestSchema.index({ status: 1 });
affiliationRequestSchema.index({ createdAt: -1 });

// Virtual for full address
affiliationRequestSchema.virtual('fullAddress').get(function () {
   const parts = [];
   if (this.address.street) parts.push(this.address.street);
   if (this.address.city) parts.push(this.address.city);
   if (this.address.state) parts.push(this.address.state);
   if (this.address.country) parts.push(this.address.country);
   if (this.address.zipCode) parts.push(this.address.zipCode);
   return parts.join(', ');
});

// Ensure virtuals are included in JSON
affiliationRequestSchema.set('toJSON', { virtuals: true });
affiliationRequestSchema.set('toObject', { virtuals: true });

const AffiliationRequest = mongoose.model('AffiliationRequest', affiliationRequestSchema);

export default AffiliationRequest;