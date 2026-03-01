# Client-Side Integration Guide for Authentication System

## 📋 Complete Authentication Endpoints Reference

This document provides a comprehensive guide for frontend integration with all response codes, special cases, and recommended UI flows.

---

## 🎯 Authentication Flow Overview

```
1. REGISTRATION FLOW
   Register → OTP Verification → Auto Login → Dashboard

2. LOGIN FLOW (VERIFIED USER)
   Login → Dashboard

3. LOGIN FLOW (UNVERIFIED USER)
   Login → OTP Verification → Auto Login → Dashboard

4. FORGOT PASSWORD FLOW
   Request OTP → Verify OTP → Reset Password → Login Page

5. RESEND OTP FLOW
   Available during any OTP verification step
```

---

## 🔐 Endpoint 1: REGISTER

### **`POST /api/user/register`**

**Purpose**: Create new user account and send OTP for email verification

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "password": "password123"
}
```

### Response Scenarios:

#### ✅ **Case 1: NEW USER - SUCCESS**
**Status Code**: `201 Created`
```json
{
  "success": true,
  "message": "Registration successful. OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development mode
}
```
**Client Action**:
- Store `userId` in state/localStorage
- Navigate to OTP verification page
- Show success message
- Pass userId and email to OTP component

---

#### 🔄 **Case 2: UNVERIFIED ACCOUNT EXISTS - OTP RESENT**
**Status Code**: `200 OK`
```json
{
  "success": true,
  "needsVerification": true,
  "message": "Account exists but not verified. New OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development mode
}
```
**Client Action**:
- Store `userId` in state/localStorage
- Navigate to OTP verification page
- Show message: "We found your account. New OTP has been sent."
- Update user details (name, phone, password) on backend
- Pass userId and email to OTP component

---

#### ⛔ **Case 3: EMAIL ALREADY REGISTERED (VERIFIED)**
**Status Code**: `409 Conflict`
```json
{
  "success": false,
  "message": "Email already registered"
}
```
**Client Action**:
- Show error message
- Suggest login instead
- Provide "Login" button/link

---

#### ⏱️ **Case 4: RATE LIMIT EXCEEDED**
**Status Code**: `429 Too Many Requests`
```json
{
  "success": false,
  "message": "OTP request limit reached. Try again in 45 minute(s)",
  "timeRemaining": 45
}
```
**Client Action**:
- Show countdown timer with remaining minutes
- Disable form submission
- Display message: "Too many OTP requests. Please wait {timeRemaining} minutes"
- Enable retry button when timer expires

---

#### ❌ **Case 5: VALIDATION ERRORS**
**Status Code**: `400 Bad Request`

**Missing Fields**:
```json
{
  "success": false,
  "message": "All fields are required"
}
```

**Invalid Email**:
```json
{
  "success": false,
  "message": "Please provide a valid email address"
}
```

**Invalid Phone**:
```json
{
  "success": false,
  "message": "Please provide a valid phone number with country code"
}
```

**Weak Password**:
```json
{
  "success": false,
  "message": "Password must be at least 6 characters long"
}
```

**Client Action**:
- Show inline validation errors
- Highlight invalid fields
- Disable submit button until valid

---

## 🔐 Endpoint 2: LOGIN

### **`POST /api/user/login`**

**Purpose**: Authenticate user with email and password

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### Response Scenarios:

#### ✅ **Case 1: VERIFIED USER - SUCCESS**
**Status Code**: `200 OK`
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
**Client Action**:
- Store token in secure storage (NOT localStorage - use httpOnly cookie)
- Store user data in state management (Redux/Zustand/Context)
- Navigate to dashboard/home
- Show success toast
- Token is automatically set in httpOnly cookie by backend

---

#### 🔐 **Case 2: UNVERIFIED USER - OTP REQUIRED** ⚠️ **SPECIAL CASE**
**Status Code**: `403 Forbidden`
```json
{
  "success": false,
  "needsVerification": true,
  "message": "Account not verified. OTP sent to your email.",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"  // Only in development mode
}
```
**Client Action**: ⭐ **IMPORTANT**
- Check for `needsVerification: true` flag
- Store `userId` in state/localStorage
- Navigate to OTP verification page
- Show message: "Please verify your email to continue"
- Pass userId and email to OTP component
- After OTP verification, user will be auto-logged in

**UI Flow**:
```
Login Form 
  ↓ (Submit)
