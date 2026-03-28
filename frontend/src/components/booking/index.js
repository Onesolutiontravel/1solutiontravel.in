/**
 * Booking Components Export
 * 
 * BookingConfirmation - Universal booking confirmation dialog that works for all booking types
 * Usage:
 * 
 * import BookingConfirmation from '@/components/booking/BookingConfirmation'
 * 
 * <BookingConfirmation
 *    bookingType="flight"  // Options: 'flight', 'train', 'car', 'bus', 'hotel'
 *    open={showDialog}
 *    onOpenChange={setShowDialog}
 *    bookingData={{
 *       // For flight/bus/train:
 *       from: 'New York',
 *       to: 'Los Angeles',
 *       departureDate: new Date(),
 *       returnDate: new Date(),  // Optional for roundtrip
 *       tripType: 'roundtrip',   // 'oneway', 'roundtrip', 'multicity'
 *       passengers: { adults: 2, children: 1, seniors: 0 },
 *       class: 'economy',        // or travelClass for train
 *       
 *       // For car:
 *       pickupLocation: 'Airport',
 *       dropoffLocation: 'Hotel',
 *       pickupDateTime: new Date(),
 *       returnDateTime: new Date(),
 *       carType: 'sedan',
 *       passengers: 4,
 *       
 *       // For hotel:
 *       destination: 'Paris',
 *       checkInDate: new Date(),
 *       checkOutDate: new Date(),
 *       rooms: 2,
 *       guests: { adults: 2, children: 1 },
 *       hotelCategory: '5-star'
 *    }}
 *    onConfirm={(guestData) => {
 *       // guestData is provided only if user is not authenticated
 *       // Contains: { guestName, guestEmail, guestPhone }
 *       // Handle booking submission here
 *    }}
 *    isAuthenticated={isAuthenticated}
 *    userData={user}  // Current logged-in user data
 *    isPending={isLoading}
 * />
 */

export { default as BookingConfirmation } from './BookingConfirmation'
export { default as BookingConfirmationDialog } from './BookingConfirmationDialog'
export { default as BookingSuccessDialog } from './BookingSuccessDialog'
export { default as FlightBookingForm } from './FlightBookingForm'
export { default as TrainBookingForm } from './TrainBookingForm'
export { default as CarBookingForm } from './CarBookingForm'
export { default as BusBookingForm } from './BusBookingForm'
export { default as HotelBookingForm } from './HotelBookingForm'
export { default as PassengerSelector } from './PassengerSelector'
export { default as DestinationSelector } from './DestinationSelector'
export { default as RoomGuestSelector } from './RoomGuestSelector'
export { default as PackageHotelRequest } from './PackageHotelRequest'
export { default as ContactRequestDialog } from './ContactRequestDialog'
