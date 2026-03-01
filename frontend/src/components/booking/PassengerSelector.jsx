import React, { useState } from 'react'
import { Users, Minus, Plus } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'

const PassengerSelector = ({ value = { adults: 1, children: 0, seniors: 0 }, onChange }) => {
   const [isOpen, setIsOpen] = useState(false)

   const handleIncrement = (type) => {
      const newValue = { ...value, [type]: value[type] + 1 }
      onChange(newValue)
   }

   const handleDecrement = (type) => {
      if (value[type] > 0) {
         // Ensure at least 1 adult always
         if (type === 'adults' && value[type] === 1) return
         const newValue = { ...value, [type]: value[type] - 1 }
         onChange(newValue)
      }
   }

   const totalPassengers = value.adults + value.children + value.seniors

   const getDisplayText = () => {
      const parts = []
      if (value.adults > 0) parts.push(`${value.adults} Adult${value.adults > 1 ? 's' : ''}`)
      if (value.children > 0) parts.push(`${value.children} Child${value.children > 1 ? 'ren' : ''}`)
      if (value.seniors > 0) parts.push(`${value.seniors} Senior${value.seniors > 1 ? 's' : ''}`)

      return `${totalPassengers} Passenger${totalPassengers > 1 ? 's' : ''} (${parts.join(', ')})`
   }

   return (
      <Popover open={isOpen} onOpenChange={setIsOpen}>
         <PopoverTrigger asChild>
            <button
               type="button"
               className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between'
            >
               <span className="text-sm">{getDisplayText()}</span>
               <Users className="w-4 h-4 opacity-50" />
            </button>
         </PopoverTrigger>
         <PopoverContent className="w-80 bg-white dark:bg-neutral-900 dark:text-neutral-50 border-gray-200 dark:border-neutral-700 p-4">
            <div className="space-y-4">
               {/* Adults */}
               <div className="flex items-center justify-between">
                  <div>
                     <div className="font-medium dark:text-neutral-100">Adults</div>
                     <div className="text-sm text-neutral-600 dark:text-neutral-400">Age 18+</div>
                  </div>
                  <div className="flex items-center gap-3">
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecrement('adults')}
                        disabled={value.adults <= 1}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Minus className="h-4 w-4" />
                     </Button>
                     <span className="w-8 text-center font-medium">{value.adults}</span>
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleIncrement('adults')}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Plus className="h-4 w-4" />
                     </Button>
                  </div>
               </div>

               {/* Children */}
               <div className="flex items-center justify-between">
                  <div>
                     <div className="font-medium dark:text-neutral-100">Children</div>
                     <div className="text-sm text-neutral-600 dark:text-neutral-400">Age 2-17</div>
                  </div>
                  <div className="flex items-center gap-3">
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecrement('children')}
                        disabled={value.children <= 0}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Minus className="h-4 w-4" />
                     </Button>
                     <span className="w-8 text-center font-medium">{value.children}</span>
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleIncrement('children')}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Plus className="h-4 w-4" />
                     </Button>
                  </div>
               </div>

               {/* Senior Citizens */}
               <div className="flex items-center justify-between">
                  <div>
                     <div className="font-medium dark:text-neutral-100">Senior Citizens</div>
                     <div className="text-sm text-neutral-600 dark:text-neutral-400">Age 60+</div>
                  </div>
                  <div className="flex items-center gap-3">
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecrement('seniors')}
                        disabled={value.seniors <= 0}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Minus className="h-4 w-4" />
                     </Button>
                     <span className="w-8 text-center font-medium">{value.seniors}</span>
                     <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleIncrement('seniors')}
                        className="h-8 w-8 p-0 rounded-full"
                     >
                        <Plus className="h-4 w-4" />
                     </Button>
                  </div>
               </div>

               <Button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-full"
               >
                  Done
               </Button>
            </div>
         </PopoverContent>
      </Popover>
   )
}

export default PassengerSelector
