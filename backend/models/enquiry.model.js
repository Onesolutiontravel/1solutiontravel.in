import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
   {
      content: {
         type: String,
         required: [true, 'Note content is required'],
         trim: true,
      },
      addedBy: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Admin',
         required: true,
      },
      addedAt: {
         type: Date,
         default: Date.now,
      },
   },
   { _id: true }
);

const enquirySchema = new mongoose.Schema(
   {
      userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         default: null, // Optional - for guest enquiries
      },
      name: {
         type: String,
         required: [true, 'Name is required'],
         trim: true,
         minlength: [2, 'Name must be at least 2 characters long'],
         maxlength: [100, 'Name cannot exceed 100 characters'],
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
      email: {
         type: String,
         required: [true, 'Email is required'],
         trim: true,
         lowercase: true,
         match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address',
         ],
      },
      destination: {
         type: String,
         required: [true, 'Destination is required'],
         trim: true,
         maxlength: [200, 'Destination cannot exceed 200 characters'],
      },
      travelDate: {
         type: Date,
         required: [true, 'Travel date is required'],
         validate: {
            validator: function (value) {
               // Travel date should be in the future
               return value > new Date();
            },
            message: 'Travel date must be in the future',
         },
      },
      travelersCount: {
         type: Number,
         required: [true, 'Number of travelers is required'],
         min: [1, 'At least 1 traveler is required'],
         max: [100, 'Cannot exceed 100 travelers'],
      },
      message: {
         type: String,
         trim: true,
         maxlength: [2000, 'Message cannot exceed 2000 characters'],
         default: '',
      },
      status: {
         type: String,
         enum: {
            values: ['pending', 'in-progress', 'contacted', 'converted', 'closed'],
            message: '{VALUE} is not a valid status',
         },
         default: 'pending',
      },
      assignedTo: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Admin',
         default: null, // Optional - can be unassigned
      },
      notes: {
         type: [noteSchema],
         default: [],
      },
   },
   {
      timestamps: true, // Automatically adds createdAt and updatedAt
   }
);

// Create indexes for faster queries
enquirySchema.index({ userId: 1 });
enquirySchema.index({ status: 1 });
enquirySchema.index({ assignedTo: 1 });
enquirySchema.index({ travelDate: 1 });
enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ email: 1 });

// Virtual for enquiryId (using _id)
enquirySchema.virtual('enquiryId').get(function () {
   return this._id.toHexString();
});

// Ensure virtuals are included in JSON
enquirySchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      ret.enquiryId = ret._id;
      delete ret.__v;
      return ret;
   },
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
