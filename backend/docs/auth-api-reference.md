# Authentication API Quick Reference

## 📌 Endpoints Overview

### 1. Register New User
```
POST /api/user/register
```

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "password123"
}
```

**Success Response** (201):
```json
{
  "success": true,
  "message": "Registration successful. OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development
}
```

**Unverified Account Exists** (200):
```json
{
  "success": true,
  "needsVerification": true,
  "message": "Account exists but not verified. New OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development
}
```

---

### 2. Verify OTP
```
POST /api/user/verify-otp
```

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Account verified successfully. You are now logged in.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "isVerified": true,
    "verifiedAt": "2026-01-16T10:30:00.000Z",
    "createdAt": "2026-01-16T10:00:00.000Z",
    "updatedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**Invalid OTP** (400):
```json
{
  "success": false,
  "message": "Invalid or expired OTP",
  "attemptsRemaining": 3
}
```

**Max Attempts Exceeded** (429):
```json
{
  "success": false,
  "message": "Maximum verification attempts exceeded. Please request a new OTP."
}
```

---

### 3. Login
```
POST /api/user/login
```

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response - Verified User** (200):
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "isVerified": true,
    "verifiedAt": "2026-01-16T10:30:00.000Z",
    "createdAt": "2026-01-16T10:00:00.000Z",
    "updatedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

**Unverified Account** (403):
```json
{
  "success": false,
  "needsVerification": true,
  "message": "Account not verified. OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development
}
```

**Invalid Credentials** (401):
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

---

### 4. Resend OTP
```
POST /api/user/resend-otp
```

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "OTP resent successfully to your email",
  "requestsRemaining": 3,
  "otp": "654321"  // Only in development
}
```

**Rate Limit Exceeded** (429):
```json
{
  "success": false,
  "message": "OTP request limit reached. Try again in 45 minute(s)",
  "timeRemaining": 45
}
```

**Already Verified** (400):
```json
{
  "success": false,
  "message": "Account already verified. Please login."
}
```

---

### 5. Forgot Password
```
POST /api/user/forgot-password
```

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "OTP sent to your registered phone number",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "789012"  // Only in development
}
```

---

### 6. Reset Password
```
POST /api/user/reset-password
```

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "otp": "789012",
  "newPassword": "newPassword456"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Password reset successful. Please login with your new password."
}
```

---

### 7. Get Profile
```
GET /api/user/me
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "user": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "isVerified": true,
    "verifiedAt": "2026-01-16T10:30:00.000Z",
    "createdAt": "2026-01-16T10:00:00.000Z",
    "updatedAt": "2026-01-16T10:30:00.000Z"
  }
}
```

---

### 8. Update Profile
```
PUT /api/user/profile
Authorization: Bearer <token>
```

**Request Body** (at least one field required):
```json
{
  "name": "John Smith",
  "email": "john.smith@example.com",
  "phone": "+1987654321"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "userId": "507f1f77bcf86cd799439011",
    "name": "John Smith",
    "email": "john.smith@example.com",
    "phone": "+1987654321",
    "isVerified": true,
    "verifiedAt": "2026-01-16T10:30:00.000Z",
    "createdAt": "2026-01-16T10:00:00.000Z",
    "updatedAt": "2026-01-16T12:00:00.000Z"
  }
}
```

---

### 9. Change Password
```
PUT /api/user/change-password
Authorization: Bearer <token>
```

**Request Body**:
```json
{
  "currentPassword": "password123",
  "newPassword": "newPassword456"
}
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Password changed successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### 10. Logout
```
POST /api/user/logout
Authorization: Bearer <token>
```

**Success Response** (200):
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 11. Get User Bookings
```
GET /api/user/bookings
Authorization: Bearer <token>
```

**Query Parameters**:
- `page` (default: 1)
- `limit` (default: 20)
- `sortBy` (default: "createdAt")
- `sortOrder` (default: "desc")
- `type` (optional: "flight", "car", "bus", "train", "hotel")

**Success Response** (200):
```json
{
  "success": true,
  "bookings": [...],
  "summary": {
    "flight": 5,
    "car": 2,
    "bus": 1,
    "train": 3,
    "hotel": 4,
    "total": 15
  },
  "pagination": {
    "total": 15,
    "currentPage": 1,
    "totalPages": 1,
    "limit": 20,
    "hasMore": false
  }
}
```

---

## 🔒 Rate Limits

- **OTP Requests**: 5 per hour per email
- **Verification Attempts**: 5 per OTP
- **OTP Validity**: 10 minutes
- **Account Cleanup**: 24 hours for unverified accounts

---

## 📧 Email Integration (TODO)

All OTP endpoints currently log to console. Replace `console.log` with actual email service integration:

1. Choose service: Nodemailer, SendGrid, AWS SES
2. Configure credentials in `.env`
3. Create email templates
4. Update OTP generation functions

---

## 🧪 Testing with Postman

### Setup:
1. Import this file as collection
2. Set base URL: `http://localhost:3000`
3. Store `userId` and `token` from responses for subsequent requests

### Test Flow:
1. Register → Get `userId`
2. Verify OTP → Get `token`
3. Get Profile (with token)
4. Update Profile (with token)
5. Logout

---

**Last Updated**: January 16, 2026
