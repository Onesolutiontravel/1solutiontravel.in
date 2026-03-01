import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const adminSchema = new mongoose.Schema(
   {
      email: {
         type: String,
         required: [true, 'Email is required'],
         unique: true,
         trim: true,
         lowercase: true,
         match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please provide a valid email address',
         ],
      },
      phone: {
         type: String,
         trim: true,
         sparse: true, // allows multiple null values but unique non-null values
         validate: {
            validator: function (v) {
               if (!v) return true; // Optional field
               return /^\+?[1-9]\d{9,14}$/.test(v);
            },
            message: 'Please provide a valid phone number with country code',
         },
      },
      password: {
         type: String,
         required: [true, 'Password is required'],
         minlength: [6, 'Password must be at least 6 characters long'],
         select: false,
      },
      accessToken: {
         type: String,
         select: false,
      },
   },
   {
      timestamps: true,
   }
);

// Create index for faster queries
adminSchema.index({ email: 1 });
adminSchema.index({ phone: 1 });

// Hash password before saving
adminSchema.pre('save', async function () {
   // Only hash if password is modified
   if (!this.isModified('password')) {
      return;
   }

   const salt = await bcrypt.genSalt(10);
   this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
adminSchema.methods.comparePassword = async function (candidatePassword) {
   try {
      return await bcrypt.compare(candidatePassword, this.password);
   } catch (error) {
      throw new Error('Password comparison failed');
   }
};

// Method to generate JWT access token
adminSchema.methods.generateAccessToken = function () {
   const token = jwt.sign(
      {
         _id: this._id,
         email: this.email,
         phone: this.phone,
      },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      {
         expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      }
   );

   return token;
};

// Method to save access token
adminSchema.methods.saveAccessToken = async function () {
   const token = this.generateAccessToken();
   this.accessToken = token;
   await this.save();
   return token;
};

// Virtual for adminId (using _id)
adminSchema.virtual('adminId').get(function () {
   return this._id.toHexString();
});

// Ensure virtuals are included in JSON
adminSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      ret.adminId = ret._id;
      delete ret.password;
      delete ret.accessToken;
      delete ret.__v;
      return ret;
   },
});

const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
