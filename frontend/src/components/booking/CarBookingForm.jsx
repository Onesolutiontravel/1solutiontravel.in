import React, { useState } from 'react'
import { Calendar as CalendarIcon, MapPin, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useCreateCarBooking } from '@/hooks'
import useBookingFormStorage from '@/hooks/useBookingFormStorage'
import PassengerSelector from './PassengerSelector'
import BookingConfirmation from './BookingConfirmation'
import { useAuth } from '@/context/AuthContext'

const CarBookingForm = ({ themeColor = 'orange' }) => {
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [showConfirmation, setShowConfirmation] = useState(false)
   const [formData, setFormData, clearFormData] = useBookingFormStorage('car', {
      pickupLocation: '',
      dropoffLocation: '',
      pickupDateTime: null,
      returnDateTime: null,
      passengers: { adults: 1, children: 0, seniors: 0 },
      carType: 'economy',
      additionalOptions: {
         gpsNavigation: false,
         childSeat: false,
         additionalDriver: false
      }
   })

   const { mutate: createBooking, isPending } = useCreateCarBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Car booking request submitted successfully!')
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
      const bookingPayload = {
         pickupLocation: formData.pickupLocation,
         dropoffLocation: formData.dropoffLocation,
         pickupDateTime: formData.pickupDateTime ? format(formData.pickupDateTime, 'yyyy-MM-dd') : null,
         returnDateTime: formData.returnDateTime ? format(formData.returnDateTime, 'yyyy-MM-dd') : null,
         passengers: formData.passengers,
         carType: formData.carType,
         additionalOptions: formData.additionalOptions
      }

      if (!isAuthenticated && guestData) {
         bookingPayload.guestName = guestData.guestName
         bookingPayload.guestEmail = guestData.guestEmail
         bookingPayload.guestPhone = guestData.guestPhone
      }

      createBooking(bookingPayload)
   }

   const colorClasses = {
      orange: {
         button: 'bg-orange-600 hover:bg-orange-700',
         ring: 'focus:ring-orange-500'
      }
   }

   const colors = colorClasses[themeColor]

   const handleOptionChange = (key, checked) => {
      setFormData({
         ...formData,
         additionalOptions: {
            ...formData.additionalOptions,
            [key]: checked
         }
      })
   }

   return (
      <>
         <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Pickup and Drop-off Locations */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <MapPin className='w-4 h-4' />
                     Pickup Location
                  </label>
                  <input
                     type='text'
                     placeholder='Enter pickup location'
                     value={formData.pickupLocation}
                     onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                     className={cn(
                        'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent',
                        colors.ring
                     )}
                     required
                  />
               </div>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <MapPin className='w-4 h-4' />
                     Drop-off Location
                  </label>
                  <input
                     type='text'
                     placeholder='Enter drop-off location'
                     value={formData.dropoffLocation}
                     onChange={(e) => setFormData({ ...formData, dropoffLocation: e.target.value })}
                     className={cn(
                        'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent',
                        colors.ring
                     )}
                     required
                  />
               </div>
            </div>

            {/* Pickup and Return DateTime */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               {/* Pickup Date & Time */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Pickup Date & Time
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.pickupDateTime && 'text-muted-foreground'
                           )}
                        >
                           {formData.pickupDateTime ? format(formData.pickupDateTime, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.pickupDateTime}
                           onSelect={(date) => setFormData({ ...formData, pickupDateTime: date })}
                           disabled={(date) => date < new Date()}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Return Date & Time */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Return Date & Time
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.returnDateTime && 'text-muted-foreground'
                           )}
                        >
                           {formData.returnDateTime ? format(formData.returnDateTime, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.returnDateTime}
                           onSelect={(date) => setFormData({ ...formData, returnDateTime: date })}
                           disabled={(date) => date < (formData.pickupDateTime || new Date())}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>
            </div>

            {/* Car Type and Passengers */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               <div>
                  <label className='block text-sm font-medium mb-2'>Car Type</label>
                  <Select value={formData.carType} onValueChange={(value) => setFormData({ ...formData, carType: value })}>
                     <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select car type" />
                     </SelectTrigger>
                     <SelectContent>
                        <SelectItem value="economy">Economy</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="sedan">Sedan</SelectItem>
                        <SelectItem value="suv">SUV</SelectItem>
                        <SelectItem value="luxury">Luxury</SelectItem>
                        <SelectItem value="van">Van/Minibus</SelectItem>
                     </SelectContent>
                  </Select>
               </div>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     Number of Passengers
                  </label>
                  <PassengerSelector
                     value={formData.passengers}
                     onChange={(value) => setFormData({ ...formData, passengers: value })}
                  />
               </div>
            </div>

            {/* Additional Options */}
            <div>
               <label className='block text-sm font-medium mb-3'>Additional Options</label>
               <div className='flex flex-wrap gap-4'>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="gpsNavigation"
                        checked={formData.additionalOptions.gpsNavigation}
                        onCheckedChange={(checked) => handleOptionChange('gpsNavigation', checked)}
                     />
                     <Label htmlFor="gpsNavigation" className="cursor-pointer text-sm">GPS Navigation</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="childSeat"
                        checked={formData.additionalOptions.childSeat}
                        onCheckedChange={(checked) => handleOptionChange('childSeat', checked)}
                     />
                     <Label htmlFor="childSeat" className="cursor-pointer text-sm">Child Seat</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="additionalDriver"
                        checked={formData.additionalOptions.additionalDriver}
                        onCheckedChange={(checked) => handleOptionChange('additionalDriver', checked)}
                     />
                     <Label htmlFor="additionalDriver" className="cursor-pointer text-sm">Additional Driver</Label>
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
            bookingType="car"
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

export default CarBookingForm
