import React, { useState, useRef, useEffect } from 'react'
import { MapPin, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const POPULAR_DESTINATIONS = [
   { name: 'Kashmir', region: 'India' },
   { name: 'Ladakh', region: 'India' },
   { name: 'Uttarakhand', region: 'India' },
   { name: 'Goa', region: 'India' },
   { name: 'Sikkim', region: 'India' },
   { name: 'Darjeeling', region: 'India' },
   { name: 'Dooars', region: 'India' },
   { name: 'Meghalaya', region: 'India' },
   { name: 'Bhutan', region: 'South Asia' },
   { name: 'Nepal', region: 'South Asia' },
   { name: 'Thailand', region: 'Southeast Asia' },
   { name: 'Philippines', region: 'Southeast Asia' },
   { name: 'Vietnam', region: 'Southeast Asia' },
   { name: 'Dubai', region: 'Middle East' },
]

const ACCENT_COLORS = {
   blue: { row: 'hover:bg-blue-50 dark:hover:bg-blue-950/30', icon: 'group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50 group-hover:text-blue-500', text: 'group-hover:text-blue-700 dark:group-hover:text-blue-400' },
   rose: { row: 'hover:bg-rose-50 dark:hover:bg-rose-950/30', icon: 'group-hover:bg-rose-100 dark:group-hover:bg-rose-900/50 group-hover:text-rose-500', text: 'group-hover:text-rose-700 dark:group-hover:text-rose-400' },
   purple: { row: 'hover:bg-purple-50 dark:hover:bg-purple-950/30', icon: 'group-hover:bg-purple-100 dark:group-hover:bg-purple-900/50 group-hover:text-purple-500', text: 'group-hover:text-purple-700 dark:group-hover:text-purple-400' },
   green: { row: 'hover:bg-green-50 dark:hover:bg-green-950/30', icon: 'group-hover:bg-green-100 dark:group-hover:bg-green-900/50 group-hover:text-green-500', text: 'group-hover:text-green-700 dark:group-hover:text-green-400' },
   orange: { row: 'hover:bg-orange-50 dark:hover:bg-orange-950/30', icon: 'group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50 group-hover:text-orange-500', text: 'group-hover:text-orange-700 dark:group-hover:text-orange-400' },
}

const DestinationSelector = ({ value, onChange, label = 'Destination', placeholder = 'Enter city or destination', className, glass = false, accentColor = 'blue' }) => {
   const accent = ACCENT_COLORS[accentColor] ?? ACCENT_COLORS.blue
   const [isOpen, setIsOpen] = useState(false)
   const [inputValue, setInputValue] = useState(value || '')
   const wrapperRef = useRef(null)
   const inputRef = useRef(null)
   const listRef = useRef(null)

   useEffect(() => {
      setInputValue(value || '')
   }, [value])

   // Close on outside click
   useEffect(() => {
      const handler = (e) => {
         if (wrapperRef.current && !wrapperRef.current.contains(e.target)) setIsOpen(false)
      }
      document.addEventListener('mousedown', handler)
      return () => document.removeEventListener('mousedown', handler)
   }, [])

   // Escape key to close
   useEffect(() => {
      const handler = (e) => { if (e.key === 'Escape') setIsOpen(false) }
      if (isOpen) document.addEventListener('keydown', handler)
      return () => document.removeEventListener('keydown', handler)
   }, [isOpen])

   const filtered = inputValue.trim()
      ? POPULAR_DESTINATIONS.filter(d =>
         d.name.toLowerCase().includes(inputValue.toLowerCase()) ||
         d.region.toLowerCase().includes(inputValue.toLowerCase())
      )
      : POPULAR_DESTINATIONS

   const handleSelect = (dest) => {
      setInputValue(dest.name)
      onChange(dest.name)
      setIsOpen(false)
   }

   const handleInputChange = (e) => {
      const val = e.target.value
      setInputValue(val)
      onChange(val)
      if (!isOpen) setIsOpen(true)
   }

   const handleClear = (e) => {
      e.stopPropagation()
      setInputValue('')
      onChange('')
      inputRef.current?.focus()
      setIsOpen(true)
   }

   return (
      <div ref={wrapperRef} className={cn('relative', className)}>
         {label && (
            <label className={cn('text-xs font-semibold mb-1 flex items-center gap-1', glass ? 'text-white/80' : 'text-neutral-500 dark:text-neutral-300')}>
               {label} <span className={glass ? 'text-white/50' : 'text-neutral-400'}>&#9662;</span>
            </label>
         )}
         <div className='relative flex items-center gap-1'>
            <input
               ref={inputRef}
               type='text'
               value={inputValue}
               onChange={handleInputChange}
               onFocus={() => setIsOpen(true)}
               placeholder={placeholder}
               className={cn(
                  'w-full text-sm font-bold bg-transparent border-none outline-none placeholder:font-normal placeholder:text-sm',
                  glass ? 'text-white placeholder:text-white/40' : 'text-neutral-900 dark:text-white placeholder:text-neutral-400'
               )}
            />
            {inputValue && (
               <button
                  type='button'
                  onClick={handleClear}
                  className={cn(
                     'flex-shrink-0 p-0.5 rounded-full transition-colors',
                     glass
                        ? 'text-white/50 hover:text-white hover:bg-white/10'
                        : 'text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                  )}
               >
                  <X className='w-3.5 h-3.5' />
               </button>
            )}
         </div>

         {isOpen && (
            <div className='absolute top-full left-0 mt-2 w-64 bg-white dark:bg-neutral-900 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-700 z-[100] animate-in fade-in-0 zoom-in-95 slide-in-from-top-2 duration-150'>
               {/* Header */}
               <div className='px-3 pt-3 pb-1'>
                  <p className='text-[10px] font-bold text-neutral-400 uppercase tracking-widest'>
                     {inputValue.trim() ? 'Matching Destinations' : 'Popular Destinations'}
                  </p>
               </div>

               {/* Flat scrollable list */}
               <div className='relative'>
                  <div
                     ref={listRef}
                     className={cn(
                        'px-2 pb-2 max-h-56 overflow-y-auto',
                        '[&::-webkit-scrollbar]:w-1.5',
                        '[&::-webkit-scrollbar-track]:bg-transparent',
                        '[&::-webkit-scrollbar-thumb]:rounded-full',
                        '[&::-webkit-scrollbar-thumb]:bg-neutral-200',
                        'dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700',
                        '[&::-webkit-scrollbar-thumb:hover]:bg-neutral-300',
                        'dark:[&::-webkit-scrollbar-thumb:hover]:bg-neutral-600'
                     )}
                  >
                     {filtered.length > 0 ? (
                        filtered.map((dest) => (
                           <button
                              key={dest.name}
                              type='button'
                              onClick={() => handleSelect(dest)}
                              className={cn('w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors text-left group', accent.row)}
                           >
                              <div className={cn('w-7 h-7 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 transition-colors', accent.icon)}>
                                 <MapPin className='w-3.5 h-3.5 text-neutral-400 transition-colors' />
                              </div>
                              <span className={cn('flex-1 min-w-0 font-semibold text-sm text-neutral-900 dark:text-white transition-colors truncate', accent.text)}>
                                 {dest.name}
                              </span>
                              <span className='flex-shrink-0 text-[11px] text-neutral-400 font-normal ml-1'>
                                 {dest.region}
                              </span>
                           </button>
                        ))
                     ) : (
                        <div className='px-3 py-5 text-center'>
                           <MapPin className='w-8 h-8 text-neutral-200 dark:text-neutral-700 mx-auto mb-1.5' />
                           <p className='text-sm font-medium text-neutral-400'>No matching destinations</p>
                           <p className='text-xs text-neutral-300 dark:text-neutral-600 mt-0.5'>Try a different city or region</p>
                        </div>
                     )}
                  </div>

                  {/* Bottom fade gradient */}
                  {filtered.length > 5 && (
                     <div className='absolute bottom-0 inset-x-0 h-7 bg-gradient-to-t from-white dark:from-neutral-900 to-transparent pointer-events-none rounded-b-xl' />
                  )}
               </div>
            </div>
         )}
      </div>
   )
}

export default DestinationSelector
