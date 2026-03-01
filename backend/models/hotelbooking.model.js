import mongoose from 'mongoose';

const hotelBookingSchema = new mongoose.Schema(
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
      destination: {
         type: String,
         required: [true, 'Destination is required'],
         trim: true,
         minlength: [2, 'Destination must be at least 2 characters'],
         maxlength: [200, 'Destination cannot exceed 200 characters'],
      },
      checkInDate: {
         type: Date,
         required: [true, 'Check-in date is required'],
      },
      checkOutDate: {
         type: Date,
         required: [true, 'Check-out date is required'],
      },
      rooms: {
         type: Number,
         required: [true, 'Number of rooms is required'],
         min: [1, 'At least 1 room is required'],
         default: 1,
      },
      guests: {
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
      hotelCategory: {
         threeStar: {
            type: Boolean,
            default: false,
         },
         fourStar: {
            type: Boolean,
            default: false,
         },
         fiveStar: {
            type: Boolean,
            default: false,
         },
         luxury: {
            type: Boolean,
            default: false,
         },
         budget: {
            type: Boolean,
            default: false,
         },
      },
      amenities: {
         freeWiFi: {
            type: Boolean,
            default: false,
         },
         swimmingPool: {
            type: Boolean,
            default: false,
         },
         gym: {
            type: Boolean,
            default: false,
         },
         restaurant: {
            type: Boolean,
            default: false,
         },
         spa: {
            type: Boolean,
            default: false,
         },
         parking: {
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
hotelBookingSchema.index({ userId: 1 });
hotelBookingSchema.index({ status: 1 });
hotelBookingSchema.index({ checkInDate: 1 });
hotelBookingSchema.index({ createdAt: -1 });

// Generate booking reference before saving
hotelBookingSchema.pre('save', async function () {
   if (!this.bookingReference) {
      this.bookingReference = `HT${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
   }
});

// Virtual for total guests
hotelBookingSchema.virtual('totalGuests').get(function () {
   return this.guests.adults + this.guests.children + this.guests.seniors;
});

// Virtual for number of nights
hotelBookingSchema.virtual('numberOfNights').get(function () {
   if (this.checkInDate && this.checkOutDate) {
      const diffTime = Math.abs(this.checkOutDate - this.checkInDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
   }
   return 0;
});

// Ensure virtuals are included in JSON
hotelBookingSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      delete ret.__v;
      return ret;
   },
});

const HotelBooking = mongoose.model('HotelBooking', hotelBookingSchema);

export default HotelBooking;
