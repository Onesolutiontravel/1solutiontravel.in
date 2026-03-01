# Authentication Response Codes Quick Reference

## 📊 All Endpoints Response Matrix

| Endpoint | Method | Success | Error Codes | Special Flag | Description |
|----------|--------|---------|-------------|--------------|-------------|
| `/api/user/register` | POST | 201, 200 | 400, 409, 429 | `needsVerification` | 200 = Unverified account exists |
| `/api/user/login` | POST | 200 | 400, 401, 403 | `needsVerification` | 403 = Account needs OTP |
| `/api/user/verify-otp` | POST | 200 | 400, 404, 429 | - | Auto-login after success |
| `/api/user/resend-otp` | POST | 200 | 400, 404, 429 | `timeRemaining` | Rate limit: 5/hour |
| `/api/user/forgot-password` | POST | 200 | 400, 404 | - | Returns userId |
| `/api/user/reset-password` | POST | 200 | 400, 404 | - | No auto-login |

---

## 🎯 Critical Response Flags

### **`needsVerification: true`**
**Appears in**: Register (200), Login (403)

**Meaning**: User exists but email not verified - redirect to OTP page

**Example**:
```json
{
  "success": false,
  "needsVerification": true,
  "message": "Account not verified. OTP sent to your email.",
  "userId": "507f...",
  "otp": "123456"
}
```

**Client Action**:
```javascript
if (response.needsVerification) {
  navigate('/verify-otp', { 
    state: { userId: response.userId, email } 
  });
}
```

---

### **`attemptsRemaining: number`**
**Appears in**: Verify OTP (400)

**Meaning**: Failed OTP verification, shows remaining attempts (max 5)

**Example**:
```json
{
  "success": false,
  "message": "Invalid or expired OTP",
  "attemptsRemaining": 3
}
```

**Client Action**:
```javascript
if (response.attemptsRemaining !== undefined) {
  showMessage(`${response.attemptsRemaining} attempts left`);
  if (response.attemptsRemaining === 0) {
    disableOTPInput();
    showResendButton();
  }
}
```

---

### **`timeRemaining: number`**
**Appears in**: Register (429), Login (403), Resend OTP (429)

**Meaning**: Rate limit exceeded, shows minutes until next OTP request allowed

**Example**:
```json
{
  "success": false,
  "message": "OTP request limit reached. Try again in 45 minute(s)",
  "timeRemaining": 45
}
```

**Client Action**:
```javascript
if (response.timeRemaining) {
  startCountdown(response.timeRemaining);
  disableOTPButton();
  showMessage(`Wait ${response.timeRemaining} minutes`);
}
```

---

### **`requestsRemaining: number`**
**Appears in**: Resend OTP (200)

**Meaning**: Shows remaining OTP requests in current hour (max 5 per hour)

**Example**:
```json
{
  "success": true,
  "message": "OTP resent successfully",
  "requestsRemaining": 3,
  "otp": "654321"
}
```

**Client Action**:
```javascript
if (response.requestsRemaining !== undefined) {
  showInfo(`${response.requestsRemaining} OTP requests left this hour`);
}
```

---

## 🚨 Special Cases & Flows

### **Case 1: Login with Unverified Account** ⭐ MOST IMPORTANT
```
User enters email + password
  ↓
Backend checks password ✓
  ↓
Backend checks isVerified = false
  ↓
Backend sends OTP
  ↓
Response: 403 with needsVerification: true
  ↓
Frontend redirects to OTP page (NOT dashboard)
  ↓
User enters OTP
  ↓
Backend verifies OTP
  ↓
Response: 200 with token + user (auto-login)
  ↓
Frontend redirects to dashboard
```

**Response Flow**:
```javascript
// Login Response (Unverified)
{
  "success": false,         // ← Important: false!
  "needsVerification": true, // ← Check this flag!
  "message": "Account not verified. OTP sent to your email.",
  "userId": "507f...",
  "otp": "123456"
}

// Then Verify OTP Response
{
  "success": true,          // ← Now true!
  "message": "Account verified successfully. You are now logged in.",
  "token": "eyJ...",        // ← Auto-login token
  "user": { ... }
}
```

---

### **Case 2: Register with Existing Unverified Email**
```
User tries to register
  ↓
Backend finds email exists but isVerified = false
  ↓
Backend updates user details (name, phone, password)
  ↓
Backend generates new OTP
  ↓
Response: 200 with needsVerification: true
  ↓
Frontend redirects to OTP page
  ↓
User verifies OTP → Auto-login
```

**Response**:
```json
{
  "success": true,           // ← Success because operation completed
  "needsVerification": true, // ← But still needs verification
  "message": "Account exists but not verified. New OTP sent.",
  "userId": "507f...",
  "otp": "123456"
}
```

---

### **Case 3: Max OTP Verification Attempts**
```
User enters wrong OTP 5 times
  ↓
Response: 429 with max attempts message
  ↓
Frontend disables OTP inputs
  ↓
Frontend shows "Request New OTP" button
  ↓
User clicks Resend OTP
  ↓
New OTP generated, attempts reset to 0
  ↓
User can try again (5 new attempts)
```

---

### **Case 4: OTP Rate Limit Exceeded**
```
User requests OTP 5 times in one hour
  ↓
6th request → 429 Too Many Requests
  ↓
Response includes timeRemaining (minutes)
  ↓
Frontend shows countdown timer
  ↓
After timer expires → Allow new request
```

---

## 🎨 Frontend Conditional Rendering

