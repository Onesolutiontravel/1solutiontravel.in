# Authentication Flows Visual Guide

## 🎯 Complete User Journey Maps

---

## Flow 1: New User Registration → Verification → Auto-Login

```
┌─────────────────────────────────────────────────────────────────┐
│                    NEW USER REGISTRATION FLOW                    │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Registration Form
┌──────────────────┐
│  Register Page   │
│                  │
│  Name:    [....] │
│  Email:   [....] │
│  Phone:   [....] │
│  Password:[....] │
│                  │
│  [Register] Btn  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/register
         │
         ↓
┌────────────────────────────┐
│ Response: 201 Created      │
│ {                          │
│   "success": true,         │
│   "message": "OTP sent",   │
│   "userId": "507f..."      │
│ }                          │
└────────┬───────────────────┘
         │ Navigate to OTP page
         ↓

STEP 2: OTP Verification
┌──────────────────┐
│  OTP Page        │
│                  │
│  Enter OTP:      │
│  [_][_][_][_][_][_] │
│                  │
│  [Verify] Btn    │
│  [Resend OTP]    │
└────────┬─────────┘
         │ Submit OTP
         ↓
    POST /api/user/verify-otp
         │
         ↓
┌────────────────────────────┐
│ Response: 200 OK           │
│ {                          │
│   "success": true,         │
│   "token": "eyJ...",       │ ← Auto-login token
│   "user": { ... }          │
│ }                          │
└────────┬───────────────────┘
         │ Redirect (auto-logged in)
         ↓
┌──────────────────┐
│   Dashboard      │
│                  │
│  Welcome, John!  │
└──────────────────┘

✅ USER IS NOW VERIFIED & LOGGED IN
```

---

## Flow 2: Login with Verified Account (Normal Flow)

```
┌─────────────────────────────────────────────────────────────────┐
│                  VERIFIED USER LOGIN FLOW                        │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Login Form
┌──────────────────┐
│  Login Page      │
│                  │
│  Email:    [....] │
│  Password: [....] │
│                  │
│  [Login] Button  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/login
         │
         ↓
┌────────────────────────────┐
│ Response: 200 OK           │
│ {                          │
│   "success": true,         │
│   "token": "eyJ...",       │
│   "user": {                │
│     "isVerified": true ✓   │
│   }                        │
│ }                          │
└────────┬───────────────────┘
         │ Redirect
         ↓
┌──────────────────┐
│   Dashboard      │
│                  │
│  Welcome back!   │
└──────────────────┘

✅ USER LOGGED IN DIRECTLY
```

---

## Flow 3: Login with Unverified Account ⚠️ (Special Case)

```
┌─────────────────────────────────────────────────────────────────┐
│         UNVERIFIED USER LOGIN FLOW (REQUIRES OTP)               │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Login Attempt
┌──────────────────┐
│  Login Page      │
│                  │
│  Email:    [....] │
│  Password: [....] │
│                  │
│  [Login] Button  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/login
         │
         ↓ Backend checks:
         │ 1. Password ✓ (correct)
         │ 2. isVerified ✗ (false)
         │ 3. Generate OTP
         │ 4. Send OTP via email
         ↓
┌────────────────────────────────────────┐
│ Response: 403 Forbidden                │
│ {                                      │
│   "success": false,        ← Important!│
│   "needsVerification": true, ← Check! │
│   "message": "Account not verified",   │
│   "userId": "507f..."                  │
│ }                                      │
└────────┬───────────────────────────────┘
         │
         │ Frontend checks:
         │ if (response.needsVerification)
         │ → Redirect to OTP page
         │ → Do NOT go to dashboard
         ↓

STEP 2: OTP Verification Required
┌──────────────────┐
│  OTP Page        │
│                  │
│  "Please verify  │
│   your email"    │
│                  │
│  [_][_][_][_][_][_] │
│                  │
│  [Verify] Btn    │
└────────┬─────────┘
         │ Submit OTP
         ↓
    POST /api/user/verify-otp
         │
         ↓
┌────────────────────────────┐
│ Response: 200 OK           │
│ {                          │
│   "success": true,         │
│   "message": "Verified!",  │
│   "token": "eyJ...",       │ ← Auto-login
│   "user": {                │
│     "isVerified": true ✓   │
│   }                        │
│ }                          │
└────────┬───────────────────┘
         │ Now verified & logged in
         ↓
┌──────────────────┐
│   Dashboard      │
│                  │
│  Welcome!        │
└──────────────────┘

✅ USER VERIFIED & AUTO-LOGGED IN
```

