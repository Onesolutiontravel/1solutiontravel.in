import React, { useState, useEffect } from 'react'
import { Plane, Calendar as CalendarIcon, Users, ArrowRightLeft, MapPin, Phone, ChevronDown } from 'lucide-react'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/AuthContext'

const FlightBooking = () => {
   const { user, isAuthenticated } = useAuth()

   const [bookingData, setBookingData] = useState({
      from: '',
      to: '',
      departureDate: undefined,
      returnDate: undefined,
      passengers: 1,
      travelClass: 'economy'
   })

   const [isDialogOpen, setIsDialogOpen] = useState(false)
   const [phoneNumber, setPhoneNumber] = useState('')
   const [isSubmitting, setIsSubmitting] = useState(false)
   const [departureDateOpen, setDepartureDateOpen] = useState(false)
   const [returnDateOpen, setReturnDateOpen] = useState(false)

   // Autofill phone number if user is logged in
   useEffect(() => {
      if (isAuthenticated && user?.phone) {
         setPhoneNumber(user.phone)
      }
   }, [isAuthenticated, user])

   const popularCities = [
      { code: 'DEL', name: 'Delhi', country: 'India' },
      { code: 'BOM', name: 'Mumbai', country: 'India' },
      { code: 'BLR', name: 'Bangalore', country: 'India' },
      { code: 'HYD', name: 'Hyderabad', country: 'India' },
      { code: 'CCU', name: 'Kolkata', country: 'India' },
      { code: 'MAA', name: 'Chennai', country: 'India' },
      { code: 'GOI', name: 'Goa', country: 'India' },
      { code: 'AMD', name: 'Ahmedabad', country: 'India' },
      { code: 'PNQ', name: 'Pune', country: 'India' },
      { code: 'JAI', name: 'Jaipur', country: 'India' }
   ]

   const handleSwapLocations = () => {
      setBookingData(prev => ({
         ...prev,
         from: prev.to,
         to: prev.from
      }))
   }

   const handleSubmit = (e) => {
      e.preventDefault()
      // Open dialog to get phone number
      setIsDialogOpen(true)
   }

   const handleFinalSubmit = async () => {
      if (!phoneNumber || phoneNumber.length < 10) {
         alert('Please enter a valid phone number')
         return
      }

      setIsSubmitting(true)

      try {
         const requestData = {
            ...bookingData,
            departureDate: bookingData.departureDate?.toISOString().split('T')[0],
            returnDate: bookingData.returnDate?.toISOString().split('T')[0],
            phoneNumber
         }

         console.log('Flight Request Data:', requestData)

         // TODO: Replace with actual API call
         // const response = await fetch('/api/flight-requests', {
         //    method: 'POST',
         //    headers: { 'Content-Type': 'application/json' },
         //    body: JSON.stringify(requestData)
         // })

         // Simulate API call
         await new Promise(resolve => setTimeout(resolve, 1000))

         alert('Thank you for your flight request! We will get back to you shortly with the best options.')

         // Reset form
         setBookingData({
            from: '',
            to: '',
            departureDate: undefined,
            returnDate: undefined,
            passengers: 1,
            travelClass: 'economy'
         })
         setPhoneNumber('')
         setIsDialogOpen(false)
      } catch (error) {
         console.error('Error submitting flight request:', error)
         alert('Failed to submit request. Please try again.')
      } finally {
         setIsSubmitting(false)
      }
   }

   const handleInputChange = (field, value) => {
      setBookingData(prev => ({ ...prev, [field]: value }))
   }

   return (
      <section className='relative py-16 md:py-24 overflow-hidden'>
         {/* Flight-themed Background with Image */}
         <div
            className='absolute inset-0 bg-cover bg-center bg-no-repeat'
            style={{
               backgroundImage: `url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')`
            }}
         />
         <div className='absolute inset-0 bg-gradient-to-br from-sky-100/95 via-blue-50/90 to-indigo-100/95 dark:from-neutral-950/95 dark:via-blue-950/90 dark:to-neutral-950/95' />

         <div className='container mx-auto px-4 relative z-10'>
            {/* Section Header */}
            <div className='text-center mb-8 md:mb-12'>
               <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                  Flight Request Service
               </h2>
               <p className='text-muted-foreground text-base md:text-lg lg:text-xl max-w-3xl mx-auto px-4'>
                  Submit your flight requirements and we'll connect you with the best flight options. We work with trusted partners to get you the best deals.
               </p>
            </div>

            {/* Popular Routes - Moved to Top */}
            <div className='mb-8 md:mb-12'>
               <div className='flex flex-wrap justify-center gap-2 md:gap-3'>
                  {[
                     { from: 'Delhi', to: 'Mumbai' },
                     { from: 'Bangalore', to: 'Goa' },
                     { from: 'Delhi', to: 'Dubai' },
                     { from: 'Mumbai', to: 'Singapore' },
                     { from: 'Chennai', to: 'Bangkok' },
                     { from: 'Hyderabad', to: 'London' }
                  ].map((route, index) => (
                     <button
                        key={index}
                        type='button'
                        onClick={() => {
                           handleInputChange('from', route.from)
                           handleInputChange('to', route.to)
                        }}
                        className='px-3 py-2 md:px-4 md:py-2 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-primary hover:bg-primary/5 transition-all text-xs md:text-sm font-medium shadow-sm hover:shadow-md'
                     >
                        {route.from} → {route.to}
                     </button>
                  ))}
               </div>
            </div>

            {/* Booking Form */}
            <div className='max-w-6xl mx-auto'>
               <form
                  onSubmit={handleSubmit}
                  className='p-0 md:rounded-3xl md:p-6 lg:p-8 md:bg-white/70 md:dark:bg-neutral-950/40 md:backdrop-blur-xl md:border md:border-white/20 md:dark:border-white/10 md:shadow-[0_8px_32px_0_rgba(0,0,0,0.1)] md:dark:shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]'
               >
                  {/* Trip Type Selector */}
                  <div className='flex flex-wrap gap-3 md:gap-4 mb-4 md:mb-6 justify-center md:justify-start'>
                     <label className='flex items-center gap-2 cursor-pointer'>
                        <input
                           type='radio'
                           name='tripType'
                           value='roundtrip'
                           defaultChecked
                           className='w-4 h-4 text-primary'
                        />
                        <span className='text-xs md:text-sm font-medium'>Round Trip</span>
                     </label>
                     <label className='flex items-center gap-2 cursor-pointer'>
                        <input
                           type='radio'
                           name='tripType'
                           value='oneway'
                           className='w-4 h-4 text-primary'
                        />
                        <span className='text-xs md:text-sm font-medium'>One Way</span>
                     </label>
                     <label className='flex items-center gap-2 cursor-pointer'>
                        <input
                           type='radio'
                           name='tripType'
                           value='multicity'
                           className='w-4 h-4 text-primary'
                        />
                        <span className='text-xs md:text-sm font-medium'>Multi City</span>
                     </label>
                  </div>

                  {/* Main Form Grid */}
                  <div className='grid grid-cols-1 gap-3 md:gap-4 mb-4 md:mb-6 lg:grid-cols-12 lg:gap-4'>
                     {/* From Location */}
                     <div className='lg:col-span-3'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           From
                        </label>
                        <div className='relative'>
                           <MapPin className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-primary dark:text-primary' />
                           <input
                              type='text'
                              list='fromCities'
                              value={bookingData.from}
                              onChange={(e) => handleInputChange('from', e.target.value)}
                              placeholder='City or Airport'
                              className='w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'
                              required
                           />
                           <datalist id='fromCities'>
                              {popularCities.map(city => (
                                 <option key={city.code} value={`${city.name} (${city.code})`}>
                                    {city.country}
                                 </option>
                              ))}
                           </datalist>
                        </div>
                     </div>

                     {/* Swap Button */}
                     <div className='hidden lg:flex lg:col-span-1 items-end justify-center pb-3'>
                        <button
                           type='button'
                           onClick={handleSwapLocations}
                           className='p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all hover:scale-110'
                           aria-label='Swap locations'
                        >
                           <ArrowRightLeft className='w-5 h-5' />
                        </button>
                     </div>

                     {/* To Location */}
                     <div className='lg:col-span-3'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           To
                        </label>
                        <div className='relative'>
                           <MapPin className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-primary dark:text-primary' />
                           <input
                              type='text'
                              list='toCities'
                              value={bookingData.to}
                              onChange={(e) => handleInputChange('to', e.target.value)}
                              placeholder='City or Airport'
                              className='w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'
                              required
                           />
                           <datalist id='toCities'>
                              {popularCities.map(city => (
                                 <option key={city.code} value={`${city.name} (${city.code})`}>
                                    {city.country}
                                 </option>
                              ))}
                           </datalist>
                        </div>
                     </div>

                     {/* Departure Date */}
                     <div className='lg:col-span-2'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           Departure
                        </label>
                        <div className='relative'>
                           <CalendarIcon className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-primary dark:text-primary pointer-events-none z-10' />
                           <Popover open={departureDateOpen} onOpenChange={setDepartureDateOpen}>
                              <PopoverTrigger asChild>
                                 <Button
                                    variant="outline"
                                    className='w-full justify-between font-normal pl-9 md:pl-10 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 hover:bg-white/90 dark:hover:bg-neutral-900/90 md:hover:bg-transparent'
                                 >
                                    <span className={bookingData.departureDate ? 'text-foreground' : 'text-muted-foreground'}>
                                       {bookingData.departureDate ? bookingData.departureDate.toLocaleDateString() : 'Select date'}
                                    </span>
                                    <ChevronDown className='w-4 h-4 opacity-50' />
                                 </Button>
                              </PopoverTrigger>
                              <PopoverContent className='w-auto p-0' align='start'>
                                 <Calendar
                                    mode='single'
                                    selected={bookingData.departureDate}
                                    onSelect={(date) => {
                                       handleInputChange('departureDate', date)
                                       setDepartureDateOpen(false)
                                    }}
                                    disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                    initialFocus
                                 />
                              </PopoverContent>
                           </Popover>
                        </div>
                     </div>

                     {/* Return Date */}
                     <div className='lg:col-span-2'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           Return
                        </label>
                        <div className='relative'>
                           <CalendarIcon className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-primary dark:text-primary pointer-events-none z-10' />
                           <Popover open={returnDateOpen} onOpenChange={setReturnDateOpen}>
                              <PopoverTrigger asChild>
                                 <Button
                                    variant="outline"
                                    className='w-full justify-between font-normal pl-9 md:pl-10 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 hover:bg-white/90 dark:hover:bg-neutral-900/90 md:hover:bg-transparent'
                                 >
                                    <span className={bookingData.returnDate ? 'text-foreground' : 'text-muted-foreground'}>
                                       {bookingData.returnDate ? bookingData.returnDate.toLocaleDateString() : 'Select date'}
                                    </span>
                                    <ChevronDown className='w-4 h-4 opacity-50' />
                                 </Button>
                              </PopoverTrigger>
                              <PopoverContent className='w-auto p-0' align='start'>
                                 <Calendar
                                    mode='single'
                                    selected={bookingData.returnDate}
                                    onSelect={(date) => {
                                       handleInputChange('returnDate', date)
                                       setReturnDateOpen(false)
                                    }}
                                    disabled={(date) => {
                                       const minDate = bookingData.departureDate || new Date(new Date().setHours(0, 0, 0, 0))
                                       return date < minDate
                                    }}
                                    initialFocus
                                 />
                              </PopoverContent>
                           </Popover>
                        </div>
                     </div>

                     {/* Passengers */}
                     <div className='lg:col-span-1'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           Travelers
                        </label>
                        <div className='relative'>
                           <Users className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-primary dark:text-primary pointer-events-none' />
                           <input
                              type='number'
                              min='1'
                              max='9'
                              value={bookingData.passengers}
                              onChange={(e) => handleInputChange('passengers', parseInt(e.target.value))}
                              className='w-full pl-9 md:pl-10 pr-3 md:pr-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'
                              required
                           />
                        </div>
                     </div>
                  </div>

                  {/* Travel Class & Submit Button */}
                  <div className='flex flex-col gap-3 md:gap-4'>
                     <div className='w-full'>
                        <label className='block text-xs md:text-sm font-medium mb-2 text-muted-foreground'>
                           Travel Class
                        </label>
                        <DropdownMenu>
                           <DropdownMenuTrigger asChild>
                              <Button
                                 variant="outline"
                                 className='w-full justify-between font-normal px-3 md:px-4 py-2.5 md:py-3 text-sm md:text-base rounded-xl bg-white/80 dark:bg-neutral-900/80 md:bg-transparent md:backdrop-blur-md border border-neutral-200 dark:border-neutral-700 md:border-white/30 md:dark:border-white/10 hover:bg-white/90 dark:hover:bg-neutral-900/90 md:hover:bg-transparent'
                              >
                                 <span className='text-foreground'>
                                    {bookingData.travelClass === 'economy' && 'Economy'}
                                    {bookingData.travelClass === 'premium-economy' && 'Premium Economy'}
                                    {bookingData.travelClass === 'business' && 'Business Class'}
                                    {bookingData.travelClass === 'first' && 'First Class'}
                                 </span>
                                 <ChevronDown className='w-4 h-4 opacity-50' />
                              </Button>
                           </DropdownMenuTrigger>
                           <DropdownMenuContent align='start' className='w-[--radix-dropdown-menu-trigger-width]'>
                              <DropdownMenuItem onClick={() => handleInputChange('travelClass', 'economy')}>
                                 Economy
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleInputChange('travelClass', 'premium-economy')}>
                                 Premium Economy
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleInputChange('travelClass', 'business')}>
                                 Business Class
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleInputChange('travelClass', 'first')}>
                                 First Class
                              </DropdownMenuItem>
                           </DropdownMenuContent>
                        </DropdownMenu>
                     </div>

                     <button
                        type='submit'
                        className='group w-full px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-primary to-primary/80 text-white dark:bg-white dark:text-black dark:from-white dark:to-white rounded-xl font-semibold shadow-lg transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-3 text-sm md:text-base'
                     >
                        <Plane className='w-5 h-5 group-hover:translate-x-1 transition-transform duration-200 dark:text-black' />
                        Submit Flight Request
                     </button>
                  </div>
               </form>

               {/* Trust Badge */}
               <div className='mt-6 md:mt-8 text-center'>
                  <p className='text-xs md:text-sm text-muted-foreground px-4'>
                     We'll review your request and connect you with trusted flight providers for the best options
                  </p>
               </div>
            </div>

            {/* Phone Number Dialog */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
               <DialogContent className='sm:max-w-md'>
                  <DialogHeader>
                     <DialogTitle className='text-xl font-bold'>Complete Your Request</DialogTitle>
                     <DialogDescription className='text-muted-foreground'>
                        Please provide your mobile number so we can contact you with flight options.
                     </DialogDescription>
                  </DialogHeader>

                  <div className='space-y-4 py-4'>
                     <div className='space-y-2'>
                        <label htmlFor='phone' className='text-sm font-medium'>
                           Mobile Number
                        </label>
                        <div className='relative'>
                           <Phone className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground' />
                           <input
                              id='phone'
                              type='tel'
                              value={phoneNumber}
                              onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                              placeholder='Enter 10-digit mobile number'
                              maxLength='10'
                              className='w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all'
                              required
                           />
                        </div>
                        <p className='text-xs text-muted-foreground'>
                           We'll use this number to send you flight details and updates.
                        </p>
                     </div>

                     <button
                        onClick={handleFinalSubmit}
                        disabled={isSubmitting || phoneNumber.length < 10}
                        className='w-full px-6 py-3 bg-gradient-to-r from-primary to-primary/80 text-white dark:bg-white dark:text-black rounded-lg font-semibold shadow-lg transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2'
                     >
                        {isSubmitting ? (
                           <>
                              <div className='w-4 h-4 border-2 border-white/30 border-t-white dark:border-black/30 dark:border-t-black rounded-full animate-spin'></div>
                              Submitting...
                           </>
                        ) : (
                           <>
                              <Plane className='w-4 h-4 dark:text-black' />
                              Submit Request
                           </>
                        )}
                     </button>
                  </div>
               </DialogContent>
            </Dialog>
         </div>
      </section>
   )
}

export default FlightBooking
