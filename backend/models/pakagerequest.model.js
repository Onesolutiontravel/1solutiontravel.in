import mongoose from 'mongoose';

const packageRequestSchema = new mongoose.Schema(
   {
      // Package Reference
      packageId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'Package',
         required: [true, 'Package ID is required'],
         index: true,
      },
      packageTitle: {
         type: String,
         required: [true, 'Package title is required'],
         trim: true,
      },

      // User Contact Information
      name: {
         type: String,
         required: [true, 'Name is required'],
         trim: true,
         minlength: [2, 'Name must be at least 2 characters'],
         maxlength: [100, 'Name cannot exceed 100 characters'],
      },
      email: {
         type: String,
         required: [true, 'Email is required'],
         trim: true,
         lowercase: true,
         match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
      },
      phone: {
         type: String,
         required: [true, 'Phone number is required'],
         trim: true,
         match: [/^[0-9]{10,15}$/, 'Please provide a valid phone number'],
      },

      // Travel Details
      travelDate: {
         type: Date,
         required: [true, 'Travel date is required'],
         validate: {
            validator: function (value) {
               return value > new Date();
            },
            message: 'Travel date must be in the future',
         },
      },

      // Travelers Count
      passengers: {
         adults: {
            type: Number,
            required: [true, 'Number of adults is required'],
            min: [1, 'At least 1 adult is required'],
            default: 1,
         },
         children: {
            type: Number,
            min: [0, 'Children cannot be negative'],
            default: 0,
         },
         seniors: {
            type: Number,
            min: [0, 'Seniors cannot be negative'],
            default: 0,
         },
      },

      // Optional Booking References (Link to existing booking models)
      flightBookingId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'FlightBooking',
         default: null,
      },
      trainBookingId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'TrainBooking',
         default: null,
      },
      busBookingId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'BusBooking',
         default: null,
      },
      carBookingId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'CarBooking',
         default: null,
      },
      hotelBookingId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'HotelBooking',
         default: null,
      },

      // Request Status & Admin Fields
      status: {
         type: String,
         enum: {
            values: ['pending', 'contacted', 'confirmed', 'cancelled', 'completed'],
            message: '{VALUE} is not a valid status',
         },
         default: 'pending',
         index: true,
      },
      totalEstimatedPrice: {
         type: Number,
         min: [0, 'Price cannot be negative'],
         default: null,
      },
      adminNotes: {
         type: String,
         trim: true,
         maxlength: [2000, 'Admin notes cannot exceed 2000 characters'],
         default: '',
      },
      bookingReference: {
         type: String,
         unique: true,
         sparse: true,
      },
   },
   {
      timestamps: true, // Automatically adds createdAt and updatedAt
   }
);

// Create indexes for faster queries
packageRequestSchema.index({ packageId: 1, status: 1 });
packageRequestSchema.index({ email: 1 });
packageRequestSchema.index({ phone: 1 });
packageRequestSchema.index({ travelDate: 1 });
packageRequestSchema.index({ createdAt: -1 });

// Generate booking reference before saving
packageRequestSchema.pre('save', async function () {
   if (!this.bookingReference) {
      this.bookingReference = `PKG${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
   }
});

// Virtual for total travelers
packageRequestSchema.virtual('totalTravelers').get(function () {
   return this.passengers.adults + this.passengers.children + this.passengers.seniors;
});

// Virtual to check if any booking is linked
packageRequestSchema.virtual('hasLinkedBookings').get(function () {
   return !!(
      this.flightBookingId ||
      this.trainBookingId ||
      this.busBookingId ||
      this.carBookingId ||
      this.hotelBookingId
   );
});

// Ensure virtuals are included in JSON
packageRequestSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const PackageRequest = mongoose.model('PackageRequest', packageRequestSchema);

export default PackageRequest;
