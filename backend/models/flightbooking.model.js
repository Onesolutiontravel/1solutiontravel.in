import mongoose from 'mongoose';

const flightBookingSchema = new mongoose.Schema(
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
            values: ['roundtrip', 'oneway', 'multicity'],
            message: '{VALUE} is not a valid trip type',
         },
         required: [true, 'Trip type is required'],
      },
      from: {
         type: String,
         required: [true, 'Departure location is required'],
         trim: true,
         minlength: [2, 'Departure location must be at least 2 characters'],
         maxlength: [200, 'Departure location cannot exceed 200 characters'],
      },
      to: {
         type: String,
         required: [true, 'Arrival location is required'],
         trim: true,
         minlength: [2, 'Arrival location must be at least 2 characters'],
         maxlength: [200, 'Arrival location cannot exceed 200 characters'],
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
      class: {
         type: String,
         enum: {
            values: ['economy', 'premium', 'business', 'first'],
            message: '{VALUE} is not a valid class',
         },
         default: 'economy',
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
flightBookingSchema.index({ userId: 1 });
flightBookingSchema.index({ status: 1 });
flightBookingSchema.index({ departureDate: 1 });
flightBookingSchema.index({ createdAt: -1 });

// Generate booking reference before saving
flightBookingSchema.pre('save', async function () {
   if (!this.bookingReference) {
      this.bookingReference = `FL${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
   }
});

// Virtual for total passengers
flightBookingSchema.virtual('totalPassengers').get(function () {
   return this.passengers.adults + this.passengers.children + this.passengers.seniors;
});

// Ensure virtuals are included in JSON
flightBookingSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const FlightBooking = mongoose.model('FlightBooking', flightBookingSchema);

export default FlightBooking;
