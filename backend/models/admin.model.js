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
      otp: {
         type: String,
         select: false,
      },
      otpExpiry: {
         type: Date,
         select: false,
      },
      otpAttempts: {
         type: Number,
         default: 0,
         select: false,
      },
      lastOTPSent: {
         type: Date,
         select: false,
      },
      otpRequestCount: {
         type: Number,
         default: 0,
         select: false,
      },
      otpRequestsResetAt: {
         type: Date,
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

// Method to generate OTP
adminSchema.methods.generateOTP = function () {
   const otp = Math.floor(100000 + Math.random() * 900000).toString();
   this.otp = otp;
   this.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
   return otp;
};

// Method to verify OTP
adminSchema.methods.verifyOTP = function (candidateOTP) {
   if (!this.otp || !this.otpExpiry) return false;
   if (new Date() > this.otpExpiry) return false; // Expired
   return this.otp === candidateOTP;
};

// Method to clear OTP
adminSchema.methods.clearOTP = async function () {
   this.otp = undefined;
   this.otpExpiry = undefined;
   await this.save();
};

// Check if admin can request OTP (rate limiting: 5 per hour)
adminSchema.methods.canRequestOTP = function () {
   const now = new Date();
   if (!this.otpRequestsResetAt || now > this.otpRequestsResetAt) {
      return { allowed: true };
   }
   if (this.otpRequestCount < 5) {
      return { allowed: true };
   }
   const timeRemaining = Math.ceil((this.otpRequestsResetAt - now) / 60000);
   return {
      allowed: false,
      timeRemaining,
      message: `OTP request limit reached. Try again in ${timeRemaining} minute(s)`,
   };
};

// Increment OTP request counter
adminSchema.methods.incrementOTPRequest = function () {
   const now = new Date();
   if (!this.otpRequestsResetAt || now > this.otpRequestsResetAt) {
      this.otpRequestCount = 1;
      this.otpRequestsResetAt = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour
   } else {
      this.otpRequestCount += 1;
   }
   this.lastOTPSent = now;
};

// Reset OTP attempt tracking
adminSchema.methods.resetOTPAttempts = function () {
   this.otpAttempts = 0;
   this.otpRequestCount = 0;
   this.otpRequestsResetAt = undefined;
   this.lastOTPSent = undefined;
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
      delete ret.otp;
      delete ret.otpExpiry;
      delete ret.otpAttempts;
      delete ret.lastOTPSent;
      delete ret.otpRequestCount;
      delete ret.otpRequestsResetAt;
      delete ret.__v;
      return ret;
   },
});

const Admin = mongoose.model('Admin', adminSchema);

export default Admin;
