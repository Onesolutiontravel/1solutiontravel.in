import mongoose from 'mongoose';

const trainBookingSchema = new mongoose.Schema(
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
      tripType: {
         type: String,
         enum: {
            values: ['oneway', 'roundtrip'],
            message: '{VALUE} is not a valid trip type',
         },
         default: 'oneway',
      },
      fromStation: {
         type: String,
         required: [true, 'Departure station is required'],
         trim: true,
         minlength: [2, 'Station name must be at least 2 characters'],
         maxlength: [200, 'Station name cannot exceed 200 characters'],
      },
      toStation: {
         type: String,
         required: [true, 'Arrival station is required'],
         trim: true,
         minlength: [2, 'Station name must be at least 2 characters'],
         maxlength: [200, 'Station name cannot exceed 200 characters'],
      },
      departureDate: {
         type: Date,
         required: [true, 'Departure date is required'],
      },
      returnDate: {
         type: Date,
         required: function () {
            return this.tripType === 'roundtrip';
         },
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
      travelClass: {
         type: String,
         enum: {
            values: ['sleeper', '3ac', '2ac', '1ac', 'chair-car'],
            message: '{VALUE} is not a valid travel class',
         },
         default: 'sleeper',
      },
      preferences: {
         tatkal: {
            type: Boolean,
            default: false,
         },
         lowerBerth: {
            type: Boolean,
            default: false,
         },
         seniorCitizen: {
            type: Boolean,
            default: false,
         },
         ladiesQuota: {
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
trainBookingSchema.index({ userId: 1 });
trainBookingSchema.index({ status: 1 });
trainBookingSchema.index({ departureDate: 1 });
trainBookingSchema.index({ createdAt: -1 });

// Generate booking reference before saving
trainBookingSchema.pre('save', async function () {
   if (!this.bookingReference) {
      this.bookingReference = `TR${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
   }
});

// Virtual for total passengers
trainBookingSchema.virtual('totalPassengers').get(function () {
   return this.passengers.adults + this.passengers.children + this.passengers.seniors;
});

// Ensure virtuals are included in JSON
trainBookingSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const TrainBooking = mongoose.model('TrainBooking', trainBookingSchema);

export default TrainBooking;
