import React, { useState } from 'react'
import { format } from 'date-fns'
import { Plane, Train, Car, Bus, Hotel, Users, Calendar, MapPin, User, Mail, Phone, AlertCircle } from 'lucide-react'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

// Icon mapping for different booking types
const BOOKING_ICONS = {
   flight: Plane,
   train: Train,
   car: Car,
   bus: Bus,
   hotel: Hotel,
}

// Title mapping for different booking types
const BOOKING_TITLES = {
   flight: 'Flight Booking',
   train: 'Train Booking',
   car: 'Car Booking',
   bus: 'Bus Booking',
   hotel: 'Hotel Booking',
}

// Color theme mapping for different booking types
const BOOKING_COLORS = {
   flight: 'blue',
   train: 'purple',
   car: 'green',
   bus: 'orange',
   hotel: 'indigo',
}

// Button color mapping for different booking types (with proper light/dark support)
const BUTTON_COLORS = {
   flight: 'bg-blue-600 hover:bg-blue-700',
   train: 'bg-purple-600 hover:bg-purple-700',
   car: 'bg-green-600 hover:bg-green-700',
   bus: 'bg-orange-600 hover:bg-orange-700',
   hotel: 'bg-indigo-600 hover:bg-indigo-700',
}

/**
 * Universal Booking Confirmation Dialog
 * @param {string} bookingType - Type of booking (flight, train, car, bus, hotel)
 * @param {boolean} open - Dialog open state
 * @param {function} onOpenChange - Dialog state change handler
 * @param {object} bookingData - Booking details to display
 * @param {function} onConfirm - Confirmation callback (receives guestData if not authenticated)
 * @param {boolean} isAuthenticated - User authentication status
 * @param {object} userData - Authenticated user data
 * @param {boolean} isPending - Loading state
 */
