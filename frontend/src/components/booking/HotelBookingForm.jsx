import React, { useState } from 'react'
import { Calendar as CalendarIcon, MapPin, ArrowRight, Star } from 'lucide-react'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useCreateHotelBooking } from '@/hooks'
import useBookingFormStorage from '@/hooks/useBookingFormStorage'
import PassengerSelector from './PassengerSelector'
import BookingConfirmation from './BookingConfirmation'
import { useAuth } from '@/context/AuthContext'

const HotelBookingForm = ({ themeColor = 'rose' }) => {
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [showConfirmation, setShowConfirmation] = useState(false)
   const [formData, setFormData, clearFormData] = useBookingFormStorage('hotel', {
      destination: '',
      checkInDate: null,
      checkOutDate: null,
      rooms: 1,
      guests: { adults: 1, children: 0, seniors: 0 },
      hotelCategory: {
         threeStar: false,
         fourStar: false,
         fiveStar: false,
         luxury: false,
         budget: false
      },
      amenities: {
         freeWiFi: false,
         swimmingPool: false,
         gym: false,
         restaurant: false,
         spa: false,
         parking: false
      }
   })

   const { mutate: createBooking, isPending } = useCreateHotelBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Hotel booking request submitted successfully!')
         clearFormData()
         setShowConfirmation(false)
      },
      onError: (error) => {
         toast.error(error.response?.data?.message || 'Failed to submit booking request. Please try again.')
      }
   })

   const handleSubmit = (e) => {
      e.preventDefault()
      setShowConfirmation(true)
   }

   const handleConfirmBooking = (guestData) => {
      // Get selected categories
      const selectedCategories = Object.keys(formData.hotelCategory)
         .filter(key => formData.hotelCategory[key])

      // Get selected amenities
      const selectedAmenities = Object.keys(formData.amenities)
         .filter(key => formData.amenities[key])

      const bookingPayload = {
         destination: formData.destination,
         checkInDate: formData.checkInDate ? format(formData.checkInDate, 'yyyy-MM-dd') : null,
         checkOutDate: formData.checkOutDate ? format(formData.checkOutDate, 'yyyy-MM-dd') : null,
         rooms: formData.rooms,
         guests: formData.guests,
         hotelCategory: selectedCategories.length > 0 ? selectedCategories.join(', ') : undefined,
         amenities: selectedAmenities.length > 0 ? selectedAmenities : undefined
      }

      if (!isAuthenticated && guestData) {
         bookingPayload.guestName = guestData.guestName
         bookingPayload.guestEmail = guestData.guestEmail
         bookingPayload.guestPhone = guestData.guestPhone
      }

      createBooking(bookingPayload)
   }

   const colorClasses = {
      rose: {
         button: 'bg-rose-600 hover:bg-rose-700',
         ring: 'focus:ring-rose-500'
      }
   }

   const colors = colorClasses[themeColor]

   const handleCategoryChange = (key, checked) => {
      setFormData({
         ...formData,
         hotelCategory: {
            ...formData.hotelCategory,
            [key]: checked
         }
      })
   }

   const handleAmenityChange = (key, checked) => {
      setFormData({
         ...formData,
         amenities: {
            ...formData.amenities,
            [key]: checked
         }
      })
   }

   return (
      <>
         <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Destination */}
            <div>
               <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                  <MapPin className='w-4 h-4' />
                  Destination
               </label>
               <input
                  type='text'
                  placeholder='City, hotel name, or landmark'
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                  className={cn(
                     'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent',
                     colors.ring
                  )}
                  required
               />
            </div>

            {/* Check-in and Check-out Dates */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               {/* Check-in Date */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Check-in Date
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.checkInDate && 'text-muted-foreground'
                           )}
                        >
                           {formData.checkInDate ? format(formData.checkInDate, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.checkInDate}
                           onSelect={(date) => setFormData({ ...formData, checkInDate: date })}
                           disabled={(date) => date < new Date()}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Check-out Date */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Check-out Date
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.checkOutDate && 'text-muted-foreground'
                           )}
                        >
                           {formData.checkOutDate ? format(formData.checkOutDate, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.checkOutDate}
                           onSelect={(date) => setFormData({ ...formData, checkOutDate: date })}
                           disabled={(date) => date < (formData.checkInDate || new Date())}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>
            </div>

            {/* Rooms and Guests */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               <div>
                  <label className='block text-sm font-medium mb-2'>Rooms</label>
                  <Select value={formData.rooms.toString()} onValueChange={(value) => setFormData({ ...formData, rooms: parseInt(value) })}>
                     <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select rooms" />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="1">1 Room</SelectItem>
                        <SelectItem value="2">2 Rooms</SelectItem>
                        <SelectItem value="3">3 Rooms</SelectItem>
                        <SelectItem value="4">4+ Rooms</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     Guests
                  </label>
                  <PassengerSelector
                     value={formData.guests}
                     onChange={(value) => setFormData({ ...formData, guests: value })}
                  />
               </div>
            </div>

            {/* Hotel Category */}
            <div>
               <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                  <Star className='w-4 h-4' />
                  Hotel Category
               </label>
               <div className='flex flex-wrap gap-4'>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="threeStar"
                        checked={formData.hotelCategory.threeStar}
                        onCheckedChange={(checked) => handleCategoryChange('threeStar', checked)}
                     />
                     <Label htmlFor="threeStar" className="cursor-pointer font-medium">3 Star</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="fourStar"
                        checked={formData.hotelCategory.fourStar}
                        onCheckedChange={(checked) => handleCategoryChange('fourStar', checked)}
                     />
                     <Label htmlFor="fourStar" className="cursor-pointer font-medium">4 Star</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="fiveStar"
                        checked={formData.hotelCategory.fiveStar}
                        onCheckedChange={(checked) => handleCategoryChange('fiveStar', checked)}
                     />
                     <Label htmlFor="fiveStar" className="cursor-pointer font-medium">5 Star</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="luxury"
                        checked={formData.hotelCategory.luxury}
                        onCheckedChange={(checked) => handleCategoryChange('luxury', checked)}
                     />
                     <Label htmlFor="luxury" className="cursor-pointer font-medium">Luxury</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="budget"
                        checked={formData.hotelCategory.budget}
                        onCheckedChange={(checked) => handleCategoryChange('budget', checked)}
                     />
                     <Label htmlFor="budget" className="cursor-pointer font-medium">Budget</Label>
                  </div>
               </div>
            </div>

            {/* Amenities */}
            <div>
               <label className='block text-sm font-medium mb-3'>Amenities</label>
               <div className='flex flex-wrap gap-4'>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="freeWiFi"
                        checked={formData.amenities.freeWiFi}
                        onCheckedChange={(checked) => handleAmenityChange('freeWiFi', checked)}
                     />
                     <Label htmlFor="freeWiFi" className="cursor-pointer text-sm">Free WiFi</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="swimmingPool"
                        checked={formData.amenities.swimmingPool}
                        onCheckedChange={(checked) => handleAmenityChange('swimmingPool', checked)}
                     />
                     <Label htmlFor="swimmingPool" className="cursor-pointer text-sm">Swimming Pool</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="gym"
                        checked={formData.amenities.gym}
                        onCheckedChange={(checked) => handleAmenityChange('gym', checked)}
                     />
                     <Label htmlFor="gym" className="cursor-pointer text-sm">Gym/Fitness Center</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="restaurant"
                        checked={formData.amenities.restaurant}
                        onCheckedChange={(checked) => handleAmenityChange('restaurant', checked)}
                     />
                     <Label htmlFor="restaurant" className="cursor-pointer text-sm">Restaurant</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="spa"
                        checked={formData.amenities.spa}
                        onCheckedChange={(checked) => handleAmenityChange('spa', checked)}
                     />
                     <Label htmlFor="spa" className="cursor-pointer text-sm">Spa</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="parking"
                        checked={formData.amenities.parking}
                        onCheckedChange={(checked) => handleAmenityChange('parking', checked)}
                     />
                     <Label htmlFor="parking" className="cursor-pointer text-sm">Parking</Label>
                  </div>
               </div>
            </div>

            {/* Submit Button */}
            <button
               type='submit'
               disabled={isPending}
               className={cn(
                  'w-full md:w-auto px-12 py-4 text-white rounded-lg text-lg font-semibold shadow-lg transition-all hover:scale-105 flex items-center justify-center gap-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed',
                  colors.button
               )}
            >
               {isPending ? 'Submitting...' : 'Send a Request'}
               <ArrowRight className='w-5 h-5' />
            </button>
         </form>

         <BookingConfirmation
            bookingType="hotel"
            open={showConfirmation}
            onOpenChange={setShowConfirmation}
            bookingData={formData}
            onConfirm={handleConfirmBooking}
            isAuthenticated={isAuthenticated}
            userData={user}
            isPending={isPending}
         />
      </>
   )
}

export default HotelBookingForm