### **Login Button Logic**
```javascript
// In LoginForm.jsx
const handleLoginResponse = (response) => {
  if (response.success) {
    // Verified user - normal login
    setUser(response.user);
    navigate('/dashboard');
  } 
  else if (response.needsVerification) {
    // Unverified user - go to OTP
    navigate('/verify-otp', { 
      state: { 
        userId: response.userId,
        email: formData.email,
        fromLogin: true  // To show appropriate message
      }
    });
  } 
  else {
    // Error case (wrong password, etc.)
    showError(response.message);
  }
};
```

---

### **OTP Page Context Messages**
```javascript
// In OTPVerification.jsx
const getMessage = (source) => {
  switch(source) {
    case 'register':
      return 'Welcome! Please verify your email to continue.';
    case 'login':
      return 'Your account needs verification. Please enter the OTP sent to your email.';
    case 'forgot-password':
      return 'Enter the OTP sent to your email to reset your password.';
    default:
      return 'Please enter the OTP sent to your email.';
  }
};
```

---

### **Rate Limit Display**
```javascript
// Component for rate limit message
const RateLimitDisplay = ({ timeRemaining, onExpire }) => {
  const [minutes, setMinutes] = useState(timeRemaining);
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      if (seconds > 0) {
        setSeconds(seconds - 1);
      } else if (minutes > 0) {
        setMinutes(minutes - 1);
        setSeconds(59);
      } else {
        onExpire();
        clearInterval(timer);
      }
    }, 1000);
    
    return () => clearInterval(timer);
  }, [minutes, seconds]);
  
  return (
    <div className="bg-yellow-50 p-4 rounded">
      <p>Too many requests. Please wait:</p>
      <p className="text-2xl font-bold">
        {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
      </p>
    </div>
  );
};
```

---

## 🔍 Response Code Details

### **200 OK**
- **Login**: Verified user logged in successfully
- **Verify OTP**: OTP verified, user auto-logged in
- **Resend OTP**: New OTP sent successfully
- **Register**: Existing unverified account, OTP resent
- **Forgot Password**: OTP sent for password reset
- **Reset Password**: Password changed successfully

### **201 Created**
- **Register**: New user created, OTP sent

### **400 Bad Request**
- Missing required fields
- Invalid email/phone format
- Invalid OTP format
- Weak password
- Invalid or expired OTP
- Account already verified

### **401 Unauthorized**
- **Login**: Invalid email or password

### **403 Forbidden**
- **Login**: Account not verified (+ OTP sent)
- **Login**: Account not verified (rate limit exceeded)

### **404 Not Found**
- User not found (in verify OTP, resend OTP, forgot password)

### **409 Conflict**
- **Register**: Email already registered (verified account)

### **429 Too Many Requests**
- **Register**: OTP request limit exceeded (5/hour)
- **Verify OTP**: Max verification attempts (5)
- **Resend OTP**: OTP request limit exceeded (5/hour)
- **Login**: Unverified account + rate limit exceeded

---

## 📋 Frontend Update Checklist

### **LoginForm.jsx** ❌ NEEDS UPDATE
```javascript
// Add after successful login API call
if (response.needsVerification) {
  localStorage.setItem('tempUserId', response.userId);
  navigate('/verify-otp', { 
    state: { 
      userId: response.userId,
      email: formData.email,
      context: 'login'
    }
  });
  return; // Don't proceed to dashboard
}
```

### **RegisterForm.jsx** ⚠️ MINOR UPDATE
```javascript
// Update success handler
if (response.success) {
  setUserId(response.userId);
  
  // Check if existing unverified account
  if (response.needsVerification) {
    toast.info('Account found! Verification OTP sent to your email.');
  } else {
    toast.success('Registration successful! Check your email for OTP.');
  }
  
  setShowOTP(true);
}
```

### **OTPVerification.jsx** ⚠️ ENHANCEMENT
```javascript
// Add attempts tracking
const [attemptsRemaining, setAttemptsRemaining] = useState(5);
const [rateLimitMinutes, setRateLimitMinutes] = useState(0);

// Update error handling
onError: (error) => {
  const data = error?.response?.data;
  
  if (data?.attemptsRemaining !== undefined) {
    setAttemptsRemaining(data.attemptsRemaining);
    
    if (data.attemptsRemaining === 0) {
      toast.error('Maximum attempts exceeded. Please request a new OTP.');
      setOtp(['', '', '', '', '', '']);
    }
  }
  
  if (data?.timeRemaining) {
    setRateLimitMinutes(data.timeRemaining);
  }
}
```

---

## 🎯 Complete Integration Example

```javascript
// AuthContext.jsx - Complete flow
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [pendingVerification, setPendingVerification] = useState(null);
  
  const handleLogin = async (credentials) => {
    try {
      const response = await loginAPI(credentials);
      
      // Check for unverified user
      if (response.needsVerification) {
        setPendingVerification({
          userId: response.userId,
          email: credentials.email,
          context: 'login'
        });
        return { requiresVerification: true };
      }
      
      // Normal login
      if (response.success) {
        setUser(response.user);
        return { success: true };
      }
    } catch (error) {
      return { error: error.message };
    }
  };
  
  const handleVerifyOTP = async (userId, otp) => {
    try {
      const response = await verifyOTPAPI({ userId, otp });
      
      if (response.success) {
        setUser(response.user);
        setPendingVerification(null);
        return { success: true };
      }
    } catch (error) {
      if (error.response?.data?.attemptsRemaining !== undefined) {
        return { 
          error: error.message,
          attemptsRemaining: error.response.data.attemptsRemaining
        };
      }
      return { error: error.message };
    }
  };
  
  return (
    <AuthContext.Provider value={{
      user,
      pendingVerification,
      handleLogin,
      handleVerifyOTP
    }}>
      {children}
    </AuthContext.Provider>
  );
};
```

---

**Quick Reference Version**: 2.0  
**Last Updated**: January 16, 2026  
**Compatible with**: client-integration-guide.md, auth-api-reference.md
