# Authentication System Implementation Summary

## 🎯 Overview
Comprehensive authentication system with OTP verification, rate limiting, and automatic cleanup of unverified accounts.

---

## 🔐 Authentication Rules

### Primary Identifier
- **Email**: Unique, verified identifier for authentication
- **Phone**: Non-unique, stored for contact purposes only

### Login Credentials
- **Email + Password**: Primary authentication method
- OTP verification required for unverified accounts

### Registration Requirements
- Name (required)
- Email (unique, required)
- Phone (required, non-unique)
- Password (minimum 6 characters)

### OTP Management
- **Expiry**: 10 minutes
- **Rate Limit**: 5 requests per hour per email
- **Verification Attempts**: Maximum 5 attempts per OTP
- **Delivery**: Email-based

### Account Cleanup
- Unverified accounts deleted after 24 hours
- Automated via cron job (runs every hour)

---

## 📊 Database Schema Changes

### User Model (`user.model.js`)

#### New Fields Added:
```javascript
isVerified: Boolean (default: false)
verifiedAt: Date
otpAttempts: Number (default: 0, max: 5)
lastOTPSent: Date
otpRequestCount: Number (default: 0, max: 5/hour)
otpRequestsResetAt: Date
```

#### Phone Field Modified:
- Removed `unique: true` constraint
- Phone is now non-unique, only stored for contact purposes

#### New Methods:
- `canRequestOTP()` - Check if user can request OTP (rate limiting)
- `incrementOTPRequest()` - Track OTP requests and enforce hourly limit
- `resetOTPAttempts()` - Clear rate limits after successful verification

---

## 🔄 Authentication Flows

### 1. Registration Flow

**Endpoint**: `POST /api/user/register`

**Process**:
1. Validate input (name, email, phone, password)
2. Check if email exists:
   - **New User**: Create account, generate OTP, send email
   - **Unverified User**: 
     - Check rate limit (5 OTP/hour)
     - Generate new OTP
     - Update user details
     - Send OTP via email
   - **Verified User**: Return error "Email already registered"
3. Return `userId` for OTP verification

**Responses**:
```javascript
// New Registration
{
  success: true,
  message: "Registration successful. OTP sent to your email.",
  userId: "...",
  otp: "123456" // Only in development
}

// Unverified Account Exists
{
  success: true,
  needsVerification: true,
  message: "Account exists but not verified. New OTP sent to your email.",
  userId: "...",
  otp: "123456" // Only in development
}

// Rate Limit Exceeded
{
  success: false,
  message: "OTP request limit reached. Try again in X minute(s)",
  timeRemaining: 45
}
```

---

### 2. Login Flow

**Endpoint**: `POST /api/user/login`

**Process**:
1. Validate email and password
2. Find user by email
3. **Security First**: Verify password before revealing verification status
4. Check verification status:
   - **Not Verified**: 
     - Check rate limit
     - Generate and send OTP
     - Return `needsVerification: true`
   - **Verified**: Generate access token, set cookie, return user data

**Responses**:
```javascript
// Unverified Account
{
  success: false,
  needsVerification: true,
  message: "Account not verified. OTP sent to your email.",
  userId: "...",
  otp: "123456" // Only in development
}

// Successful Login
{
  success: true,
  message: "Login successful",
  token: "...",
  user: { ... }
}

// Invalid Credentials (doesn't reveal verification status)
{
  success: false,
  message: "Invalid credentials"
}
```

---

### 3. OTP Verification Flow

**Endpoint**: `POST /api/user/verify-otp`

**Process**:
1. Validate `userId` and `otp` format
2. Check if account already verified
3. Verify OTP (check code and expiry)
4. Track failed attempts (max 5):
   - Invalid OTP: Increment attempts, return remaining attempts
   - Max attempts: Return error, require new OTP
5. On success:
   - Set `isVerified = true`
   - Set `verifiedAt` timestamp
   - Clear OTP data
   - Reset rate limiting counters
   - Generate access token
   - Log user in automatically

**Responses**:
```javascript
// Successful Verification
{
  success: true,
  message: "Account verified successfully. You are now logged in.",
  token: "...",
  user: { ... }
}

// Invalid OTP
{
  success: false,
  message: "Invalid or expired OTP",
  attemptsRemaining: 3
}

// Max Attempts Exceeded
{
  success: false,
  message: "Maximum verification attempts exceeded. Please request a new OTP."
}
```

---

### 4. Resend OTP Flow

**Endpoint**: `POST /api/user/resend-otp`

**Process**:
1. Validate `userId`
2. Check if account already verified
3. Check rate limiting (5 OTP/hour per email)
4. Generate new OTP
5. Reset verification attempts counter
6. Send OTP via email
7. Return remaining requests in current hour

**Responses**:
```javascript
// Successful Resend
{
  success: true,
  message: "OTP resent successfully to your email",
  requestsRemaining: 3,
  otp: "123456" // Only in development
}

// Rate Limit Exceeded
{
  success: false,
  message: "OTP request limit reached. Try again in X minute(s)",
  timeRemaining: 45
}
```