---

## Flow 4: Register with Existing Unverified Email

```
┌─────────────────────────────────────────────────────────────────┐
│     REGISTER WITH EXISTING UNVERIFIED ACCOUNT FLOW              │
└─────────────────────────────────────────────────────────────────┘

STEP 1: User tries to register
┌──────────────────┐
│  Register Page   │
│                  │
│  Email: john@... │ ← Email already exists
│  (other fields)  │    but not verified
│                  │
│  [Register] Btn  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/register
         │
         ↓ Backend finds:
         │ - Email exists ✓
         │ - isVerified = false
         │ - Update user details
         │ - Generate new OTP
         ↓
┌────────────────────────────────────────┐
│ Response: 200 OK                       │
│ {                                      │
│   "success": true,                     │
│   "needsVerification": true, ← Flag!  │
│   "message": "Account exists but...",  │
│   "userId": "507f..."                  │
│ }                                      │
└────────┬───────────────────────────────┘
         │ Show message:
         │ "We found your account!
         │  New OTP sent to your email."
         ↓
┌──────────────────┐
│  OTP Page        │
│                  │
│  [_][_][_][_][_][_] │
│                  │
│  [Verify] Btn    │
└────────┬─────────┘
         │
         ↓
    (Same OTP verification flow as above)
         │
         ↓
┌──────────────────┐
│   Dashboard      │
└──────────────────┘

✅ EXISTING ACCOUNT UPDATED & VERIFIED
```

---

## Flow 5: OTP Verification with Max Attempts

```
┌─────────────────────────────────────────────────────────────────┐
│           OTP VERIFICATION - MAX ATTEMPTS EXCEEDED               │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────┐
│  OTP Page        │
│  Attempt 1       │
│  [1][2][3][4][5][6] │ ← Wrong OTP
└────────┬─────────┘
         │ Submit
         ↓
┌────────────────────────────────────┐
│ Response: 400 Bad Request          │
│ {                                  │
│   "success": false,                │
│   "message": "Invalid OTP",        │
│   "attemptsRemaining": 4           │
│ }                                  │
└────────┬───────────────────────────┘
         │ Show: "4 attempts left"
         ↓
┌──────────────────┐
│  OTP Page        │
│  Attempt 2-5     │
│  "4 attempts left"│ ← Keep trying...
└────────┬─────────┘
         │
         │ (After 5 failed attempts)
         ↓
┌────────────────────────────────────┐
│ Response: 429 Too Many Requests    │
│ {                                  │
│   "success": false,                │
│   "message": "Max attempts..."     │
│ }                                  │
└────────┬───────────────────────────┘
         │ Disable OTP inputs
         ↓
┌──────────────────┐
│  OTP Page        │
│                  │
│  "Maximum        │
│   attempts       │
│   exceeded"      │
│                  │
│  [❌] OTP inputs  │ ← Disabled
│  [Request New    │ ← Enable this
│   OTP] Button    │
└────────┬─────────┘
         │ User clicks
         ↓
    POST /api/user/resend-otp
         │
         ↓
┌────────────────────────────────────┐
│ Response: 200 OK                   │
│ {                                  │
│   "success": true,                 │
│   "message": "OTP resent",         │
│   "requestsRemaining": 4           │
│ }                                  │
└────────┬───────────────────────────┘
         │ Reset:
         │ - attempts = 0
         │ - Enable OTP inputs
         │ - Clear OTP fields
         ↓
┌──────────────────┐
│  OTP Page        │
│  (Fresh start)   │
│  [_][_][_][_][_][_] │ ← Re-enabled
│  "5 attempts     │
│   remaining"     │
└──────────────────┘
```

