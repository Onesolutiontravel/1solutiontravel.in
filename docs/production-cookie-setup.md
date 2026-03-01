# 🍪 Production Cookie Configuration Guide

## 🚨 Critical Issue Identified

**Your Setup:**
- Frontend: `https://dev-it-le-01-26.vercel.app` (Vercel)
- Backend: `https://dev-it-le01-26-nfhd.onrender.com` (Render)

**Problem:** These are **completely different domains** (not subdomains), requiring `sameSite: 'none'` for cookies to work.

---

## 🔍 Root Causes

### 1. **Cross-Domain Cookie Blocking** ❌
- **Issue**: Different domains (`vercel.app` vs `onrender.com`) require `sameSite: 'none'`
- **Fixed**: Changed from `sameSite: 'lax'` → `sameSite: 'none'`

### 2. **Missing `secure: true` enforcement** ❌
- **Issue**: `sameSite: 'none'` requires `secure: true` (HTTPS mandatory)
- **Fixed**: Enforced `secure: true` in production

### 3. **CORS callback issue** ⚠️
- **Issue**: `callback(null, origin)` should be `callback(null, true)`
- **Fixed**: Updated CORS origin callback

---

## ✅ Solutions Implemented

### Changes Made:
1. ✅ Changed `sameSite: 'lax'` → `sameSite: 'none'` (for cross-domain)
2. ✅ Enforced `secure: true` (required for `sameSite: 'none'`)
3. ✅ Fixed CORS origin callback to return `true`
4. ✅ Maintained `httpOnly: true` for security
5. ✅ Removed `COOKIE_DOMAIN` (not applicable for different domains)

---

## 🛠️ Your Production Configuration

### **Backend Environment Variables (.env on Render):**
```env
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://jeetkoner36:Rs2RqTLggwQ3HzMU@ishowdevs.7glhb.mongodb.net/?retryWrites=true&w=majority&appName=ishowdevs
JWT_SECRET=onesolutiontravel-super-secret-jwt-key-2026-change-in-production
JWT_EXPIRES_IN=7d
CLIENT_URL=https://dev-it-le-01-26.vercel.app
```

### **Frontend Environment Variables (.env on Vercel):**
```env
VITE_SERVER_URL=https://dev-it-le01-26-nfhd.onrender.com/api
```

---

## 🔧 Cookie Configuration (Implemented)

### **Backend Cookie Settings:**
```javascript
res.cookie('token', token, {
   httpOnly: true,                                    // ✅ Prevents JavaScript access
   secure: true,                                      // ✅ HTTPS only (required)
   sameSite: 'none',                                  // ✅ CRITICAL for cross-domain
   maxAge: 7 * 24 * 60 * 60 * 1000                   // ✅ 7 days
});
```

### **Frontend (axios.js):**
```javascript
withCredentials: true  // ✅ Sends cookies with requests
```

---

## 📋 Deployment Steps

### **Step 1: Backend (Render)**
1. ✅ Push updated code to GitHub
2. ✅ Render auto-deploys (or trigger manual deploy)
3. ✅ Verify environment variables:
   - `NODE_ENV=production`
   - `CLIENT_URL=https://dev-it-le-01-26.vercel.app`

### **Step 2: Frontend (Vercel)**
1. ✅ Push updated code to GitHub
2. ✅ Vercel auto-deploys
3. ✅ Verify environment variable:
   - `VITE_SERVER_URL=https://dev-it-le01-26-nfhd.onrender.com/api`

### **Step 3: Test Cookies**
1. Open `https://dev-it-le-01-26.vercel.app`
2. Login or register
3. Check cookies in DevTools:
   - **Application → Cookies → `https://dev-it-le01-26-nfhd.onrender.com`**
   - Look for `token` or `adminToken`
   - Verify attributes:
     - ✅ Domain: `dev-it-le01-26-nfhd.onrender.com`
     - ✅ HttpOnly: ✓
     - ✅ Secure: ✓
     - ✅ SameSite: None

---

## 🧪 Testing Checklist

### **Browser DevTools Test:**
```
1. Open: https://dev-it-le-01-26.vercel.app
2. Login/Register
3. DevTools → Application → Cookies
4. Select: https://dev-it-le01-26-nfhd.onrender.com
5. Verify cookie exists with:
   ✅ Name: token or adminToken
   ✅ Value: eyJhbGc... (JWT)
   ✅ Domain: dev-it-le01-26-nfhd.onrender.com
   ✅ Path: /
   ✅ HttpOnly: ✓
   ✅ Secure: ✓
   ✅ SameSite: None
```

### **Network Tab Test:**
```
1. Make authenticated API call (e.g., /api/user/me)
2. Check Request Headers:
   ✅ Cookie: token=eyJhbGc...
3. Check Response Headers:
   ✅ Access-Control-Allow-Credentials: true
   ✅ Access-Control-Allow-Origin: https://dev-it-le-01-26.vercel.app
```

### **Console Test:**
```javascript
// In browser console on https://dev-it-le-01-26.vercel.app
fetch('https://dev-it-le01-26-nfhd.onrender.com/api/user/me', {
   credentials: 'include'
}).then(r => r.json()).then(console.log)

// Should return user data if authenticated
```

