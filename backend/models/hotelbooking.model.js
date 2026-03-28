import mongoose from 'mongoose';

const roomDetailSchema = new mongoose.Schema(
   {
      adults: {
         type: Number,
         required: [true, 'Number of adults is required'],
         min: [1, 'At least 1 adult per room'],
         max: [3, 'Maximum 3 adults per room'],
         default: 1,
      },
      children: {
         type: Number,
         min: [0, 'Children cannot be negative'],
         max: [3, 'Maximum 3 children per room'],
         default: 0,
      },
   },
   { _id: false }
);

const hotelBookingSchema = new mongoose.Schema(
   {
      userId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'User',
         default: null,
      },
      packageRequestId: {
         type: mongoose.Schema.Types.ObjectId,
         ref: 'PackageRequest',
         default: null,
      },
      guestName: {
         type: String,
         trim: true,
         maxlength: [100, 'Guest name cannot exceed 100 characters'],
      },
      guestEmail: {
         type: String,
         trim: true,
         lowercase: true,
         match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
      },
      guestPhone: {
         type: String,
         trim: true,
         match: [/^[0-9+\-\s()]+$/, 'Please provide a valid phone number'],
         required: function () {
            return !this.userId;
         },
      },
      fromCity: {
         type: String,
         trim: true,
         maxlength: [200, 'From city cannot exceed 200 characters'],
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
      roomDetails: {
         type: [roomDetailSchema],
         default: [{ adults: 1, children: 0 }],
         validate: {
            validator: function (arr) {
               return arr && arr.length >= 1;
            },
            message: 'At least 1 room is required',
         },
      },
      // Legacy fields kept for backward compatibility with old bookings
      rooms: {
         type: Number,
         min: [1, 'At least 1 room is required'],
      },
      guests: {
         adults: { type: Number, min: 0 },
         children: { type: Number, min: 0 },
         seniors: { type: Number, min: 0 },
      },
      hotelCategory: {
         threeStar: { type: Boolean, default: false },
         fourStar: { type: Boolean, default: false },
         fiveStar: { type: Boolean, default: false },
         luxury: { type: Boolean, default: false },
         budget: { type: Boolean, default: false },
      },
      amenities: {
         freeWiFi: { type: Boolean, default: false },
         swimmingPool: { type: Boolean, default: false },
         gym: { type: Boolean, default: false },
         restaurant: { type: Boolean, default: false },
         spa: { type: Boolean, default: false },
         parking: { type: Boolean, default: false },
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
      timestamps: true,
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

// Virtual: total number of rooms (from roomDetails)
hotelBookingSchema.virtual('totalRooms').get(function () {
   if (this.roomDetails && this.roomDetails.length > 0) {
      return this.roomDetails.length;
   }
   return this.rooms || 1;
});

// Virtual: total guests (sum across all rooms, or legacy fields)
hotelBookingSchema.virtual('totalGuests').get(function () {
   if (this.roomDetails && this.roomDetails.length > 0) {
      return this.roomDetails.reduce((sum, room) => sum + (room.adults || 0) + (room.children || 0), 0);
   }
   // Fallback to legacy fields
   const g = this.guests || {};
   return (g.adults || 0) + (g.children || 0) + (g.seniors || 0);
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