---

## Flow 6: Rate Limiting (5 OTP Requests per Hour)

```
┌─────────────────────────────────────────────────────────────────┐
│              OTP RATE LIMITING (5 PER HOUR)                      │
└─────────────────────────────────────────────────────────────────┘

User Flow:

Register/Login → OTP Page (Request 1) ✓
    ↓
Resend OTP (Request 2) ✓
    ↓
Resend OTP (Request 3) ✓
    ↓
Resend OTP (Request 4) ✓
    ↓
Resend OTP (Request 5) ✓
    ↓
Resend OTP (Request 6) ✗ → BLOCKED!
    ↓
┌────────────────────────────────────────┐
│ Response: 429 Too Many Requests        │
│ {                                      │
│   "success": false,                    │
│   "message": "OTP request limit...",   │
│   "timeRemaining": 45  ← Minutes!     │
│ }                                      │
└────────┬───────────────────────────────┘
         │
         ↓
┌──────────────────────────────────────┐
│  OTP Page                            │
│                                      │
│  ⚠️ Rate Limit Exceeded              │
│                                      │
│  "Too many OTP requests."            │
│  "Please wait:"                      │
│                                      │
│   ┌─────────────────┐                │
│   │  45:00 minutes  │ ← Countdown   │
│   └─────────────────┘                │
│                                      │
│  [❌ Resend OTP] ← Disabled          │
│                                      │
│  Need help? Contact support          │
└──────────────────────────────────────┘
         │
         │ (After 45 minutes)
         ↓
┌──────────────────────────────────────┐
│  OTP Page                            │
│                                      │
│  ✓ Time expired                      │
│                                      │
│  [✓ Resend OTP] ← Re-enabled        │
└──────────────────────────────────────┘
```

---

## Flow 7: Forgot Password

```
┌─────────────────────────────────────────────────────────────────┐
│                   FORGOT PASSWORD FLOW                           │
└─────────────────────────────────────────────────────────────────┘

STEP 1: Request Password Reset
┌──────────────────┐
│  Login Page      │
│                  │
│  [Forgot         │
│   Password?]     │
└────────┬─────────┘
         │ Click
         ↓
┌──────────────────┐
│  Forgot Password │
│  Page            │
│                  │
│  Email: [.......]│
│                  │
│  [Send OTP] Btn  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/forgot-password
         │
         ↓
┌────────────────────────────┐
│ Response: 200 OK           │
│ {                          │
│   "success": true,         │
│   "message": "OTP sent",   │
│   "userId": "507f..."      │
│ }                          │
└────────┬───────────────────┘
         │ Navigate
         ↓

STEP 2: Verify OTP & Reset Password
┌──────────────────┐
│  Reset Password  │
│  Page            │
│                  │
│  Enter OTP:      │
│  [_][_][_][_][_][_] │
│                  │
│  New Password:   │
│  [............]  │
│                  │
│  [Reset] Button  │
└────────┬─────────┘
         │ Submit
         ↓
    POST /api/user/reset-password
         │
         ↓
┌────────────────────────────┐
│ Response: 200 OK           │
│ {                          │
│   "success": true,         │
│   "message": "Password     │
│    reset successful"       │
│ }                          │
└────────┬───────────────────┘
         │ Show success message
         │ Redirect after 2 seconds
         ↓
┌──────────────────┐
│  Login Page      │
│                  │
│  "Password reset │
│   successful!    │
│   Please login"  │
│                  │
│  Email: john@... │ ← Pre-filled
└──────────────────┘

✅ PASSWORD RESET COMPLETE
```

