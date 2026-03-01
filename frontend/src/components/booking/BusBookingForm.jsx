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
import { useCreateBusBooking } from '@/hooks'
import useBookingFormStorage from '@/hooks/useBookingFormStorage'
import PassengerSelector from './PassengerSelector'
import BookingConfirmation from './BookingConfirmation'
import { useAuth } from '@/context/AuthContext'

const BusBookingForm = ({ themeColor = 'green' }) => {
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [showConfirmation, setShowConfirmation] = useState(false)
   const [formData, setFormData, clearFormData] = useBookingFormStorage('bus', {
      tripType: 'oneway',
      from: '',
      to: '',
      departureDate: null,
      returnDate: null,
      passengers: { adults: 1, children: 0, seniors: 0 },
      busType: 'seater'
   })

   const { mutate: createBooking, isPending } = useCreateBusBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Bus booking request submitted successfully!')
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
         tripType: formData.tripType,
         from: formData.from,
         to: formData.to,
         departureDate: formData.departureDate ? format(formData.departureDate, 'yyyy-MM-dd') : null,
         returnDate: formData.returnDate ? format(formData.returnDate, 'yyyy-MM-dd') : null,
         passengers: formData.passengers,
         busType: formData.busType
      }

      if (!isAuthenticated && guestData) {
         bookingPayload.guestName = guestData.guestName
         bookingPayload.guestEmail = guestData.guestEmail
         bookingPayload.guestPhone = guestData.guestPhone
      }

      createBooking(bookingPayload)
   }

   const colorClasses = {
      green: {
         button: 'bg-green-600 hover:bg-green-700',
         ring: 'focus:ring-green-500'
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
                     <RadioGroupItem value="oneway" id="bus-oneway" />
                     <Label htmlFor="bus-oneway" className="cursor-pointer font-medium">One Way</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="roundtrip" id="bus-roundtrip" />
                     <Label htmlFor="bus-roundtrip" className="cursor-pointer font-medium">Round Trip</Label>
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
                     placeholder='Departure city'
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
                     placeholder='Arrival city'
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
                     <PopoverContent className="w-auto p-0 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700" align="start">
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

            {/* Bus Type Selection */}
            <div>
               <label className='block text-sm font-medium mb-2'>Bus Type</label>
               <RadioGroup
                  value={formData.busType}
                  onValueChange={(value) => setFormData({ ...formData, busType: value })}
                  className="flex flex-wrap gap-4"
               >
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="seater" id="seater" />
                     <Label htmlFor="seater" className="cursor-pointer font-medium">Seater</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="sleeper" id="sleeper-bus" />
                     <Label htmlFor="sleeper-bus" className="cursor-pointer font-medium">Sleeper</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="ac" id="ac" />
                     <Label htmlFor="ac" className="cursor-pointer font-medium">AC</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="non-ac" id="non-ac" />
                     <Label htmlFor="non-ac" className="cursor-pointer font-medium">Non-AC</Label>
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

         <BookingConfirmation
            bookingType="bus"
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

export default BusBookingForm