Check response.needsVerification
  ↓ (if true)
Redirect to OTP Page
  ↓
Show OTP Input
  ↓
Verify OTP
  ↓
Auto Login + Redirect to Dashboard
```

---

#### ⏱️ **Case 3: UNVERIFIED USER - RATE LIMIT EXCEEDED**
**Status Code**: `403 Forbidden`
```json
{
  "success": false,
  "needsVerification": true,
  "message": "Account not verified. OTP request limit reached.",
  "userId": "507f1f77bcf86cd799439011",
  "timeRemaining": 30
}
```
**Client Action**:
- Show countdown timer
- Display: "Please verify your email. You can request a new OTP in {timeRemaining} minutes"
- Provide manual navigation to OTP page
- Show "Go to Verification" button

---

#### ❌ **Case 4: INVALID CREDENTIALS**
**Status Code**: `401 Unauthorized`
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```
**Client Action**:
- Show error message
- Don't reveal whether email exists or password is wrong (security)
- Clear password field
- Allow retry
- Suggest "Forgot Password" link

---

#### ❌ **Case 5: VALIDATION ERRORS**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Please provide email and password"
}
```
**Client Action**:
- Show inline validation
- Highlight missing fields

---

## 🔐 Endpoint 3: VERIFY OTP

### **`POST /api/user/verify-otp`**

**Purpose**: Verify OTP and activate user account (auto-login after verification)

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"
}
```

### Response Scenarios:

#### ✅ **Case 1: OTP VERIFIED - SUCCESS (AUTO LOGIN)**
**Status Code**: `200 OK`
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
**Client Action**:
- Store token (httpOnly cookie set automatically)
- Store user data in state
- Show success message: "Email verified! Redirecting..."
- Navigate to dashboard/home after 1-2 seconds
- Clear userId from temporary storage

---

#### ❌ **Case 2: INVALID OR EXPIRED OTP**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Invalid or expired OTP",
  "attemptsRemaining": 3
}
```
**Client Action**:
- Show error message
- Display remaining attempts: "Invalid OTP. {attemptsRemaining} attempts left"
- Clear OTP input fields
- Auto-focus first input
- Suggest "Resend OTP" if attempts running low

---

#### ⛔ **Case 3: MAX ATTEMPTS EXCEEDED**
**Status Code**: `429 Too Many Requests`
```json
{
  "success": false,
  "message": "Maximum verification attempts exceeded. Please request a new OTP."
}
```
**Client Action**:
- Disable OTP input fields
- Show prominent message
- Force user to request new OTP
- Show "Resend OTP" button prominently
- Clear current OTP inputs

---

#### ✅ **Case 4: ALREADY VERIFIED**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Account already verified. Please login."
}
```
**Client Action**:
- Redirect to login page
- Show message: "Your account is already verified. Please login."
- Provide "Go to Login" button

---

#### ❌ **Case 5: VALIDATION ERRORS**
**Status Code**: `400 Bad Request`

**Missing Fields**:
```json
{
  "success": false,
  "message": "User ID and OTP are required"
}
```

**Invalid UserId Format**:
```json
{
  "success": false,
  "message": "Invalid user ID format"
}
```

**Invalid OTP Format**:
```json
{
  "success": false,
  "message": "Invalid OTP format. OTP must be 6 digits"
}
```

**Client Action**:
- Validate OTP length (6 digits) before submission
- Show inline errors
- Auto-format input (numbers only)

---

#### ❌ **Case 6: USER NOT FOUND**
**Status Code**: `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```
**Client Action**:
- Redirect to registration page
- Show message: "Account not found. Please register again."
- Clear temporary data

---

## 🔐 Endpoint 4: RESEND OTP

### **`POST /api/user/resend-otp`**

