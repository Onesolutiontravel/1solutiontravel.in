export const QUERY_KEYS = {
   // Auth Keys
   REGISTER_USER: 'registerUser',
   VERIFY_OTP: 'verifyOTP',
   LOGIN_USER: 'loginUser',
   LOGOUT_USER: 'logoutUser',
   FORGOT_PASSWORD: 'forgotPassword',
   RESET_PASSWORD: 'resetPassword',
   RESEND_OTP: 'resendOTP',
   GET_CURRENT_USER: 'getCurrentUser',
   CHANGE_PASSWORD: 'changePassword',

   // Admin Dashboard Keys
   ADMIN_DASHBOARD_STATS: 'adminDashboardStats',

   // Admin Auth Keys
   ADMIN_LOGIN: 'adminLogin',
   ADMIN_VERIFY_OTP: 'adminVerifyOTP',
   ADMIN_RESEND_OTP: 'adminResendOTP',
   ADMIN_LOGOUT: 'adminLogout',
   GET_ADMIN_PROFILE: 'getAdminProfile',
   CHANGE_ADMIN_PASSWORD: 'changeAdminPassword',
   ADMIN_FORGOT_PASSWORD: 'adminForgotPassword',
   ADMIN_RESET_PASSWORD: 'adminResetPassword',

   // User Keys
   GET_USER_PROFILE: 'getUserProfile',
   UPDATE_USER_PROFILE: 'updateUserProfile',
   GET_AVAILABLE_STUDENTS: 'getAvailableStudents',

   // Package Keys
   GET_ALL_PACKAGES: 'getAllPackages',
   GET_PACKAGE_BY_ID: 'getPackageById',
   CREATE_PACKAGE: 'createPackage',
   UPDATE_PACKAGE: 'updatePackage',
   DELETE_PACKAGE: 'deletePackage',
   BULK_DELETE_PACKAGES: 'bulkDeletePackages',

   // Enquiry Keys
   SUBMIT_ENQUIRY: 'submitEnquiry',
   GET_ALL_ENQUIRIES: 'getAllEnquiries',
   GET_ENQUIRY_BY_ID: 'getEnquiryById',
   UPDATE_ENQUIRY_STATUS: 'updateEnquiryStatus',
   DELETE_ENQUIRY: 'deleteEnquiry',

   // Affiliation Keys
   SUBMIT_AFFILIATION_REQUEST: 'submitAffiliationRequest',

   // Admin Package Management Keys
   ADMIN_GET_ALL_PACKAGES: 'adminGetAllPackages',
   ADMIN_GET_PACKAGE_BY_ID: 'adminGetPackageById',
   ADMIN_CREATE_PACKAGE: 'adminCreatePackage',
   ADMIN_UPDATE_PACKAGE: 'adminUpdatePackage',
   ADMIN_DELETE_PACKAGE: 'adminDeletePackage',
   ADMIN_BULK_DELETE_PACKAGES: 'adminBulkDeletePackages',

   // Booking Keys
   CREATE_FLIGHT_BOOKING: 'createFlightBooking',
   CREATE_CAR_BOOKING: 'createCarBooking',
   CREATE_BUS_BOOKING: 'createBusBooking',
   CREATE_TRAIN_BOOKING: 'createTrainBooking',
   CREATE_HOTEL_BOOKING: 'createHotelBooking',
   UPDATE_BOOKING_STATUS: 'updateBookingStatus',

   // Admin Booking Management Keys
   ADMIN_GET_ALL_FLIGHT_BOOKINGS: 'adminGetAllFlightBookings',
   ADMIN_GET_FLIGHT_BOOKING_BY_ID: 'adminGetFlightBookingById',
   ADMIN_BULK_DELETE_FLIGHT_BOOKINGS: 'adminBulkDeleteFlightBookings',
   ADMIN_GET_ALL_CAR_BOOKINGS: 'adminGetAllCarBookings',
   ADMIN_GET_CAR_BOOKING_BY_ID: 'adminGetCarBookingById',
   ADMIN_BULK_DELETE_CAR_BOOKINGS: 'adminBulkDeleteCarBookings',
   ADMIN_GET_ALL_BUS_BOOKINGS: 'adminGetAllBusBookings',
   ADMIN_GET_BUS_BOOKING_BY_ID: 'adminGetBusBookingById',
   ADMIN_BULK_DELETE_BUS_BOOKINGS: 'adminBulkDeleteBusBookings',
   ADMIN_GET_ALL_TRAIN_BOOKINGS: 'adminGetAllTrainBookings',
   ADMIN_GET_TRAIN_BOOKING_BY_ID: 'adminGetTrainBookingById',
   ADMIN_BULK_DELETE_TRAIN_BOOKINGS: 'adminBulkDeleteTrainBookings',
   ADMIN_GET_ALL_HOTEL_BOOKINGS: 'adminGetAllHotelBookings',
   ADMIN_GET_HOTEL_BOOKING_BY_ID: 'adminGetHotelBookingById',
   ADMIN_BULK_DELETE_HOTEL_BOOKINGS: 'adminBulkDeleteHotelBookings',

   // Admin Gallery Management Keys
   ADMIN_GET_ALL_GALLERY_ITEMS: 'adminGetAllGalleryItems',
   ADMIN_GET_GALLERY_ITEM_BY_ID: 'adminGetGalleryItemById',
   ADMIN_CREATE_GALLERY_ITEM: 'adminCreateGalleryItem',
   ADMIN_UPDATE_GALLERY_ITEM: 'adminUpdateGalleryItem',
   ADMIN_DELETE_GALLERY_ITEM: 'adminDeleteGalleryItem',
   ADMIN_BULK_DELETE_GALLERY_ITEMS: 'adminBulkDeleteGalleryItems',
   ADMIN_TOGGLE_GALLERY_ITEM_ACTIVE: 'adminToggleGalleryItemActive',
   ADMIN_GET_GALLERY_STATS: 'adminGetGalleryStats',

   // Admin User Management Keys
   ADMIN_GET_ALL_USERS: 'adminGetAllUsers',

   // Admin Enquiry Management Keys
   ADMIN_GET_ALL_ENQUIRIES: 'adminGetAllEnquiries',
   ADMIN_UPDATE_ENQUIRY_STATUS: 'adminUpdateEnquiryStatus',
   ADMIN_BULK_DELETE_ENQUIRIES: 'adminBulkDeleteEnquiries',

   // Admin Trip Request Management Keys
   ADMIN_GET_ALL_TRIP_REQUESTS: 'adminGetAllTripRequests',
   ADMIN_UPDATE_TRIP_REQUEST_STATUS: 'adminUpdateTripRequestStatus',
   ADMIN_BULK_DELETE_TRIP_REQUESTS: 'adminBulkDeleteTripRequests',

   // Admin Phone Submission Management Keys
   ADMIN_GET_ALL_PHONE_SUBMISSIONS: 'adminGetAllPhoneSubmissions',
   ADMIN_UPDATE_PHONE_SUBMISSION_STATUS: 'adminUpdatePhoneSubmissionStatus',
   ADMIN_BULK_DELETE_PHONE_SUBMISSIONS: 'adminBulkDeletePhoneSubmissions',

   // Admin Affiliation Request Management Keys
   ADMIN_GET_ALL_AFFILIATION_REQUESTS: 'adminGetAllAffiliationRequests',
   ADMIN_GET_AFFILIATION_REQUEST_BY_ID: 'adminGetAffiliationRequestById',
   ADMIN_UPDATE_AFFILIATION_STATUS: 'adminUpdateAffiliationStatus',
   ADMIN_UPDATE_AFFILIATION_REQUEST: 'adminUpdateAffiliationRequest',
   ADMIN_DELETE_AFFILIATION_REQUEST: 'adminDeleteAffiliationRequest',
   ADMIN_BULK_DELETE_AFFILIATION_REQUESTS: 'adminBulkDeleteAffiliationRequests',
   ADMIN_GET_AFFILIATION_STATS: 'adminGetAffiliationStats',

   // Package Request Keys (Client Side)
   SUBMIT_PACKAGE_REQUEST: 'submitPackageRequest',

   // Admin Package Request Management Keys
   ADMIN_PACKAGE_REQUESTS: 'adminPackageRequests',
   ADMIN_PACKAGE_REQUEST: 'adminPackageRequest',
   ADMIN_PACKAGE_REQUEST_STATS: 'adminPackageRequestStats',

   // Payment Keys
   GET_ACTIVE_QR_CODE: 'getActiveQRCode',

   // Admin Payment Management Keys
   ADMIN_GET_PAYMENT_SETTINGS: 'adminGetPaymentSettings',
   ADMIN_UPDATE_PAYMENT_SETTINGS: 'adminUpdatePaymentSettings',
}