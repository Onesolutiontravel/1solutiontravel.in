import axios from 'axios';

// ============================================
// AXIOS INSTANCE CONFIGURATION
// ============================================
// Backend handles authentication via httpOnly cookies automatically
// No manual cookie manipulation needed on frontend

const axiosInstance = axios.create({
   baseURL: import.meta.env.VITE_SERVER_URL || 'http://localhost:3000/api',
   timeout: 15000,
   headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
   },
   withCredentials: true, // Essential: Allows browser to send httpOnly cookies automatically
});

// ============================================
// REQUEST INTERCEPTOR
// ============================================

axiosInstance.interceptors.request.use(
   config => {
      // Browser automatically includes httpOnly cookies with each request
      // No manual token handling needed - cookies are sent automatically
      // due to withCredentials: true
      return config;
   },
   error => {
      console.error('❌ Request interceptor error:', error);
      return Promise.reject(error);
   }
);

// ============================================
// RESPONSE INTERCEPTOR
// ============================================

axiosInstance.interceptors.response.use(
   response => {
      // Backend automatically sets httpOnly cookies in the response
      // Browser handles cookie storage automatically
      // No manual cookie manipulation needed
      return response;
   },
   async error => {
      // Handle 401 Unauthorized - Session expired or invalid
      if (error.response?.status === 401) {
         // Cookies are automatically cleared by backend on logout
         // Or expired by browser when invalid

         // Optionally redirect to login page
         const isAdminRoute = window.location.pathname.includes('/admin');
         const loginPath = isAdminRoute ? '/admin/login' : '/login';

         if (window.location.pathname !== loginPath) {
            console.warn('⚠️ Session expired. Please login again.');
            // Uncomment to auto-redirect:
            // window.location.href = loginPath;
         }
      }

      // Handle other errors
      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      console.error('❌ API Error:', errorMessage);

      return Promise.reject(error);
   }
);

export default axiosInstance;