**Purpose**: Resend OTP to user's email (rate limited to 5 per hour)

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011"
}
```

### Response Scenarios:

#### ✅ **Case 1: OTP RESENT - SUCCESS**
**Status Code**: `200 OK`
```json
{
  "success": true,
  "message": "OTP resent successfully to your email",
  "requestsRemaining": 3,
  "otp": "654321"  // Only in development mode
}
```
**Client Action**:
- Show success message: "New OTP sent! Check your email."
- Display requests remaining: "{requestsRemaining} OTP requests left"
- Reset resend timer (60 seconds)
- Clear current OTP inputs
- Auto-focus first OTP input
- Reset verification attempts counter

---

#### ⏱️ **Case 2: RATE LIMIT EXCEEDED**
**Status Code**: `429 Too Many Requests`
```json
{
  "success": false,
  "message": "OTP request limit reached. Try again in 45 minute(s)",
  "timeRemaining": 45
}
```
**Client Action**:
- Disable "Resend OTP" button
- Show countdown timer: "You can resend OTP in {timeRemaining} minutes"
- Display user-friendly message
- Show support contact option
- Enable button when timer expires

---

#### ✅ **Case 3: ALREADY VERIFIED**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Account already verified. Please login."
}
```
**Client Action**:
- Redirect to login page
- Show message: "Account already verified"
- Provide "Go to Login" button

---

#### ❌ **Case 4: VALIDATION ERRORS**
**Status Code**: `400 Bad Request`

**Missing UserId**:
```json
{
  "success": false,
  "message": "User ID is required"
}
```

**Invalid UserId**:
```json
{
  "success": false,
  "message": "Invalid user ID format"
}
```

**Client Action**:
- Should never happen if userId is properly stored
- Redirect to registration page if error occurs

---

#### ❌ **Case 5: USER NOT FOUND**
**Status Code**: `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```
**Client Action**:
- Redirect to registration page
- Show: "Session expired. Please register again."

---

## 🔐 Endpoint 5: FORGOT PASSWORD

### **`POST /api/user/forgot-password`**

**Purpose**: Request OTP for password reset

**Request Body**:
```json
{
  "email": "john@example.com"
}
```

### Response Scenarios:

#### ✅ **Case 1: OTP SENT - SUCCESS**
**Status Code**: `200 OK`
```json
{
  "success": true,
  "message": "OTP sent to your registered phone number",
  "userId": "507f1f77bcf86cd799439011",
  "otp": "789012"  // Only in development mode
}
```
**Client Action**:
- Store `userId` in state/localStorage
- Navigate to password reset OTP page
- Show: "OTP sent to your email"
- Pass userId to reset password flow

---

#### ❌ **Case 2: USER NOT FOUND**
**Status Code**: `404 Not Found`
```json
{
  "success": false,
  "message": "User not found"
}
```
**Client Action**:
- Show error: "No account found with this email"
- Suggest registration
- Provide "Create Account" button

---

#### ❌ **Case 3: VALIDATION ERROR**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Please provide email or phone number"
}
```
**Client Action**:
- Show inline validation
- Highlight email field

---

## 🔐 Endpoint 6: RESET PASSWORD

### **`POST /api/user/reset-password`**

**Purpose**: Verify OTP and set new password

**Request Body**:
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "otp": "789012",
  "newPassword": "newPassword456"
}
```

### Response Scenarios:

#### ✅ **Case 1: PASSWORD RESET - SUCCESS**
**Status Code**: `200 OK`
```json
{
  "success": true,
  "message": "Password reset successful. Please login with your new password."
}
```
**Client Action**:
- Show success message
- Navigate to login page after 2 seconds
- Clear all temporary data
- Pre-fill email in login form (if available)

---

#### ❌ **Case 2: INVALID OR EXPIRED OTP**
**Status Code**: `400 Bad Request`
```json
{
  "success": false,
  "message": "Invalid or expired OTP"
}
```
**Client Action**:
- Show error message
- Clear OTP field
- Provide "Resend OTP" option
- Keep password fields filled

---

#### ❌ **Case 3: VALIDATION ERRORS**
**Status Code**: `400 Bad Request`

**Weak Password**:
```json
{
  "success": false,
  "message": "Password must be at least 6 characters long"
}
```

**Missing Fields**:
```json
{
  "success": false,
  "message": "User ID, OTP, and new password are required"
}
```

**Client Action**:
- Show inline validation errors
- Password strength indicator
- Disable submit until valid

---

## 🎨 Frontend Implementation Checklist

### ✅ **1. State Management**
```javascript
// Recommended state structure
const [authState, setAuthState] = useState({
  userId: null,           // Store temporarily during OTP flow
  email: null,            // For display purposes
  isVerifying: false,     // Show loading states
  needsVerification: false // Track if OTP is required
});
```

