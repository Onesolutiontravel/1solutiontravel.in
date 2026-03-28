import express from 'express';
import morgan from 'morgan';
import expressRateLimit from 'express-rate-limit';
import helmet from 'helmet';
import ExpressMongoSanitize from 'express-mongo-sanitize';
import hpp from 'hpp';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import { initCleanupJob } from './utils/cleanupUnverified.js';
import { verifyEmailConfig } from './utils/sendEmail.js';
import userRoutes from './routes/user.route.js';
import adminRoutes from './routes/admin.route.js';
import affiliationRoutes from './routes/affiliation.route.js';
import bookingRoutes from './routes/booking.route.js';
import packageRoutes from './routes/package.route.js';
import packageRequestRoutes from './routes/packagerequest.route.js';
import galleryRoutes from './routes/gallery.route.js';
import tripRoutes from './routes/trip.route.js';
import enquiryRoutes from './routes/enquiry.route.js';
import phoneRoutes from './routes/phone.route.js';
import paymentRoutes from './routes/payment.route.js';

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Trust proxy for accurate IP addresses (important for rate limiting)
app.set('trust proxy', 1);

// Global rate limiting middleware
const limiter = expressRateLimit({
   windowMs: 15 * 60 * 1000, // 15 minutes
   max: 200, // limit each IP to 200 requests per windowMs
   message: {
      status: 429,
      message: 'Too many requests, please try again later.',
   },
   standardHeaders: true,
   legacyHeaders: false,
});

// Security middleware
app.use(
   helmet({
      contentSecurityPolicy: {
         directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", 'data:', 'https:'],
         },
      },
      crossOriginEmbedderPolicy: false,
   })
);

// Sanitize user input to prevent NoSQL injection
app.use(ExpressMongoSanitize());

// Prevent HTTP parameter pollution
app.use(hpp());

// Logging middleware — only in development (nginx handles access logs in production)
if (process.env.NODE_ENV === 'development') {
   app.use(morgan('dev'));
}

// CORS configuration - allow everything in development for easier local testing
const isDev = process.env.NODE_ENV === 'development';

app.use(
   cors({
      origin: isDev
         ? (origin, callback) => callback(null, true) // unrestricted in development
         : function (origin, callback) {
            const allowedOrigins = [
               process.env.CLIENT_URL || 'http://localhost:5173',
               'https://1solutiontravel.in',
               'https://www.1solutiontravel.in',
               'https://1solutiontravel.com',
               'https://www.1solutiontravel.com',
            ];

            // Allow requests with no origin (mobile apps, curl, etc.)
            if (!origin) {
               return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
               return callback(null, true); // Fixed: return true instead of origin
            } else {
               console.error('CORS blocked origin:', origin);
               return callback(new Error('Not allowed by CORS'));
            }
         },
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: [
         'Content-Type',
         'Authorization',
         'X-Requested-With',
         'device-remember-token',
         'Access-Control-Allow-Origin',
         'Origin',
         'Accept',
      ],
      exposedHeaders: ['X-Content-Type-Options', 'Connection', 'Keep-Alive'],
      maxAge: 86400, // 24 hours - cache preflight requests
   })
);

// Body parser middleware
app.use(
   express.json({
      limit: '10mb',
      verify: (req, res, buf) => {
         req.rawBody = buf;
      },
   })
);
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// JSON parsing error handler
app.use((err, req, res, next) => {
   if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({
         success: false,
         message: 'Invalid JSON format in request body',
         error:
            process.env.NODE_ENV === 'development' ? err.message : 'Malformed JSON',
      });
   }
   next(err);
});

// Cookie parser middleware
app.use(cookieParser());

// Apply rate limiting to API routes
app.use('/api', limiter);

// API Routes
app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/affiliation', affiliationRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/package-request', packageRequestRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/trip', tripRoutes);
app.use('/api/enquiry', enquiryRoutes);
app.use('/api/phone', phoneRoutes);
app.use('/api/payment', paymentRoutes);

// Root endpoint
app.get('/api', (req, res) => {
   res.status(200).json({
      status: 'OK',
      message: 'API is running',
   });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
   res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
   });
});

// Welcome route — GET / only; all other unmatched routes fall to the 404 handler
app.get('/', (req, res) => {
   res.status(200).json({
      status: 'OK',
      message: 'Welcome to the API',
   });
});


// Global error handler
app.use((err, req, res,
   next) => {
   // Handle timeout errors
   if (err.code === 'ETIMEDOUT' || err.message?.includes('timeout')) {
      return res.status(504).json({
         success: false,
         status: 504,
         message: 'Request timeout',
         details:
            'The server took too long to process your request. Please try again.',
         code: 'REQUEST_TIMEOUT',
      });
   }

   // Handle payload too large error
   if (err.type === 'entity.too.large' || err.status === 413) {
      return res.status(413).json({
         success: false,
         status: 413,
         message: 'Content size exceeds the maximum allowed limit',
         details: 'Please reduce content size. Maximum allowed: 10MB',
      });
   }

   // Handle specific error types
   if (err.name === 'ValidationError') {
      return res.status(400).json({
         status: 400,
         message: 'Validation Error',
         errors: Object.values(err.errors).map((e) => e.message),
      });
   }

   if (err.name === 'CastError') {
      return res.status(400).json({
         status: 400,
         message: 'Invalid ID format',
      });
   }

   if (err.code === 11000) {
      return res.status(409).json({
         status: 409,
         message: 'Duplicate field value',
      });
   }

   // Default error response
   res.status(err.status || 500).json({
      status: err.status || 500,
      message: err.message || 'Internal Server Error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
   });
});

// 404 handler - always at the end
app.use((req, res) => {
   res.status(404).json({
      status: 404,
      message: `Route ${req.originalUrl} not found`,
   });
});

// Start server
const PORT = process.env.PORT || 3000;

// Connect to database and start server
const startServer = async () => {
   try {
      // Connect to MongoDB
      await connectDB();

      // Initialize cleanup job for unverified users (runs every hour)
      initCleanupJob();

      // Verify SMTP config (non-blocking health check)
      verifyEmailConfig();

      // Start Express server
      app.listen(PORT, () => {
         console.log(`Server started on port ${PORT} [${process.env.NODE_ENV || 'development'}]`);
      });
   } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
   }
};

startServer();

export default app;