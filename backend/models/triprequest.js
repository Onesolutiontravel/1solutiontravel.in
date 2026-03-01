import mongoose from 'mongoose';

const tripRequestSchema = new mongoose.Schema(
   {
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
      destination: {
         type: String,
         required: [true, 'Destination is required'],
         trim: true,
         minlength: [2, 'Destination must be at least 2 characters long'],
         maxlength: [200, 'Destination cannot exceed 200 characters'],
      },
      name: {
         type: String,
         required: [true, 'Name is required'],
         trim: true,
         minlength: [2, 'Name must be at least 2 characters long'],
         maxlength: [100, 'Name cannot exceed 100 characters'],
      },
      description: {
         type: String,
         required: [true, 'Description is required'],
         trim: true,
         minlength: [10, 'Description must be at least 10 characters long'],
         maxlength: [1000, 'Description cannot exceed 1000 characters'],
      },
      status: {
         type: String,
         enum: {
            values: ['pending', 'contacted', 'completed', 'cancelled'],
            message: '{VALUE} is not a valid status',
         },
         default: 'pending',
      },
      adminNotes: {
         type: String,
         trim: true,
         maxlength: [500, 'Admin notes cannot exceed 500 characters'],
      },
   },
   {
      timestamps: true,
   }
);

// Indexes for better query performance
tripRequestSchema.index({ email: 1 });
tripRequestSchema.index({ status: 1 });
tripRequestSchema.index({ createdAt: -1 });

const TripRequest = mongoose.model('TripRequest', tripRequestSchema);

export default TripRequest;
