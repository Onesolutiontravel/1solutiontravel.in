import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import RootLayout from './_root/RootLayout';
import { Home, AboutUs, ContactUs, Packagedetails, Packages, Services, FlightBooking, CarBooking, BusBooking, TrainBooking, HotelBooking, Gallery, PrivacyPolicy, TermsConditions, NoRefundPolicy, PaymentPage, Sitemap } from './_root/pages';

import AuthLayout from './_auth/AuthLayout';
import { LoginRoute, RegisterRoute } from './_auth/pages';
import ForgotPasswordPage from './_auth/pages/ForgotPasswordPage';
import ResetPasswordPage from './_auth/pages/ResetPasswordPage';
import OTPVerificationPage from './_auth/pages/OTPVerificationPage';

import AdminLayout from './_admin/AdminLayout';
import AdminAuthLayout from './_admin/AdminAuthLayout';
import AdminProtectedRoute from './_admin/AdminProtectedRoute';
import { Dashbord, AdminLogin, AdminPackages, AdminFlightBookings, AdminCarBookings, AdminBusBookings, AdminTrainBookings, AdminHotelBookings, AdminGallery, AdminAffiliationReq, AdminPhonesRequest, AdminEnquiries, AdminTripRequests, AdminPackageRequests, AdminPaymentManagement, AdminChangePassword, AdminUsers, AdminSitemap } from './_admin/page';
import AdminOTPVerification from './_admin/page/AdminOTPVerification';
import AdminForgotPassword from './_admin/page/AdminForgotPassword';
import AdminResetPassword from './_admin/page/AdminResetPassword';

import ProfileLayout from './_profile/ProfileLayout';
import ProfileProtectedRoute from './_profile/ProfileProtectedRoute';
import { Profile } from './_profile/pages';

import { ThemeProvider, NoInternet, ScrollToTop, MarketingDialog, getActiveCampaign, SplashScreen } from '@/components';
import { useNetworkStatus } from '@/hooks';
import { AuthProvider, AdminAuthProvider } from '@/context';

// AppContent component - has access to AuthContext
const AppContent = () => {
  const location = useLocation();
  const activeCampaign = getActiveCampaign();
  const [showSplash, setShowSplash] = React.useState(true);

  // Check if this is the first visit
  React.useEffect(() => {
    const hasVisited = sessionStorage.getItem('hasVisited');
    if (hasVisited) {
      setShowSplash(false);
    } else {
      // Mark as visited for this session
      sessionStorage.setItem('hasVisited', 'true');
    }
  }, []);

  // Callback when splash screen completes
  const handleSplashComplete = () => {
    // Just a placeholder - SplashScreen handles all cleanup
    console.log('Splash screen complete');
  };

  // Check if current route is an admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Show splash screen only on first visit - 1.2s duration */}
      {showSplash && <SplashScreen minDuration={1200} onComplete={handleSplashComplete} />}

      {/* Scroll to top on route change */}
      <ScrollToTop />

      {/* Marketing Dialog - Shows based on campaign configuration (NOT in admin panel) */}
      {!isAdminRoute && activeCampaign && <MarketingDialog campaign={activeCampaign} />}

      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/packages/:id" element={<Packagedetails />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/flight-booking" element={<FlightBooking />} />
          <Route path="/car-booking" element={<CarBooking />} />
          <Route path="/bus-booking" element={<BusBooking />} />
          <Route path="/trains" element={<TrainBooking />} />
          <Route path="/hotels" element={<HotelBooking />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/refund-policy" element={<NoRefundPolicy />} />
          <Route path="/payment" element={<PaymentPage />} />
          <Route path="/sitemap" element={<Sitemap />} />
        </Route>

        {/* Auth Routes - Login & Register with AuthLayout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/register" element={<RegisterRoute />} />
          <Route path="/verify-otp" element={<OTPVerificationPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>

        {/* Profile Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProfileProtectedRoute>
              <ProfileLayout />
            </ProfileProtectedRoute>
          }
        >
          <Route index element={<Profile />} />
        </Route>

        {/* Admin Login Route - Public */}
        <Route element={<AdminAuthLayout />}>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/verify-otp" element={<AdminOTPVerification />} />
          <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
          <Route path="/admin/reset-password" element={<AdminResetPassword />} />
        </Route>

        {/* Admin Protected Routes */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<Dashbord />} />
          <Route path="packages" element={<AdminPackages />} />
          <Route path="gallery" element={<AdminGallery />} />
          <Route path="bookings/flight" element={<AdminFlightBookings />} />
          <Route path="bookings/car" element={<AdminCarBookings />} />
          <Route path="bookings/bus" element={<AdminBusBookings />} />
          <Route path="bookings/train" element={<AdminTrainBookings />} />
          <Route path="bookings/hotel" element={<AdminHotelBookings />} />
          <Route path="package-requests" element={<AdminPackageRequests />} />
          <Route path="affiliation-requests" element={<AdminAffiliationReq />} />
          <Route path="phones-requests" element={<AdminPhonesRequest />} />
          <Route path="enquiries" element={<AdminEnquiries />} />
          <Route path="trip-requests" element={<AdminTripRequests />} />
          <Route path="payment" element={<AdminPaymentManagement />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="change-password" element={<AdminChangePassword />} />
          <Route path="sitemap" element={<AdminSitemap />} />
        </Route>
      </Routes>
    </>
  );
};

// Main App component with providers
const App = () => {
  const isOnline = useNetworkStatus();

  // Show NoInternet layout when offline
  if (!isOnline) {
    return (
      <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
        <NoInternet />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <AuthProvider>
        <AdminAuthProvider>
          <AppContent />
        </AdminAuthProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;