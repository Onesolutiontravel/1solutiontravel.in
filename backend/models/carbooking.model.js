import mongoose from 'mongoose';

const carBookingSchema = new mongoose.Schema(
   {
      userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         default: null, // Optional - for guest bookings
      },
      packageRequestId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'PackageRequest',
         default: null, // Optional - only if this booking is part of a package request
      },
      // Guest user fields (only used when userId is null)
      guestName: {
         type: String,
         trim: true,
         maxlength: [100, 'Guest name cannot exceed 100 characters'],
         required: function () {
            return !this.userId; // Required only if no userId
         },
      },
      guestEmail: {
         type: String,
         trim: true,
         lowercase: true,
         match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
         required: function () {
            return !this.userId; // Required only if no userId
         },
      },
      guestPhone: {
         type: String,
         trim: true,
         match: [/^[0-9+\-\s()]+$/, 'Please provide a valid phone number'],
         required: function () {
            return !this.userId; // Required only if no userId
         },
      },
      pickupLocation: {
         type: String,
         required: [true, 'Pickup location is required'],
         trim: true,
         minlength: [2, 'Pickup location must be at least 2 characters'],
         maxlength: [200, 'Pickup location cannot exceed 200 characters'],
      },
      dropoffLocation: {
         type: String,
         required: [true, 'Drop-off location is required'],
         trim: true,
         minlength: [2, 'Drop-off location must be at least 2 characters'],
         maxlength: [200, 'Drop-off location cannot exceed 200 characters'],
      },
      pickupDateTime: {
         type: Date,
         required: [true, 'Pickup date & time is required'],
      },
      returnDateTime: {
         type: Date,
         required: [true, 'Return date & time is required'],
      },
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
      carType: {
         type: String,
         enum: {
            values: ['economy', 'compact', 'sedan', 'suv', 'luxury', 'van'],
            message: '{VALUE} is not a valid car type',
         },
         default: 'economy',
      },
      additionalOptions: {
         gpsNavigation: {
            type: Boolean,
            default: false,
         },
         childSeat: {
            type: Boolean,
            default: false,
         },
         additionalDriver: {
            type: Boolean,
            default: false,
         },
      },
      status: {
         type: String,
         enum: {
            values: ['new', 'contacted', 'closed'],
            message: '{VALUE} is not a valid status',
         },
         default: 'new',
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
carBookingSchema.index({ userId: 1 });
carBookingSchema.index({ status: 1 });
carBookingSchema.index({ pickupDateTime: 1 });
carBookingSchema.index({ createdAt: -1 });

// Generate booking reference before saving
carBookingSchema.pre('save', async function () {
   if (!this.bookingReference) {
      this.bookingReference = `CR${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
   }
});

// Virtual for total passengers
carBookingSchema.virtual('totalPassengers').get(function () {
   return this.passengers.adults + this.passengers.children + this.passengers.seniors;
});

// Ensure virtuals are included in JSON
carBookingSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const CarBooking = mongoose.model('CarBooking', carBookingSchema);

export default CarBooking;
