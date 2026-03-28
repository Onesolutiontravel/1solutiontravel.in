import React, { useState } from 'react'
import { Users, Minus, Plus, Trash2 } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const MAX_GUESTS_PER_ROOM = 4
const MAX_ADULTS_PER_ROOM = 3

const RoomGuestSelector = ({ value = [{ adults: 2, children: 0 }], onChange, className, glass = false }) => {
   const [isOpen, setIsOpen] = useState(false)

   const rooms = Array.isArray(value) && value.length > 0 ? value : [{ adults: 2, children: 0 }]

   const totalRooms = rooms.length
   const totalGuests = rooms.reduce((sum, r) => sum + (r.adults || 0) + (r.children || 0), 0)

   const updateRoom = (index, field, delta) => {
      const updated = rooms.map((room, i) => {
         if (i !== index) return room
         const newVal = (room[field] || 0) + delta
         const otherField = field === 'adults' ? 'children' : 'adults'
         const otherVal = room[otherField] || 0

         // Enforce limits
         if (field === 'adults') {
            if (newVal < 1 || newVal > MAX_ADULTS_PER_ROOM) return room
            if (newVal + otherVal > MAX_GUESTS_PER_ROOM) return room
         } else {
            if (newVal < 0) return room
            if (newVal + otherVal > MAX_GUESTS_PER_ROOM) return room
         }

         return { ...room, [field]: newVal }
      })
      onChange(updated)
   }

   const addRoom = () => {
      onChange([...rooms, { adults: 2, children: 0 }])
   }

   const removeRoom = (index) => {
      if (rooms.length <= 1) return
      onChange(rooms.filter((_, i) => i !== index))
   }

   const displayText = `${totalRooms} Room${totalRooms > 1 ? 's' : ''}, ${totalGuests} Guest${totalGuests > 1 ? 's' : ''}`

   return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
         <PopoverTrigger asChild>
            <button
               type='button'
               className={cn(
                  'w-full text-left',
                  className
               )}
            >
               <span className={cn('text-xs font-semibold block mb-1', glass ? 'text-white/80' : 'text-neutral-500 dark:text-neutral-300')}>
                  Rooms & Guests <span className={glass ? 'text-white/50' : 'text-neutral-400'}>&#9662;</span>
               </span>
               <span className={cn('text-sm font-bold block', glass ? 'text-white' : 'text-neutral-900 dark:text-white')}>{displayText}</span>
            </button>
         </PopoverTrigger>
         <PopoverContent
            className='w-96 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 p-0 shadow-2xl rounded-xl'
            align='start'
         >
            {/* Info banner */}
            <div className='bg-amber-50 dark:bg-amber-950/30 px-4 py-3 border-b border-neutral-200 dark:border-neutral-700 rounded-t-xl'>
               <p className='text-sm text-amber-700 dark:text-amber-300 font-medium text-center'>
                  Total {MAX_GUESTS_PER_ROOM} guests (Max. {MAX_ADULTS_PER_ROOM} adults) allowed in a room
               </p>
            </div>

            <div className='p-4 space-y-4 max-h-80 overflow-y-auto'>
               {rooms.map((room, index) => (
                  <div key={index} className='space-y-3'>
                     <div className='flex items-center justify-between'>
                        <h4 className='text-xs font-bold uppercase tracking-wider text-neutral-500'>
                           Room {index + 1}
                        </h4>
                        {rooms.length > 1 && (
                           <button
                              type='button'
                              onClick={() => removeRoom(index)}
                              className='text-red-500 hover:text-red-600 p-1 rounded transition-colors'
                           >
                              <Trash2 className='w-4 h-4' />
                           </button>
                        )}
                     </div>

                     <div className='flex items-center justify-between'>
                        <div>
                           <p className='font-semibold text-sm text-neutral-900 dark:text-white'>Adults</p>
                           <p className='text-xs text-neutral-500'>Above 12 Years</p>
                        </div>
                        <div className='flex items-center gap-3'>
                           <Button
                              type='button'
                              variant='outline'
                              size='sm'
                              onClick={() => updateRoom(index, 'adults', -1)}
                              disabled={room.adults <= 1}
                              className='h-8 w-8 p-0 rounded-full'
                           >
                              <Minus className='h-4 w-4' />
                           </Button>
                           <span className='w-8 text-center font-bold text-lg'>
                              {String(room.adults).padStart(2, '0')}
                           </span>
                           <Button
                              type='button'
                              variant='outline'
                              size='sm'
                              onClick={() => updateRoom(index, 'adults', 1)}
                              disabled={room.adults >= MAX_ADULTS_PER_ROOM || room.adults + room.children >= MAX_GUESTS_PER_ROOM}
                              className='h-8 w-8 p-0 rounded-full'
                           >
                              <Plus className='h-4 w-4' />
                           </Button>
                        </div>
                     </div>

                     <div className='flex items-center justify-between'>
                        <div>
                           <p className='font-semibold text-sm text-neutral-900 dark:text-white'>Children</p>
                           <p className='text-xs text-neutral-500'>Below 12 Years</p>
                        </div>
                        <div className='flex items-center gap-3'>
                           <Button
                              type='button'
                              variant='outline'
                              size='sm'
                              onClick={() => updateRoom(index, 'children', -1)}
                              disabled={room.children <= 0}
                              className='h-8 w-8 p-0 rounded-full'
                           >
                              <Minus className='h-4 w-4' />
                           </Button>
                           <span className='w-8 text-center font-bold text-lg'>
                              {String(room.children).padStart(2, '0')}
                           </span>
                           <Button
                              type='button'
                              variant='outline'
                              size='sm'
                              onClick={() => updateRoom(index, 'children', 1)}
                              disabled={room.adults + room.children >= MAX_GUESTS_PER_ROOM}
                              className='h-8 w-8 p-0 rounded-full'
                           >
                              <Plus className='h-4 w-4' />
                           </Button>
                        </div>
                     </div>

                     {index < rooms.length - 1 && (
                        <div className='border-b border-neutral-200 dark:border-neutral-700' />
                     )}
                  </div>
               ))}
            </div>

            {/* Bottom actions */}
            <div className='flex items-center justify-between gap-3 p-4 border-t border-neutral-200 dark:border-neutral-700'>
               <Button
                  type='button'
                  variant='outline'
                  size='sm'
                  onClick={addRoom}
                  className='text-xs font-bold uppercase tracking-wide'
               >
                  Add Another Room +
               </Button>
               <Button
                  type='button'
                  size='sm'
                  onClick={() => setIsOpen(false)}
                  className='bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold px-6'
               >
                  Apply
               </Button>
            </div>
         </PopoverContent>
      </Popover>
   )
}

export default RoomGuestSelector