const BookingConfirmation = ({
   bookingType = 'flight',
   open,
   onOpenChange,
   bookingData,
   onConfirm,
   isAuthenticated,
   userData,
   isPending
}) => {
   const [guestData, setGuestData] = useState({
      guestName: '',
      guestEmail: '',
      guestPhone: ''
   })
   const [errors, setErrors] = useState({})

   const validateGuestData = () => {
      const newErrors = {}

      if (!guestData.guestName.trim()) {
         newErrors.guestName = 'Name is required'
      }

      if (!guestData.guestEmail.trim()) {
         newErrors.guestEmail = 'Email is required'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestData.guestEmail)) {
         newErrors.guestEmail = 'Please enter a valid email'
      }

      if (!guestData.guestPhone.trim()) {
         newErrors.guestPhone = 'Phone number is required'
      } else if (!/^[0-9+\-\s()]+$/.test(guestData.guestPhone)) {
         newErrors.guestPhone = 'Please enter a valid phone number'
      }

      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
   }

   const handleConfirm = () => {
      if (!isAuthenticated) {
         if (!validateGuestData()) {
            return
         }
         onConfirm(guestData)
      } else {
         onConfirm()
      }
   }

   // Get the appropriate icon and color for the booking type
   const IconComponent = BOOKING_ICONS[bookingType] || Plane
   const title = BOOKING_TITLES[bookingType] || 'Booking'
   const colorTheme = BOOKING_COLORS[bookingType] || 'blue'

   // Calculate total passengers if applicable
   const totalPassengers = bookingData.passengers
      ? (bookingData.passengers.adults || 0) + (bookingData.passengers.children || 0) + (bookingData.passengers.seniors || 0)
      : bookingData.roomDetails
         ? bookingData.roomDetails.reduce((sum, r) => sum + (r.adults || 0) + (r.children || 0), 0)
         : bookingData.guests
            ? (bookingData.guests.adults || 0) + (bookingData.guests.children || 0)
            : null

   return (
      <Dialog open={open} onOpenChange={onOpenChange}>
         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
               <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                  <IconComponent className={`w-6 h-6 text-${colorTheme}-600`} />
                  Confirm {title}
               </DialogTitle>
               <DialogDescription>
                  Please review your booking details before confirming
               </DialogDescription>
            </DialogHeader>

            <div className="space-y-6 py-4">
               {/* Booking Details */}
               <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Booking Details</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {/* Flight, Bus, Train specific fields */}
                     {(bookingType === 'flight' || bookingType === 'bus' || bookingType === 'train') && (
                        <>
                           <div className="flex items-start gap-3">
                              <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">
                                    {bookingType === 'train' ? 'From Station' : 'From'}
                                 </p>
                                 <p className="font-medium">{bookingData.from || bookingData.fromStation}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">
                                    {bookingType === 'train' ? 'To Station' : 'To'}
                                 </p>
                                 <p className="font-medium">{bookingData.to || bookingData.toStation}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Departure</p>
                                 <p className="font-medium">
                                    {bookingData.departureDate ? format(new Date(bookingData.departureDate), 'PPP') : 'N/A'}
                                 </p>
                              </div>
                           </div>

                           {bookingData.tripType === 'roundtrip' && bookingData.returnDate && (
                              <div className="flex items-start gap-3">
                                 <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                                 <div>
                                    <p className="text-sm text-muted-foreground">Return</p>
                                    <p className="font-medium">
                                       {format(new Date(bookingData.returnDate), 'PPP')}
                                    </p>
                                 </div>
                              </div>
                           )}
                        </>
                     )}

                     {/* Car specific fields */}
                     {bookingType === 'car' && (
                        <>
                           <div className="flex items-start gap-3">
                              <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Pickup Location</p>
                                 <p className="font-medium">{bookingData.pickupLocation}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Dropoff Location</p>
                                 <p className="font-medium">{bookingData.dropoffLocation}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Pickup Date & Time</p>
                                 <p className="font-medium">
                                    {bookingData.pickupDateTime ? format(new Date(bookingData.pickupDateTime), 'PPP p') : 'N/A'}
                                 </p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Return Date & Time</p>
                                 <p className="font-medium">
                                    {bookingData.returnDateTime ? format(new Date(bookingData.returnDateTime), 'PPP p') : 'N/A'}
                                 </p>
                              </div>
                           </div>
                        </>
                     )}

                     {/* Hotel specific fields */}
                     {bookingType === 'hotel' && (
                        <>
                           {bookingData.fromCity && (
                              <div className="flex items-start gap-3">
                                 <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                                 <div>
                                    <p className="text-sm text-muted-foreground">From City</p>
                                    <p className="font-medium">{bookingData.fromCity}</p>
                                 </div>
                              </div>
                           )}

                           <div className="flex items-start gap-3">
                              <MapPin className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Destination</p>
                                 <p className="font-medium">{bookingData.destination}</p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Check-In</p>
                                 <p className="font-medium">
                                    {bookingData.checkInDate ? format(new Date(bookingData.checkInDate), 'PPP') : 'N/A'}
                                 </p>
                              </div>
                           </div>

                           <div className="flex items-start gap-3">
                              <Calendar className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                              <div>
                                 <p className="text-sm text-muted-foreground">Check-Out</p>
                                 <p className="font-medium">
                                    {bookingData.checkOutDate ? format(new Date(bookingData.checkOutDate), 'PPP') : 'N/A'}
                                 </p>
                              </div>
                           </div>

                           {bookingData.roomDetails && bookingData.roomDetails.length > 0 && (
                              <div className="flex items-start gap-3 md:col-span-2">
                                 <Hotel className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                                 <div>
                                    <p className="text-sm text-muted-foreground">Rooms & Guests</p>
                                    <p className="font-medium">{bookingData.roomDetails.length} Room(s)</p>
                                    <div className="text-xs text-muted-foreground mt-1 space-y-0.5">
                                       {bookingData.roomDetails.map((room, idx) => (
                                          <p key={idx}>Room {idx + 1}: {room.adults} Adult(s){room.children > 0 && `, ${room.children} Child(ren)`}</p>
                                       ))}
                                    </div>
                                 </div>
                              </div>
                           )}

                           {!bookingData.roomDetails && bookingData.rooms && (
                              <div className="flex items-start gap-3">
                                 <Hotel className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                                 <div>
                                    <p className="text-sm text-muted-foreground">Rooms</p>
                                    <p className="font-medium">{bookingData.rooms}</p>
                                 </div>
                              </div>
                           )}
                        </>
                     )}

                     {/* Passengers/Guests (non-hotel or legacy hotel) */}
                     {totalPassengers && bookingType !== 'hotel' && (
                        <div className="flex items-start gap-3">
                           <Users className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Passengers</p>
                              <p className="font-medium">{totalPassengers} Passenger(s)</p>
                              {bookingData.passengers && (
                                 <p className="text-xs text-muted-foreground">
                                    {bookingData.passengers.adults} Adult(s), {bookingData.passengers.children} Child(ren)
                                    {bookingData.passengers.seniors > 0 && `, ${bookingData.passengers.seniors} Senior(s)`}
                                 </p>
                              )}
                           </div>
                        </div>
                     )}

                     {/* Legacy hotel guests (no roomDetails) */}
                     {totalPassengers && bookingType === 'hotel' && !bookingData.roomDetails && bookingData.guests && (
                        <div className="flex items-start gap-3">
                           <Users className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Guests</p>
                              <p className="font-medium">{totalPassengers} Guest(s)</p>
                              <p className="text-xs text-muted-foreground">
                                 {bookingData.guests.adults} Adult(s), {bookingData.guests.children} Child(ren)
                              </p>
                           </div>
                        </div>
                     )}

                     {/* Class/Type specific info */}
                     {bookingData.class && (
                        <div className="flex items-start gap-3">
                           <IconComponent className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Class</p>
                              <p className="font-medium capitalize">{bookingData.class}</p>
                           </div>
                        </div>
                     )}

                     {bookingData.travelClass && (
                        <div className="flex items-start gap-3">
                           <IconComponent className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Travel Class</p>
                              <p className="font-medium capitalize">{bookingData.travelClass}</p>
                           </div>
                        </div>
                     )}

                     {bookingData.carType && (
                        <div className="flex items-start gap-3">
                           <Car className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Car Type</p>
                              <p className="font-medium capitalize">{bookingData.carType}</p>
                           </div>
                        </div>
                     )}

                     {bookingData.busType && (
                        <div className="flex items-start gap-3">
                           <Bus className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Bus Type</p>
                              <p className="font-medium capitalize">{bookingData.busType}</p>
                           </div>
                        </div>
                     )}

                     {bookingData.hotelCategory && (
                        <div className="flex items-start gap-3">
                           <Hotel className={`w-5 h-5 text-${colorTheme}-600 mt-0.5`} />
                           <div>
                              <p className="text-sm text-muted-foreground">Hotel Category</p>
                              <p className="font-medium capitalize">
                                 {typeof bookingData.hotelCategory === 'object'
                                    ? Object.keys(bookingData.hotelCategory)
                                       .filter(key => bookingData.hotelCategory[key])
                                       .map(key => key.replace(/([A-Z])/g, ' $1').trim())
                                       .join(', ') || 'Any'
                                    : bookingData.hotelCategory}
                              </p>
                           </div>
                        </div>
                     )}
                  </div>

                  {bookingData.tripType && (
                     <div className={`bg-${colorTheme}-50 dark:bg-${colorTheme}-950/30 p-4 rounded-lg`}>
                        <p className="text-sm font-medium">Trip Type: <span className="capitalize">{bookingData.tripType}</span></p>
                     </div>
                  )}
               </div>

               {/* User Details Section */}
               <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">Contact Information</h3>

                  {isAuthenticated ? (
                     <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg space-y-2">
                        <div className="flex items-center gap-2">
                           <User className="w-4 h-4 text-green-600" />
                           <span className="font-medium">{userData?.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <Mail className="w-4 h-4 text-green-600" />
                           <span className="text-sm">{userData?.email}</span>
                        </div>
                        {userData?.phone && (
                           <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-green-600" />
                              <span className="text-sm">{userData?.phone}</span>
                           </div>
                        )}
                     </div>
                  ) : (
                     <div className="space-y-4">
                        <div className="bg-amber-50 dark:bg-amber-950/30 p-3 rounded-lg flex items-start gap-2">
                           <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                           <p className="text-sm text-amber-800 dark:text-amber-200">
                              You're not logged in. Please provide your contact information to proceed with the booking.
                           </p>
                        </div>

                        <div className="space-y-3">
                           <div>
                              <Label htmlFor="guestName" className="flex items-center gap-2">
                                 <User className="w-4 h-4" />
                                 Full Name *
                              </Label>
                              <input
                                 id="guestName"
                                 type="text"
                                 placeholder="Enter your full name"
                                 value={guestData.guestName}
                                 onChange={(e) => {
                                    setGuestData({ ...guestData, guestName: e.target.value })
                                    setErrors({ ...errors, guestName: '' })
                                 }}
                                 className={cn(
                                    "w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800",
                                    errors.guestName ? "border-red-500" : "border-neutral-300 dark:border-neutral-700"
                                 )}
                              />
                              {errors.guestName && (
                                 <p className="text-sm text-red-600 mt-1">{errors.guestName}</p>
                              )}
                           </div>

                           <div>
                              <Label htmlFor="guestEmail" className="flex items-center gap-2">
                                 <Mail className="w-4 h-4" />
                                 Email Address *
                              </Label>
                              <input
                                 id="guestEmail"
                                 type="email"
                                 placeholder="Enter your email"
                                 value={guestData.guestEmail}
                                 onChange={(e) => {
                                    setGuestData({ ...guestData, guestEmail: e.target.value })
                                    setErrors({ ...errors, guestEmail: '' })
                                 }}
                                 className={cn(
                                    "w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800",
                                    errors.guestEmail ? "border-red-500" : "border-neutral-300 dark:border-neutral-700"
                                 )}
                              />
                              {errors.guestEmail && (
                                 <p className="text-sm text-red-600 mt-1">{errors.guestEmail}</p>
                              )}
                           </div>

                           <div>
                              <Label htmlFor="guestPhone" className="flex items-center gap-2">
                                 <Phone className="w-4 h-4" />
                                 Phone Number *
                              </Label>
                              <input
                                 id="guestPhone"
                                 type="tel"
                                 placeholder="Enter your phone number"
                                 value={guestData.guestPhone}
                                 onChange={(e) => {
                                    setGuestData({ ...guestData, guestPhone: e.target.value })
                                    setErrors({ ...errors, guestPhone: '' })
                                 }}
                                 className={cn(
                                    "w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800",
                                    errors.guestPhone ? "border-red-500" : "border-neutral-300 dark:border-neutral-700"
                                 )}
                              />
                              {errors.guestPhone && (
                                 <p className="text-sm text-red-600 mt-1">{errors.guestPhone}</p>
                              )}
                           </div>
                        </div>
                     </div>
                  )}
               </div>
            </div>

            <DialogFooter className="gap-2">
               <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  disabled={isPending}
                  className="px-6 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50"
               >
                  Cancel
               </button>
               <button
                  type="button"
                  onClick={handleConfirm}
                  disabled={isPending}
                  className={cn(
                     "px-6 py-2.5 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium",
                     BUTTON_COLORS[bookingType] || BUTTON_COLORS.flight
                  )}
               >
                  {isPending ? 'Confirming...' : 'Confirm Booking'}
               </button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   )
}

export default BookingConfirmation