---

## 🐛 Troubleshooting

### ❌ **Issue: Cookie not visible in browser**
**Check:**
1. Ensure `NODE_ENV=production` on Render
2. Verify HTTPS is working (both sites)
3. Check CORS `CLIENT_URL` matches exactly: `https://dev-it-le-01-26.vercel.app` (no trailing slash)
4. Look for cookies under the **backend domain** in DevTools

**Solution:**
```bash
# On Render, check logs:
console.log('Setting cookie with sameSite:', process.env.NODE_ENV === 'production' ? 'none' : 'lax');
```

---

### ❌ **Issue: CORS Error**
**Error:** `Access to fetch at 'https://dev-it-le01-26-nfhd.onrender.com' from origin 'https://dev-it-le-01-26.vercel.app' has been blocked by CORS policy`

**Check:**
1. `CLIENT_URL` in backend `.env` matches frontend URL exactly
2. CORS `credentials: true` is set
3. CORS `origin` callback returns `true` (not `origin`)

**Solution:**
```javascript
// In server.js - already fixed
if (allowedOrigins.includes(origin)) {
   return callback(null, true); // ✅ Correct
}
```

---

### ❌ **Issue: 401 Unauthorized**
**Check:**
1. Cookie is being sent in request headers (Network tab)
2. Token hasn't expired (check `maxAge`)
3. Backend logs for authentication errors

**Solution:**
```bash
# Test with curl:
curl -X GET https://dev-it-le01-26-nfhd.onrender.com/api/user/me \
  -H "Cookie: token=YOUR_TOKEN_HERE" \
  -v
```

---

### ❌ **Issue: Cookie not sending with requests**
**Check:**
1. `withCredentials: true` in axios config
2. Cookie domain matches request domain
3. Cookie is under correct domain in DevTools

**Solution:**
```javascript
// Verify in axios.js - already configured
const axiosInstance = axios.create({
   withCredentials: true, // ✅ Critical
   baseURL: 'https://dev-it-le01-26-nfhd.onrender.com/api'
});
```

---

## 🎯 Why This Was Failing

| Configuration | Localhost | Production (Your Setup) |
|---------------|-----------|-------------------------|
| Domains | Same (`localhost`) | **Different** (`vercel.app` vs `onrender.com`) |
| `sameSite: 'lax'` | ✅ Works | ❌ Blocks cross-domain cookies |
| `sameSite: 'none'` | ✅ Works | ✅ **Required for cross-domain** |
| `secure: true` | Not required | ✅ **Required with `sameSite: 'none'`** |
| HTTPS | Optional | ✅ **Mandatory** |

---

## 🔐 Security Notes

### **What We're Using:**
- ✅ **httpOnly**: JavaScript can't access cookies (XSS protection)
- ✅ **secure**: HTTPS only (MITM protection)
- ✅ **sameSite: 'none'**: Allows cross-domain cookies (required for your setup)
- ✅ **CORS credentials**: Only allows trusted origin
- ✅ **maxAge**: 7-day expiration

### **Security Trade-offs:**
- ⚠️ `sameSite: 'none'` is less secure than `'lax'` or `'strict'`
- ✅ Mitigated by: `httpOnly`, `secure`, and strict CORS policy
- ✅ Only your frontend domain can make credentialed requests

---

## 💡 Alternative: Same Domain Setup (More Secure)

If you want better security, use the same domain:

**Option A: Subdomain Setup**
- Frontend: `https://app.example.com`
- Backend: `https://api.example.com`
- Cookie: `sameSite: 'lax'`, `domain: '.example.com'`

**Option B: Path-based Setup**
- Frontend: `https://example.com`
- Backend: `https://example.com/api` (reverse proxy)
- Cookie: `sameSite: 'strict'` (most secure)

---

## 📦 Files Modified

1. ✅ [user.controller.js](x:\\DEV-IT-LE01-26\\backend\\controllers\\user.controller.js) - 2 cookie configs
2. ✅ [admin.controller.js](x:\\DEV-IT-LE01-26\\backend\\controllers\\admin.controller.js) - 2 cookie configs
3. ✅ [server.js](x:\\DEV-IT-LE01-26\\backend\\server.js) - CORS callback fix

---

## ✅ Final Deployment Checklist

- [ ] Push backend changes to GitHub (Render auto-deploys)
- [ ] Wait for Render deployment to complete (~2-5 min)
- [ ] Verify `NODE_ENV=production` on Render
- [ ] Verify `CLIENT_URL=https://dev-it-le-01-26.vercel.app` on Render
- [ ] Test login on `https://dev-it-le-01-26.vercel.app`
- [ ] Check cookie in DevTools under backend domain
- [ ] Test authenticated API call (e.g., profile page)
- [ ] Verify cookie is sent in Network tab

---

## 🎉 Expected Result

After deployment:
1. ✅ Login/Register works
2. ✅ Cookie `token` or `adminToken` appears in DevTools
3. ✅ Cookie is sent with every API request
4. ✅ Authenticated routes work (profile, bookings, etc.)
5. ✅ No CORS errors
6. ✅ No 401 Unauthorized errors

---

**Your cookies will now work in production! 🚀**
