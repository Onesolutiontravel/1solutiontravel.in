import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const userSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: [true, 'Name is required'],
         trim: true,
         minlength: [2, 'Name must be at least 2 characters long'],
         maxlength: [100, 'Name cannot exceed 100 characters'],
      },
      email: {
         type: String,
         required: [true, 'Email is required'],
         unique: true,
         trim: true,
         lowercase: true,
         validate: {
            validator: function (v) {
               // Only validate if email is provided
               if (!v) return true;
               return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(v);
            },
            message: 'Please enter a valid email address',
         },
      },
      phone: {
         type: String,
         required: [true, 'Phone number is required'],
         trim: true,
         // NOTE: phone is NOT unique - only email is unique identifier
         validate: {
            validator: function (v) {
               // Support international phone numbers in E.164 format (+countrycode + number)
               // Allows +1234567890 to +123456789012345 (10-15 digits with country code)
               return /^\+?[1-9]\d{9,14}$/.test(v);
            },
            message: 'Please provide a valid phone number with country code',
         },
      },
      password: {
         type: String,
         required: [true, 'Password is required'],
         minlength: [6, 'Password must be at least 6 characters long'],
         select: false, // Don't include password in queries by default
      },
      isVerified: {
         type: Boolean,
         default: false,
      },
      verifiedAt: {
         type: Date,
      },
      accessToken: {
         type: String,
         select: false, // Don't return token by default
      },
      otp: {
         type: String,
         select: false, // Don't return OTP by default
      },
      otpExpiry: {
         type: Date,
         select: false, // Don't return OTP expiry by default
      },
      otpAttempts: {
         type: Number,
         default: 0,
         select: false, // Track failed verification attempts
      },
      lastOTPSent: {
         type: Date,
         select: false, // Timestamp of last OTP sent
      },
      otpRequestCount: {
         type: Number,
         default: 0,
         select: false, // Count OTP requests in current hour
      },
      otpRequestsResetAt: {
         type: Date,
         select: false, // When to reset OTP request counter
      },
   },
   {
      timestamps: true, // Automatically adds createdAt and updatedAt
   }
);

// Create index for faster queries
userSchema.index({ email: 1 });
userSchema.index({ phone: 1 });

// Hash password before saving
userSchema.pre('save', async function () {
   // Only hash if password is modified
   if (!this.isModified('password')) {
      return;
   }

   const salt = await bcrypt.genSalt(10);
   this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
   try {
      return await bcrypt.compare(candidatePassword, this.password);
   } catch (error) {
      throw new Error('Password comparison failed');
   }
};

// Method to generate JWT access token
userSchema.methods.generateAccessToken = function () {
   const token = jwt.sign(
      {
         _id: this._id,
         phone: this.phone,
         email: this.email,
      },
      process.env.JWT_SECRET || 'your-secret-key-change-in-production',
      {
         expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      }
   );

   return token;
};

// Method to save access token
userSchema.methods.saveAccessToken = async function () {
   const token = this.generateAccessToken();
   this.accessToken = token;
   await this.save();
   return token;
};

// Method to generate OTP
userSchema.methods.generateOTP = function () {
   const otp = Math.floor(100000 + Math.random() * 900000).toString();
   this.otp = otp;
   this.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // OTP valid for 10 minutes
   return otp;
};

// Method to verify OTP
userSchema.methods.verifyOTP = function (candidateOTP) {
   if (!this.otp || !this.otpExpiry) {
      return false;
   }

   if (new Date() > this.otpExpiry) {
      return false; // OTP expired
   }

   return this.otp === candidateOTP;
};

// Method to clear OTP
userSchema.methods.clearOTP = async function () {
   this.otp = undefined;
   this.otpExpiry = undefined;
   await this.save();
};

// Method to check if user can request OTP (rate limiting: 5 per hour)
userSchema.methods.canRequestOTP = function () {
   const now = new Date();

   // If reset time has passed, allow new request
   if (!this.otpRequestsResetAt || now > this.otpRequestsResetAt) {
      return { allowed: true };
   }

   // Check if under limit
   if (this.otpRequestCount < 5) {
      return { allowed: true };
   }

   // Rate limit exceeded
   const timeRemaining = Math.ceil((this.otpRequestsResetAt - now) / 60000); // minutes
   return {
      allowed: false,
      timeRemaining,
      message: `OTP request limit reached. Try again in ${timeRemaining} minute(s)`
   };
};

// Method to increment OTP request counter
userSchema.methods.incrementOTPRequest = function () {
   const now = new Date();

   // If reset time has passed, reset counter
   if (!this.otpRequestsResetAt || now > this.otpRequestsResetAt) {
      this.otpRequestCount = 1;
      this.otpRequestsResetAt = new Date(now.getTime() + 60 * 60 * 1000); // 1 hour from now
   } else {
      this.otpRequestCount += 1;
   }

   this.lastOTPSent = now;
};

// Method to reset OTP attempts after successful verification
userSchema.methods.resetOTPAttempts = function () {
   this.otpAttempts = 0;
   this.otpRequestCount = 0;
   this.otpRequestsResetAt = undefined;
   this.lastOTPSent = undefined;
};

// Virtual for userId (using _id)
userSchema.virtual('userId').get(function () {
   return this._id.toHexString();
});

// Ensure virtuals are included in JSON
userSchema.set('toJSON', {
   virtuals: true,
   transform: function (doc, ret) {
      ret.userId = ret._id;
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

const User = mongoose.model('User', userSchema);

export default User;