---

## Decision Tree: Response Handling

```
┌─────────────────────────────────────────────────────┐
│          RESPONSE HANDLING DECISION TREE             │
└─────────────────────────────────────────────────────┘

After API Call:
    │
    ├─── response.success === true?
    │    │
    │    ├─── YES → Check endpoint
    │    │    │
    │    │    ├─── Register/Login
    │    │    │    │
    │    │    │    ├─── response.needsVerification === true?
    │    │    │    │    │
    │    │    │    │    ├─── YES → Navigate to OTP page
    │    │    │    │    │           (Don't go to dashboard!)
    │    │    │    │    │
    │    │    │    │    └─── NO  → Navigate to dashboard
    │    │    │    │            (Normal login)
    │    │    │    │
    │    │    ├─── Verify OTP
    │    │    │    └─── Navigate to dashboard
    │    │    │         (Auto-login complete)
    │    │    │
    │    │    ├─── Resend OTP
    │    │    │    └─── Reset timer, clear OTP inputs
    │    │    │
    │    │    └─── Reset Password
    │    │         └─── Navigate to login page
    │    │
    │    └─── NO → Check status code
    │         │
    │         ├─── 400 (Bad Request)
    │         │    │
    │         │    ├─── attemptsRemaining exists?
    │         │    │    └─── Show attempts left
    │         │    │         If 0 → Force resend
    │         │    │
    │         │    └─── Show validation error
    │         │
    │         ├─── 401 (Unauthorized)
    │         │    └─── "Invalid credentials"
    │         │
    │         ├─── 403 (Forbidden)
    │         │    │
    │         │    └─── needsVerification === true?
    │         │         │
    │         │         ├─── YES + timeRemaining?
    │         │         │    └─── Show countdown timer
    │         │         │
    │         │         └─── YES
    │         │              └─── Navigate to OTP page
    │         │
    │         ├─── 404 (Not Found)
    │         │    └─── "Account not found"
    │         │         Suggest registration
    │         │
    │         ├─── 409 (Conflict)
    │         │    └─── "Email already registered"
    │         │         Suggest login
    │         │
    │         └─── 429 (Too Many Requests)
    │              │
    │              └─── timeRemaining exists?
    │                   └─── Show countdown timer
    │                        Disable actions
    │
    └─── Error object
         └─── Show generic error message
              "Something went wrong"
```

---

## UI State Management Map

```
┌─────────────────────────────────────────────────────────────────┐
│                  FRONTEND STATE MANAGEMENT                       │
└─────────────────────────────────────────────────────────────────┘

AuthContext/Store State:
{
  // User State
  user: {
    userId: string | null,
    name: string,
    email: string,
    phone: string,
    isVerified: boolean,
    token: string  // Stored in httpOnly cookie
  },
  
  // Verification State (Temporary)
  pendingVerification: {
    userId: string,
    email: string,
    context: 'register' | 'login' | 'forgot-password',
    timestamp: Date
  },
  
  // UI State
  isLoading: boolean,
  error: string | null,
  
  // Rate Limiting State
  rateLimitInfo: {
    isLimited: boolean,
    timeRemaining: number,  // minutes
    expiresAt: Date
  },
  
  // OTP State
  otpState: {
    attemptsRemaining: number,  // max 5
    requestsRemaining: number,  // max 5 per hour
    canResend: boolean,
    resendTimer: number  // seconds
  }
}

State Transitions:

Login (Verified) → user populated, navigate /dashboard
Login (Unverified) → pendingVerification set, navigate /otp
Register → pendingVerification set, navigate /otp
OTP Success → user populated, pendingVerification cleared, navigate /dashboard
Rate Limit → rateLimitInfo updated, show countdown
Max Attempts → otpState.attemptsRemaining = 0, force resend
```

