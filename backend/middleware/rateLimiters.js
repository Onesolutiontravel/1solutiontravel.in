/**
 * Email-aware rate limiters (per IP)
 *
 * Every limiter here guards a route that triggers an SES email.
 * AWS SES sandbox limit: 50 000 emails / day.
 * These limits are intentionally tight to prevent bombing / loops
 * that would get the account banned.
 *
 * Limit matrix
 * ─────────────────────────────────────────────────────────────
 * otpLimiter          – register              5 req / 15 min
 * resendOtpLimiter    – resend-otp            3 req / 15 min  ← tightest (pure OTP fire)
 * forgotPasswordLimiter – forgot-password     5 req / 15 min
 * adminAuthLimiter    – admin login/resend/   10 req / 15 min
 *                        forgot-password
 * bookingLimiter      – all 5 booking types   10 req / 60 min
 * formSubmitLimiter   – package-request,      5 req / 60 min
 *                        trip request
 * ─────────────────────────────────────────────────────────────
 */

import expressRateLimit from 'express-rate-limit';

// Shared JSON response builder so all limiters return the same shape
const handler = (req, res, _next, options) => {
   const retryAfterSec = Math.ceil(options.windowMs / 1000);
   res.status(options.statusCode).json({
      success: false,
      message: options.message,
      retryAfter: retryAfterSec,
   });
};

// ─── OTP: register ──────────────────────────────────────────────────────────
export const otpLimiter = expressRateLimit({
   windowMs: 15 * 60 * 1000,        // 15 minutes
   max: 5,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many registration attempts from this IP. Please try again after 15 minutes.',
   handler,
});

// ─── OTP: resend ────────────────────────────────────────────────────────────
export const resendOtpLimiter = expressRateLimit({
   windowMs: 15 * 60 * 1000,        // 15 minutes
   max: 3,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many OTP resend requests from this IP. Please try again after 15 minutes.',
   handler,
});

// ─── OTP: forgot-password ────────────────────────────────────────────────────
export const forgotPasswordLimiter = expressRateLimit({
   windowMs: 15 * 60 * 1000,        // 15 minutes
   max: 5,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many password reset requests from this IP. Please try again after 15 minutes.',
   handler,
});

// ─── Admin: login / resend-otp / forgot-password ────────────────────────────
export const adminAuthLimiter = expressRateLimit({
   windowMs: 15 * 60 * 1000,        // 15 minutes
   max: 10,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many admin authentication attempts from this IP. Please try again after 15 minutes.',
   handler,
});

// ─── Bookings (all 5 types — guest-accessible, 1 email each) ────────────────
export const bookingLimiter = expressRateLimit({
   windowMs: 60 * 60 * 1000,        // 60 minutes
   max: 10,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many booking requests from this IP. Please try again after 1 hour.',
   handler,
});

// ─── Form submissions (package-request, trip request) ───────────────────────
export const formSubmitLimiter = expressRateLimit({
   windowMs: 60 * 60 * 1000,        // 60 minutes
   max: 5,
   standardHeaders: true,
   legacyHeaders: false,
   message: 'Too many form submissions from this IP. Please try again after 1 hour.',
   handler,
});