### ✅ **2. Handle Special Cases in Login**
```javascript
const handleLogin = async (credentials) => {
  const response = await loginAPI(credentials);
  
  // Check for unverified user scenario
  if (response.needsVerification) {
    // Store userId for OTP verification
    setAuthState({
      userId: response.userId,
      email: credentials.email,
      needsVerification: true
    });
    
    // Navigate to OTP page
    navigate('/verify-otp', { 
      state: { 
        userId: response.userId,
        email: credentials.email,
        message: response.message 
      }
    });
  } else if (response.success) {
    // Normal login flow
    setUser(response.user);
    navigate('/dashboard');
  }
};
```

### ✅ **3. Handle Special Cases in Register**
```javascript
const handleRegister = async (data) => {
  const response = await registerAPI(data);
  
  // Both new registration and existing unverified account
  // should navigate to OTP verification
  if (response.success || response.needsVerification) {
    setAuthState({
      userId: response.userId,
      email: data.email,
      needsVerification: true
    });
    
    navigate('/verify-otp', {
      state: {
        userId: response.userId,
        email: data.email,
        isNewRegistration: !response.needsVerification
      }
    });
  }
};
```

### ✅ **4. OTP Verification Component**
```javascript
const OTPVerification = ({ userId, email }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [attemptsRemaining, setAttemptsRemaining] = useState(5);
  const [resendTimer, setResendTimer] = useState(60);
  
  const handleVerify = async () => {
    const response = await verifyOTPAPI({ userId, otp: otp.join('') });
    
    if (response.success) {
      // Auto-login after verification
      setUser(response.user);
      navigate('/dashboard');
    } else if (response.attemptsRemaining !== undefined) {
      setAttemptsRemaining(response.attemptsRemaining);
      // Clear OTP inputs
      setOtp(['', '', '', '', '', '']);
    }
  };
  
  const handleResend = async () => {
    const response = await resendOTPAPI({ userId });
    
    if (response.success) {
      setResendTimer(60); // Reset timer
      setAttemptsRemaining(5); // Reset attempts
    }
  };
};
```

### ✅ **5. Rate Limiting UI**
```javascript
const RateLimitMessage = ({ timeRemaining }) => {
  const [minutes, setMinutes] = useState(timeRemaining);
  
  useEffect(() => {
    if (minutes > 0) {
      const timer = setTimeout(() => setMinutes(minutes - 1), 60000);
      return () => clearTimeout(timer);
    }
  }, [minutes]);
  
  return (
    <div className="alert alert-warning">
      Too many requests. Please try again in {minutes} minute(s)
    </div>
  );
};
```

---

## 🎯 Current Frontend Analysis

### **AuthLayout.jsx** ✅
**Status**: Good implementation with Lottie animations

**Strengths**:
- Context provider for animation type switching
- Responsive design
- Beautiful UI with gradients

**Recommendations**:
1. Add error boundary for animation loading failures
2. Consider lazy loading Lottie data
3. Add loading skeleton for animation

### **LoginForm.jsx** ⚠️
**Status**: Needs updates for OTP flow

**Current Issues**:
1. ❌ Doesn't handle `needsVerification` response
2. ❌ No navigation to OTP page for unverified users
3. ❌ Doesn't store userId for OTP flow
4. ❌ Only supports email OR phone (backend now requires email)

**Required Changes**:
```javascript
// Update handleSubmit to check for needsVerification
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await login({ 
      email: formData.emailOrPhone, // Should be email only
      password: formData.password 
    });
    
    // NEW: Check for needsVerification flag
    if (response?.needsVerification) {
      // Store userId and navigate to OTP
      localStorage.setItem('pendingVerificationUserId', response.userId);
      navigate('/verify-otp', {
        state: {
          userId: response.userId,
          email: formData.emailOrPhone,
          fromLogin: true
        }
      });
      return;
    }
    
    if (response?.success) {
      // Normal login flow
      queryClient.invalidateQueries([QUERY_KEYS.GET_CURRENT_USER]);
      onClose();
      window.location.reload();
    }
  } catch (error) {
    // Handle errors
  }
};
```