---

## Component Communication Flow

```
┌─────────────────────────────────────────────────────────────────┐
│            COMPONENT COMMUNICATION ARCHITECTURE                  │
└─────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────┐
│                    AuthLayout.jsx                     │
│  (Animation Context Provider)                         │
│  ┌─────────────────────────────────────────────────┐ │
│  │  Animation Type State                           │ │
│  │  - 'login' → Show login animation               │ │
│  │  - 'otp' → Show OTP animation                   │ │
│  └─────────────────────────────────────────────────┘ │
│                         │                             │
│         ┌───────────────┼───────────────┐             │
│         │               │               │             │
│         ↓               ↓               ↓             │
│  ┌─────────────┐ ┌─────────────┐ ┌──────────────┐   │
│  │ LoginPage   │ │RegisterPage │ │ForgotPassPage│   │
│  └──────┬──────┘ └──────┬──────┘ └──────┬───────┘   │
│         │               │               │             │
└─────────┼───────────────┼───────────────┼─────────────┘
          │               │               │
          ↓               ↓               ↓
    ┌─────────────┐ ┌─────────────┐ ┌──────────────┐
    │ LoginForm   │ │RegisterForm │ │ForgotPassForm│
    └──────┬──────┘ └──────┬──────┘ └──────┬───────┘
           │               │               │
           │ needsVerif?   │ success?      │ success?
           │     Yes       │     Yes       │     Yes
           └───────┬───────┴───────┬───────┴────────┘
                   │               │
                   ↓               ↓
            ┌──────────────────────────┐
            │  Navigate to OTP Page    │
            │  with state:             │
            │  - userId                │
            │  - email                 │
            │  - context               │
            └────────────┬─────────────┘
                         ↓
              ┌──────────────────┐
              │ OTPVerification  │
              │                  │
              │ - Verify OTP     │
              │ - Resend OTP     │
              │ - Show attempts  │
              │ - Rate limiting  │
              └────────┬─────────┘
                       │
                       │ Success
                       ↓
              ┌──────────────────┐
              │   Dashboard      │
              │  (Auto-logged in)│
              └──────────────────┘
```

---

## Error Recovery Flows

```
┌─────────────────────────────────────────────────────────────────┐
│                     ERROR RECOVERY PATHS                         │
└─────────────────────────────────────────────────────────────────┘

Error: Max OTP Attempts
    ↓
Disable OTP inputs
    ↓
Show "Request New OTP" button
    ↓
User clicks → POST /resend-otp
    ↓
Success → Reset attempts, enable inputs
    ↓
User can try again

──────────────────────────────────────────

Error: Rate Limit Exceeded
    ↓
Show countdown timer
    ↓
Disable all OTP request buttons
    ↓
Wait for timer to expire
    ↓
Enable buttons automatically
    ↓
User can request new OTP

──────────────────────────────────────────

Error: Invalid Credentials (Login)
    ↓
Show error message
    ↓
Clear password field (keep email)
    ↓
Suggest "Forgot Password?" link
    ↓
Allow retry

──────────────────────────────────────────

Error: Email Already Registered
    ↓
Show "Email already in use"
    ↓
Suggest "Login instead" button
    ↓
Navigate to login page
    ↓
Pre-fill email

──────────────────────────────────────────

Error: Account Not Found (Forgot Password)
    ↓
Show "No account found"
    ↓
Suggest "Create Account" button
    ↓
Navigate to register page
    ↓
Pre-fill email

──────────────────────────────────────────

Error: Network/Server Error
    ↓
Show friendly error message
    ↓
Provide "Try Again" button
    ↓
Preserve form data
    ↓
Retry on click
```

---

**Visual Guide Version**: 1.0  
**Last Updated**: January 16, 2026  
**Companion Documents**: 
- client-integration-guide.md
- response-codes-quick-ref.md
- auth-api-reference.md
