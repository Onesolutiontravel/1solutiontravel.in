import React, { useState } from 'react'
import { CalendarIcon, Send, SlidersHorizontal, Star } from 'lucide-react'
import { format } from 'date-fns'
import { toast } from 'sonner'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useCreateHotelBooking } from '@/hooks'
import { useAuth } from '@/context/AuthContext'
import DestinationSelector from './DestinationSelector'
import RoomGuestSelector from './RoomGuestSelector'
import ContactRequestDialog from './ContactRequestDialog'

const FILTER_OPTIONS = [
   { key: 'threeStar', label: '3 Star', stars: 3 },
   { key: 'fourStar', label: '4 Star', stars: 4 },
   { key: 'fiveStar', label: '5 Star', stars: 5 },
   { key: 'luxury', label: 'Luxury', stars: null },
   { key: 'budget', label: 'Budget', stars: null },
]

const PackageHotelRequest = () => {
   const { user, isAuthenticated } = useAuth()
   const [fromCity, setFromCity] = useState('')
   const [toCity, setToCity] = useState('')
   const [dateRange, setDateRange] = useState({ from: null, to: null })
   const [roomDetails, setRoomDetails] = useState([{ adults: 2, children: 0 }])
   const [selectedFilters, setSelectedFilters] = useState({})
   const [showFilters, setShowFilters] = useState(false)
   const [showContactDialog, setShowContactDialog] = useState(false)

   const { mutate: createBooking, isPending } = useCreateHotelBooking({
      onSuccess: (data) => {
         toast.success(data.message || 'Hotel request submitted successfully! Our team will contact you soon.')
         setShowContactDialog(false)
         // Reset form
         setFromCity('')
         setToCity('')
         setDateRange({ from: null, to: null })
         setRoomDetails([{ adults: 2, children: 0 }])
         setSelectedFilters({})
      },
      onError: (error) => {
         toast.error(error.response?.data?.message || 'Failed to submit request. Please try again.')
      }
   })

   const handleSendRequest = () => {
      if (!toCity.trim()) {
         toast.error('Please select a destination (To City)')
         return
      }
      if (!dateRange.from || !dateRange.to) {
         toast.error('Please select start and end dates')
         return
      }
      setShowContactDialog(true)
   }

   const handleContactSubmit = (contactData) => {
      const payload = {
         fromCity: fromCity || undefined,
         destination: toCity,
         checkInDate: dateRange.from ? format(dateRange.from, 'yyyy-MM-dd') : null,
         checkOutDate: dateRange.to ? format(dateRange.to, 'yyyy-MM-dd') : null,
         roomDetails,
         hotelCategory: selectedFilters,
         guestPhone: contactData.guestPhone,
         guestEmail: contactData.guestEmail,
      }
      createBooking(payload)
   }

   const toggleFilter = (key) => {
      setSelectedFilters(prev => ({ ...prev, [key]: !prev[key] }))
   }

   const activeFilterCount = Object.values(selectedFilters).filter(Boolean).length

   return (
      <>
         <div className='bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-2xl shadow-2xl'>
            {/* Main horizontal bar */}
            <div className='grid grid-cols-1 md:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-white/20'>
               {/* From City */}
               <div className='p-4 md:p-5'>
                  <DestinationSelector
                     value={fromCity}
                     onChange={setFromCity}
                     label='From City'
                     placeholder='Enter city'
                     glass
                  />
               </div>

               {/* To City */}
               <div className='p-4 md:p-5'>
                  <DestinationSelector
                     value={toCity}
                     onChange={setToCity}
                     label='To City/Country/Category'
                     placeholder='Enter destination'
                     glass
                  />
               </div>

               {/* Departure Date */}
               <div className='p-4 md:p-5'>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button type='button' className='w-full text-left'>
                           <span className='text-xs font-semibold text-white/80 block mb-1'>
                              Departure Date <span className='text-white/50'>&#9662;</span>
                           </span>
                           <span className={cn('text-sm font-bold block', dateRange.from ? 'text-white' : 'text-white/40')}>
                              {dateRange.from ? format(dateRange.from, 'dd MMM yyyy') : 'Select Date'}
                           </span>
                        </button>
                     </PopoverTrigger>
                     <PopoverContent
                        className='w-auto p-0 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700'
                        align='start'
                     >
                        <Calendar
                           mode='single'
                           selected={dateRange.from}
                           onSelect={(date) =>
                              setDateRange((prev) => ({
                                 from: date,
                                 to: prev.to && date && prev.to < date ? null : prev.to,
                              }))
                           }
                           disabled={(date) => date < new Date()}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Return Date */}
               <div className='p-4 md:p-5'>
                  <Popover>
                     <PopoverTrigger asChild>
                        <button type='button' className='w-full text-left'>
                           <span className='text-xs font-semibold text-white/80 block mb-1'>
                              Return Date <span className='text-white/50'>&#9662;</span>
                           </span>
                           <span className={cn('text-sm font-bold block', dateRange.to ? 'text-white' : 'text-white/40')}>
                              {dateRange.to ? format(dateRange.to, 'dd MMM yyyy') : 'Select Date'}
                           </span>
                        </button>
                     </PopoverTrigger>
                     <PopoverContent
                        className='w-auto p-0 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700'
                        align='start'
                     >
                        <Calendar
                           mode='single'
                           selected={dateRange.to}
                           onSelect={(date) => setDateRange((prev) => ({ ...prev, to: date }))}
                           disabled={(date) => date < (dateRange.from || new Date())}
                           initialFocus
                        />
                     </PopoverContent>
                  </Popover>
               </div>

               {/* Rooms & Guests */}
               <div className='p-4 md:p-5'>
                  <RoomGuestSelector
                     value={roomDetails}
                     onChange={setRoomDetails}
                     glass
                  />
               </div>

               {/* Filters */}
               <div className='p-4 md:p-5'>
                  <Popover open={showFilters} onOpenChange={setShowFilters}>
                     <PopoverTrigger asChild>
                        <button type='button' className='w-full text-left'>
                           <span className='text-xs font-semibold text-white/80 block mb-1'>
                              Filters <span className='text-white/50'>&#9662;</span>
                           </span>
                           <span className='text-sm font-bold text-white block'>
                              {activeFilterCount > 0
                                 ? `${activeFilterCount} Filter${activeFilterCount > 1 ? 's' : ''} Applied`
                                 : 'Select Filters (Optional)'}
                           </span>
                        </button>
                     </PopoverTrigger>
                     <PopoverContent
                        className='w-56 bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 p-4'
                        align='end'
                     >
                        <p className='text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3'>Hotel Category</p>
                        <div className='space-y-1'>
                           {FILTER_OPTIONS.map((opt) => (
                              <label
                                 key={opt.key}
                                 className='flex items-center gap-2.5 cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-800 px-2 py-2 rounded-lg transition-colors'
                              >
                                 <input
                                    type='checkbox'
                                    checked={!!selectedFilters[opt.key]}
                                    onChange={() => toggleFilter(opt.key)}
                                    className='w-4 h-4 shrink-0 rounded border-neutral-300 text-blue-600 focus:ring-blue-500 cursor-pointer'
                                 />
                                 <span className='flex items-center gap-1.5 text-sm font-medium leading-none'>
                                    {opt.label}
                                    {opt.stars && (
                                       <span className='flex items-center gap-0.5 ml-0.5'>
                                          {Array.from({ length: opt.stars }).map((_, i) => (
                                             <Star key={i} className='w-3 h-3 fill-amber-400 text-amber-400' />
                                          ))}
                                       </span>
                                    )}
                                 </span>
                              </label>
                           ))}
                        </div>
                     </PopoverContent>
                  </Popover>
               </div>
            </div>

            {/* Send a Request button */}
            <div className='px-4 md:px-5 py-3 border-t border-white/15 flex justify-center'>
               <button
                  type='button'
                  onClick={handleSendRequest}
                  disabled={isPending}
                  className='px-10 py-2.5 bg-white hover:bg-white/90 text-neutral-900 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
               >
                  <Send className='w-5 h-5' />
                  {isPending ? 'Submitting...' : 'Send a Request'}
               </button>
            </div>
         </div>

         <ContactRequestDialog
            open={showContactDialog}
            onOpenChange={setShowContactDialog}
            onSubmit={handleContactSubmit}
            isPending={isPending}
            isAuthenticated={isAuthenticated}
            user={user}
         />
      </>
   )
}

export default PackageHotelRequest
