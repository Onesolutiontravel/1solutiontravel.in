import React, { useState } from 'react'
import { Calendar as CalendarIcon, MapPin, ArrowRight } from 'lucide-react'
import { format } from 'date-fns'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useCreateTrainBooking } from '@/hooks'
import useBookingFormStorage from '@/hooks/useBookingFormStorage'
import PassengerSelector from './PassengerSelector'
import BookingConfirmation from './BookingConfirmation'
import { useAuth } from '@/context/AuthContext'

const TrainBookingForm = ({ themeColor = 'purple' }) => {
   const navigate = useNavigate()
   const { user, isAuthenticated } = useAuth()
   const [showConfirmation, setShowConfirmation] = useState(false)
   const [formData, setFormData, clearFormData] = useBookingFormStorage('train', {
      tripType: 'oneway',
      fromStation: '',
      toStation: '',
      departureDate: null,
      returnDate: null,
      passengers: { adults: 1, children: 0, seniors: 0 },
      travelClass: 'sleeper',
      preferences: {
         tatkal: false,
         lowerBerth: false,
         seniorCitizen: false,
         ladiesQuota: false
      }
   })

   const { mutate: createBooking, isPending } = useCreateTrainBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Train booking request submitted successfully!')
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
         fromStation: formData.fromStation,
         toStation: formData.toStation,
         departureDate: formData.departureDate ? format(formData.departureDate, 'yyyy-MM-dd') : null,
         returnDate: formData.returnDate ? format(formData.returnDate, 'yyyy-MM-dd') : null,
         passengers: formData.passengers,
         travelClass: formData.travelClass,
         preferences: formData.preferences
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
      purple: {
         button: 'bg-purple-600 hover:bg-purple-700',
         ring: 'focus:ring-purple-500'
      }
   }

   const colors = colorClasses[themeColor]

   const handlePreferenceChange = (key, checked) => {
      setFormData({
         ...formData,
         preferences: {
            ...formData.preferences,
            [key]: checked
         }
      })
   }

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
                     <RadioGroupItem value="oneway" id="train-oneway" />
                     <Label htmlFor="train-oneway" className="cursor-pointer font-medium">One Way</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="roundtrip" id="train-roundtrip" />
                     <Label htmlFor="train-roundtrip" className="cursor-pointer font-medium">Round Trip</Label>
                  </div>
               </RadioGroup>
            </div>

            {/* From and To Stations */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
               <div>
                  <label className='flex items-center gap-2 text-sm font-medium mb-2'>
                     <MapPin className='w-4 h-4' />
                     From Station
                  </label>
                  <input
                     type='text'
                     placeholder='Enter departure station'
                     value={formData.fromStation}
                     onChange={(e) => setFormData({ ...formData, fromStation: e.target.value })}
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
                     To Station
                  </label>
                  <input
                     type='text'
                     placeholder='Enter arrival station'
                     value={formData.toStation}
                     onChange={(e) => setFormData({ ...formData, toStation: e.target.value })}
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

            {/* Travel Class Selection */}
            <div>
               <label className='block text-sm font-medium mb-2'>Travel Class</label>
               <RadioGroup
                  value={formData.travelClass}
                  onValueChange={(value) => setFormData({ ...formData, travelClass: value })}
                  className="flex flex-wrap gap-4"
               >
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="sleeper" id="sleeper" />
                     <Label htmlFor="sleeper" className="cursor-pointer font-medium">Sleeper (SL)</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="3ac" id="3ac" />
                     <Label htmlFor="3ac" className="cursor-pointer font-medium">3rd AC (3A)</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="2ac" id="2ac" />
                     <Label htmlFor="2ac" className="cursor-pointer font-medium">2nd AC (2A)</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="1ac" id="1ac" />
                     <Label htmlFor="1ac" className="cursor-pointer font-medium">1st AC (1A)</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <RadioGroupItem value="chair-car" id="chair-car" />
                     <Label htmlFor="chair-car" className="cursor-pointer font-medium">Chair Car (CC)</Label>
                  </div>
               </RadioGroup>
            </div>

            {/* Preferences */}
            <div>
               <label className='block text-sm font-medium mb-3'>Preferences</label>
               <div className='flex flex-wrap gap-4'>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="tatkal"
                        checked={formData.preferences.tatkal}
                        onCheckedChange={(checked) => handlePreferenceChange('tatkal', checked)}
                     />
                     <Label htmlFor="tatkal" className="cursor-pointer text-sm">Tatkal Ticket</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="lowerBerth"
                        checked={formData.preferences.lowerBerth}
                        onCheckedChange={(checked) => handlePreferenceChange('lowerBerth', checked)}
                     />
                     <Label htmlFor="lowerBerth" className="cursor-pointer text-sm">Lower Berth</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="seniorCitizen"
                        checked={formData.preferences.seniorCitizen}
                        onCheckedChange={(checked) => handlePreferenceChange('seniorCitizen', checked)}
                     />
                     <Label htmlFor="seniorCitizen" className="cursor-pointer text-sm">Senior Citizen</Label>
                  </div>
                  <div className="flex items-center gap-2">
                     <Checkbox
                        id="ladiesQuota"
                        checked={formData.preferences.ladiesQuota}
                        onCheckedChange={(checked) => handlePreferenceChange('ladiesQuota', checked)}
                     />
                     <Label htmlFor="ladiesQuota" className="cursor-pointer text-sm">Ladies Quota</Label>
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

         {/* Confirmation Dialog */}
         <BookingConfirmation
            bookingType="train"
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

export default TrainBookingForm
