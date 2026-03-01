import React, { useState } from 'react'
import { Calendar as CalendarIcon, MapPin, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useCreateFlightBooking } from '@/hooks'
import useBookingFormStorage from '@/hooks/useBookingFormStorage'
import PassengerSelector from './PassengerSelector'
import BookingConfirmation from './BookingConfirmation'
import { useAuth } from '@/context/AuthContext'

const FlightBookingForm = ({ themeColor = 'blue' }) => {
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [showConfirmation, setShowConfirmation] = useState(false)
   const [formData, setFormData, clearFormData] = useBookingFormStorage('flight', {
      tripType: 'roundtrip',
      from: '',
      to: '',
      departureDate: null,
      returnDate: null,
      passengers: { adults: 1, children: 0, seniors: 0 },
      class: 'economy'
   })

   const { mutate: createBooking, isPending } = useCreateFlightBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Flight booking request submitted successfully!')
         // Clear form and localStorage
         clearFormData()
         setShowConfirmation(false)
      },
      onError: (error) => {
         toast.error(error.response?.data?.message || 'Failed to submit booking request. Please try again.')
      }
   })

   const handleSubmit = (e) => {
      e.preventDefault()
      // Show confirmation dialog instead of directly submitting
      setShowConfirmation(true)
   }

   const handleConfirmBooking = (guestData) => {
      const bookingPayload = {
         tripType: formData.tripType,
         from: formData.from,
         to: formData.to,
         departureDate: formData.departureDate ? format(formData.departureDate, 'yyyy-MM-dd') : null,
         returnDate: formData.returnDate ? format(formData.returnDate, 'yyyy-MM-dd') : null,
         passengers: formData.passengers,
         class: formData.class
      }

      // Add guest data if user is not authenticated
      if (!isAuthenticated && guestData) {
         bookingPayload.guestName = guestData.guestName
         bookingPayload.guestEmail = guestData.guestEmail
         bookingPayload.guestPhone = guestData.guestPhone
      }

      createBooking(bookingPayload)
   }

   const colorClasses = {
      blue: {
         button: 'bg-blue-600 hover:bg-blue-700',
         ring: 'focus:ring-blue-500'
      }
   }

   const colors = colorClasses[themeColor]

   return (
      <>
         <form onSubmit={handleSubmit} className='space-y-6'>
            {/* Trip Type Selection */}
            <div>
               <RadioGroup
                  value={formData.tripType}
                  onValueChange={(value) => setFormData({ ...formData, tripType: value })}
                  className="flex flex-wrap gap-4"
               >
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="roundtrip" id="roundtrip" />
                     <Label htmlFor="roundtrip" className="cursor-pointer font-medium">Round Trip</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="oneway" id="oneway" />
                     <Label htmlFor="oneway" className="cursor-pointer font-medium">One Way</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="multicity" id="multicity" />
                     <Label htmlFor="multicity" className="cursor-pointer font-medium">Multi City</Label>
                  </div>
               </RadioGroup>
            </div>

            {/* From and To */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <MapPin className='w-4 h-4' />
                     From
                  </label>
                  <input
                     type='text'
                     placeholder='Departure city or airport'
                     value={formData.from}
                     onChange={(e) => setFormData({ ...formData, from: e.target.value })}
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
                     To
                  </label>
                  <input
                     type='text'
                     placeholder='Arrival city or airport'
                     value={formData.to}
                     onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                     className={cn(
                        'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent',
                        colors.ring
                     )}
                     required
                  />
               </div>
            </div>

            {/* Dates and Passengers */}
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
               {/* Departure Date */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Departure Date
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.departureDate && 'text-muted-foreground'
                           )}
                        >
                           {formData.departureDate ? format(formData.departureDate, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-800" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.departureDate}
                           onSelect={(date) => setFormData({ ...formData, departureDate: date })}
                           disabled={(date) => date < new Date()}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Return Date */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <CalendarIcon className='w-4 h-4' />
                     Return Date
                  </label>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button
                           type="button"
                           className={cn(
                              'w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:border-transparent text-left',
                              colors.ring,
                              !formData.returnDate && 'text-muted-foreground'
                           )}
                           disabled={formData.tripType === 'oneway'}
                        >
                           {formData.returnDate ? format(formData.returnDate, 'PPP') : 'Pick a date'}
                        </button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
                        <Calendar
                           mode="single"
                           selected={formData.returnDate}
                           onSelect={(date) => setFormData({ ...formData, returnDate: date })}
                           disabled={(date) => date < (formData.departureDate || new Date())}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Passengers */}
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     Passengers
                  </label>
                  <PassengerSelector
                     value={formData.passengers}
                     onChange={(value) => setFormData({ ...formData, passengers: value })}
                  />
               </div>
            </div>

            {/* Class Selection */}
            <div>
               <label className='block text-sm font-medium mb-2'>Class</label>
               <RadioGroup
                  value={formData.class}
                  onValueChange={(value) => setFormData({ ...formData, class: value })}
                  className="flex flex-wrap gap-4"
               >
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="economy" id="economy" />
                     <Label htmlFor="economy" className="cursor-pointer font-medium">Economy</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="premium" id="premium" />
                     <Label htmlFor="premium" className="cursor-pointer font-medium">Premium Economy</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="business" id="business" />
                     <Label htmlFor="business" className="cursor-pointer font-medium">Business</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="first" id="first" />
                     <Label htmlFor="first" className="cursor-pointer font-medium">First Class</Label>
                  </div>
               </RadioGroup>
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

         {/* Confirmation Dialog */}
         <BookingConfirmation
            bookingType="flight"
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

export default FlightBookingForm