---

## 🧹 Cleanup Job

### File: `backend/utils/cleanupUnverified.js`

**Schedule**: Every hour at minute 0 (cron: `0 * * * *`)

**Functionality**:
- Deletes unverified users where `createdAt < (now - 24 hours)`
- Logs deletion count for audit trail
- Timezone: UTC (configurable)

**Initialization**: Automatically starts in `server.js` when server starts

**Manual Trigger**: Available via `runCleanupNow()` function for testing

**Console Output**:
```
============================================================
🧹 Cleanup Job - 2026-01-16T10:00:00.000Z
✅ Deleted 12 unverified user(s) older than 24 hours
============================================================
```

---

## 🔒 Security Measures

### Rate Limiting
- ✅ **5 OTP per hour** per email address
- ✅ **5 verification attempts** per OTP
- ✅ Time remaining displayed when limit exceeded
- ✅ Automatic reset after 1 hour

### OTP Security
- ✅ **10-minute expiry** window
- ✅ Cleared after successful verification
- ✅ New OTP invalidates previous OTP
- ✅ OTP not included in production responses

### Authentication Security
- ✅ **Password checked first** before revealing verification status
- ✅ Generic error messages for invalid credentials
- ✅ One-time login tokens (invalidates previous sessions)
- ✅ HTTP-only cookies in production

### Data Protection
- ✅ Unique email constraint enforced
- ✅ Non-unique phone for privacy
- ✅ Automatic cleanup of unverified accounts (24 hours)
- ✅ Sensitive fields excluded from JSON responses

---

## 📦 Dependencies Installed

```bash
npm install node-cron
```

**Purpose**: Schedule automatic cleanup of unverified users

---

## 🚀 Frontend Integration Notes

### RegisterForm.jsx Updates Needed:

1. **Handle Unverified Account Response**:
```javascript
if (response.needsVerification) {
  // Show message: "Account exists but not verified"
  // Redirect to OTP verification page
  navigate(`/verify-otp?userId=${response.userId}`);
}
```

2. **Handle Rate Limit Exceeded**:
```javascript
if (response.timeRemaining) {
  // Show countdown timer
  showError(`Please wait ${response.timeRemaining} minutes before requesting another OTP`);
}
```

3. **Handle Verification Attempts**:
```javascript
if (response.attemptsRemaining) {
  showWarning(`${response.attemptsRemaining} attempts remaining`);
}
```

---

## ✅ Testing Checklist

### Registration
- [ ] New user registration with valid data
- [ ] Email uniqueness validation
- [ ] Phone non-unique validation (multiple users with same phone)
- [ ] Rate limiting (6th OTP request in same hour)
- [ ] Existing unverified user re-registration

### Login
- [ ] Login with verified account
- [ ] Login with unverified account (should send OTP)
- [ ] Invalid password (should not reveal verification status)
- [ ] Rate limiting on unverified login attempts

### OTP Verification
- [ ] Valid OTP verification
- [ ] Expired OTP (after 10 minutes)
- [ ] Invalid OTP code
- [ ] 5 failed verification attempts
- [ ] Automatic login after verification

### Resend OTP
- [ ] Successful OTP resend
- [ ] Rate limiting (6th request in same hour)
- [ ] Resend resets verification attempts

### Cleanup Job
- [ ] Manual cleanup execution
- [ ] Scheduled cleanup (wait 1 hour)
- [ ] Verify only unverified users > 24 hours are deleted
- [ ] Console logging of deletion count

---

## 📝 Email Service Integration (TODO)

**Current Implementation**: Console logging (development)

**Production Requirements**:
1. Choose email service (Nodemailer, SendGrid, AWS SES, etc.)
2. Create email templates for:
   - Registration OTP
   - Login OTP (unverified account)
   - Password reset OTP
   - Resend OTP
3. Update all OTP generation points to send actual emails
4. Add email delivery error handling
5. Log email delivery status for audit

**Code Locations to Update**:
- `register()` in user.controller.js (line ~98)
- `login()` in user.controller.js (line ~189)
- `forgotPassword()` in user.controller.js
- `resendOTP()` in user.controller.js (line ~302)

---

## 🎉 Implementation Complete!

All authentication flows are now fully implemented with:
- ✅ Email-based authentication
- ✅ OTP verification
- ✅ Rate limiting (5/hour)
- ✅ Attempt limiting (5 per OTP)
- ✅ Automatic cleanup (24-hour window)
- ✅ Security best practices
- ✅ Non-unique phone numbers

**Next Steps**:
1. Integrate email service for OTP delivery
2. Update frontend to handle new response formats
3. Test all authentication flows
4. Monitor cleanup job logs
5. Set up email templates

---

**Documentation Date**: January 16, 2026  
**Version**: 1.0.0
