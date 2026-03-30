export { default as useNetworkStatus } from './useNetworkStatus';
export { usePackageSearch } from './use-travel';
export { default as useBookingFormStorage } from './useBookingFormStorage';

// Package query hooks
export { usePackages, usePackage, useInfinitePackages } from './queries/usePackages';

// Gallery query hooks (Public)
export {
   useGetAllGalleryItems,
   useGetGalleryItemById,
   useGetGalleryCategories,
   useGetGalleryBatches,
} from './queries/galleryQuery';

// Auth mutation hooks
export {
   useRegisterUser,
   useVerifyOTP,
   useLoginUser,
   useLogoutUser,
   useForgotPassword,
   useResetPassword,
   useResendOTP,
   useChangePassword,
} from './mutations/authMutation';

// Auth query hooks
export { useGetCurrentUser } from './queries/authQuery';

// User bookings query hooks
export { useUserBookings } from './useUserBookings';

// Admin Auth mutation hooks
export {
   useAdminLogin,
   useAdminVerifyOTP,
   useAdminResendOTP,
   useAdminLogout,
   useChangeAdminPassword,
   useAdminForgotPassword,
   useAdminResetPassword,
   useAdminDeletePackage,
   useAdminBulkDeletePackages,
   useAdminBulkDeleteFlightBookings,
   useAdminBulkDeleteCarBookings,
   useAdminBulkDeleteBusBookings,
   useAdminBulkDeleteTrainBookings,
   useAdminBulkDeleteHotelBookings,
   useAdminBulkDeleteEnquiries,
   useAdminUpdateEnquiryStatus,
   useAdminBulkDeleteTripRequests,
   useAdminUpdateTripRequestStatus,
   useAdminBulkDeletePhoneSubmissions,
   useAdminUpdatePhoneSubmissionStatus,
   useAdminBulkDeleteAffiliationRequests,
   useAdminDeleteAffiliationRequest,
   useAdminUpdateAffiliationStatus,
   useAdminUpdateAffiliationRequest,
} from './mutations/adminMutation';

// Admin Auth query hooks
export { useGetAdminProfile, useAdminGetDashboardStats, useAdminGetAllUsers } from './queries/adminQuery';

// Admin Package query hooks
export { useAdminGetAllPackages, useAdminGetPackageById } from './queries/adminPackageQuery';

// Admin Gallery query hooks
export {
   useAdminGetAllGalleryItems,
   useAdminGetGalleryItemById,
   useAdminGetGalleryStats,
} from './queries/adminGalleryQuery';

// Admin Gallery mutation hooks
export {
   useAdminCreateGalleryItem,
   useAdminUpdateGalleryItem,
   useAdminDeleteGalleryItem,
   useAdminBulkDeleteGalleryItems,
   useAdminToggleGalleryItemActive,
} from './mutations/adminGalleryMutation';

// User mutation hooks
export { useUpdateUserProfile } from './mutations/userMutation';

// User query hooks
export { useGetUserProfile, useGetAvailableStudents } from './queries/userQuery';

// Package mutation hooks
export {
   useCreatePackage,
   useUpdatePackage,
   useDeletePackage,
   useBulkDeletePackages,
} from './mutations/packageMutation';

// Package query hooks
export { useGetAllPackages, useGetPackageById } from './queries/packageQuery';

// Enquiry mutation hooks
export { useSubmitEnquiry } from './mutations/enquiryMutation';

// Affiliation mutation hooks
export { useSubmitAffiliationRequest } from './mutations/affiliationMutation';

// Booking mutation hooks
export {
   useCreateFlightBooking,
   useCreateCarBooking,
   useCreateBusBooking,
   useCreateTrainBooking,
   useCreateHotelBooking,
} from './mutations/bookingMutation';

// Admin Booking query hooks
export {
   useAdminGetAllFlightBookings,
   useAdminGetFlightBookingById,
   useAdminGetAllCarBookings,
   useAdminGetCarBookingById,
   useAdminGetAllBusBookings,
   useAdminGetBusBookingById,
   useAdminGetAllTrainBookings,
   useAdminGetTrainBookingById,
   useAdminGetAllHotelBookings,
   useAdminGetHotelBookingById,
} from './queries/adminBookingQuery';

// Admin Enquiry query hooks
export {
   useAdminGetAllEnquiries,
   useAdminGetAllTripRequests,
   useAdminGetAllPhoneSubmissions,
   useAdminGetAllAffiliationRequests,
} from './queries/adminQuery';

// Admin Package Request query hooks
export {
   useAdminGetAllPackageRequests,
   useAdminGetPackageRequestById,
   useAdminGetPackageRequestStats,
} from './adminPackageRequestQuery';

// Admin Package Request mutation hooks
export {
   useAdminUpdatePackageRequest,
   useAdminUpdatePackageRequestStatus,
   useAdminDeletePackageRequest,
   useAdminBulkDeletePackageRequests,
} from './adminPackageRequestQuery';

// Payment query hooks
export {
   useAdminGetPaymentSettings,
   useGetActiveQRCode,
} from './queries/paymentQuery';

// Payment mutation hooks
export {
   useAdminUpdatePaymentSettings,
} from './mutations/paymentMutation';