### **RegisterForm.jsx** ✅
**Status**: Good foundation, minor updates needed

**Current Strengths**:
- Already has OTP verification integration
- Switches animation type correctly
- Handles userId properly

**Recommendations**:
1. Handle `needsVerification: true` response (existing unverified account)
2. Show different message for existing vs new account
3. Update user details on backend when unverified account exists

**Suggested Enhancement**:
```javascript
const handleSubmit = async (data) => {
  const response = await register(data);
  
  if (response?.success) {
    setUserId(response.userId);
    setUserEmail(data.email);
    
    // Check if it's an existing unverified account
    if (response.needsVerification) {
      // Show message: "Account found! OTP resent"
      toast.info('We found your account. New OTP sent to your email.');
    } else {
      // Show message: "Registration successful!"
      toast.success('Registration successful! Check your email for OTP.');
    }
    
    setShowOTP(true);
  }
};
```

### **OTPVerification.jsx** ✅
**Status**: Well implemented

**Strengths**:
- Auto-focus and keyboard navigation
- Timer for resend button
- Error handling
- Prevents page unload during verification

**Recommendations**:
1. Display `attemptsRemaining` from response
2. Show `requestsRemaining` after resend
3. Handle rate limit errors with countdown
4. Display different messages for different contexts (register vs login vs forgot password)

**Suggested Enhancement**:
```javascript
// Add attempts display
{error && attemptsRemaining && (
  <div className="text-warning">
    {attemptsRemaining} attempts remaining
  </div>
)}

// Add rate limit handling
{timeRemaining && (
  <div className="text-danger">
    Too many requests. Try again in {timeRemaining} minutes
  </div>
)}
```

---

## 📊 Response Code Summary Table

| Endpoint | Success Code | Error Codes | Special Cases |
|----------|-------------|-------------|---------------|
| **Register** | 201, 200 | 400, 409, 429 | 200 = Unverified exists |
| **Login** | 200 | 400, 401, 403 | 403 = Needs verification |
| **Verify OTP** | 200 | 400, 404, 429 | Auto-login on success |
| **Resend OTP** | 200 | 400, 404, 429 | Rate limited (5/hour) |
| **Forgot Password** | 200 | 400, 404 | Returns userId |
| **Reset Password** | 200 | 400, 404 | No auto-login |

---

## 🚨 Critical Integration Points

### 1. **Login with Unverified Account** (Most Important)
```javascript
// Always check needsVerification flag
if (response.needsVerification) {
  // Redirect to OTP, NOT to dashboard
  navigate('/verify-otp', { state: { userId, email } });
}
```

### 2. **Auto-Login After OTP Verification**
```javascript
// After successful OTP verification, token is automatically set
// Just update UI state and navigate
if (verifyResponse.success) {
  setUser(verifyResponse.user);
  navigate('/dashboard');
}
```

### 3. **Rate Limiting Display**
```javascript
// Always show timeRemaining to user
if (response.timeRemaining) {
  showCountdownTimer(response.timeRemaining);
  disableOTPButton();
}
```

### 4. **Attempts Tracking**
```javascript
// Show attempts remaining to reduce user frustration
if (response.attemptsRemaining !== undefined) {
  showAttemptsRemaining(response.attemptsRemaining);
  if (response.attemptsRemaining === 0) {
    forceResendOTP();
  }
}
```

---

## 📝 Testing Checklist for Frontend

- [ ] Register new user → OTP → Auto login
- [ ] Register with existing unverified email → OTP → Auto login
- [ ] Login with verified account → Dashboard
- [ ] Login with unverified account → OTP → Auto login
- [ ] Login with wrong password → Error message
- [ ] OTP verification success → Auto login
- [ ] OTP verification with wrong code → Show attempts remaining
- [ ] OTP verification max attempts → Force resend
- [ ] Resend OTP success → Reset timer and attempts
- [ ] Resend OTP rate limit → Show countdown
- [ ] Forgot password → OTP → Reset → Login
- [ ] All validation errors display correctly
- [ ] All loading states work properly
- [ ] Rate limiting UI displays countdown
- [ ] Mobile responsiveness for OTP inputs

---

**Document Version**: 1.0  
**Last Updated**: January 16, 2026  
**Backend API Version**: Compatible with auth-api-reference.md
