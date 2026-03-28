import React, { useState, useEffect } from 'react'
import { Phone, Mail, AlertCircle, CheckCircle2, User } from 'lucide-react'
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
   DialogFooter,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

const ContactRequestDialog = ({ open, onOpenChange, onSubmit, isPending = false, isAuthenticated = false, user = null }) => {
   const [phone, setPhone] = useState('')
   const [email, setEmail] = useState('')
   const [errors, setErrors] = useState({})

   // Pre-fill when authenticated and dialog opens
   useEffect(() => {
      if (open && isAuthenticated && user) {
         setPhone(user.phone || '')
         setEmail(user.email || '')
      }
      if (!open) {
         setPhone('')
         setEmail('')
         setErrors({})
      }
   }, [open, isAuthenticated, user])

   const validate = () => {
      const newErrors = {}
      if (!phone.trim()) {
         newErrors.phone = 'Phone number is required'
      } else if (!/^[0-9+\-\s()]{7,20}$/.test(phone.trim())) {
         newErrors.phone = 'Please enter a valid phone number'
      }
      if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
         newErrors.email = 'Please enter a valid email'
      }
      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
   }

   const handleSubmit = () => {
      if (isAuthenticated && user) {
         // Use profile data; only validate phone if it wasn't on profile
         const resolvedPhone = user.phone || phone.trim()
         if (!resolvedPhone) {
            setErrors({ phone: 'Phone number is required' })
            return
         }
         onSubmit({
            guestPhone: resolvedPhone,
            guestEmail: user.email || undefined,
         })
         return
      }
      if (!validate()) return
      onSubmit({
         guestPhone: phone.trim(),
         guestEmail: email.trim() || undefined,
      })
   }

   const handleClose = (val) => {
      onOpenChange(val)
   }

   return (
      <Dialog open={open} onOpenChange={handleClose}>
         <DialogContent className='max-w-md'>
            <DialogHeader>
               <DialogTitle className='text-xl font-bold'>Complete Your Request</DialogTitle>
               <DialogDescription>
                  {isAuthenticated
                     ? 'Review your contact details and confirm the request.'
                     : 'Provide your contact details so our travel experts can reach you with the best hotel deals.'}
               </DialogDescription>
            </DialogHeader>

            <div className='space-y-4 py-4'>
               <div className='bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg flex items-start gap-2'>
                  <AlertCircle className='w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0' />
                  <p className='text-sm text-blue-800 dark:text-blue-200'>
                     Our team will contact you within 24 hours with personalized hotel options.
                  </p>
               </div>

               {isAuthenticated && user ? (
                  /* Logged-in: show read-only filled card */
                  <div className='bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl p-4 space-y-2.5'>
                     <div className='flex items-center gap-2 mb-1'>
                        <CheckCircle2 className='w-4 h-4 text-green-600' />
                        <span className='text-sm font-semibold text-green-700 dark:text-green-400'>Logged in as</span>
                     </div>
                     <div className='flex items-center gap-3'>
                        <User className='w-4 h-4 text-neutral-500 flex-shrink-0' />
                        <span className='text-sm font-medium'>{user.name}</span>
                     </div>
                     {user.email && (
                        <div className='flex items-center gap-3'>
                           <Mail className='w-4 h-4 text-neutral-500 flex-shrink-0' />
                           <span className='text-sm'>{user.email}</span>
                        </div>
                     )}
                     {user.phone && (
                        <div className='flex items-center gap-3'>
                           <Phone className='w-4 h-4 text-neutral-500 flex-shrink-0' />
                           <span className='text-sm'>{user.phone}</span>
                        </div>
                     )}
                     {!user.phone && (
                        <div>
                           <Label htmlFor='req-phone' className='flex items-center gap-2'>
                              <Phone className='w-4 h-4' />
                              Phone Number <span className='text-red-500'>*</span>
                           </Label>
                           <input
                              id='req-phone'
                              type='tel'
                              placeholder='Add a phone number'
                              value={phone}
                              onChange={(e) => {
                                 setPhone(e.target.value)
                                 setErrors((prev) => ({ ...prev, phone: '' }))
                              }}
                              className={cn(
                                 'w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800',
                                 errors.phone ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
                              )}
                           />
                           {errors.phone && <p className='text-sm text-red-600 mt-1'>{errors.phone}</p>}
                        </div>
                     )}
                  </div>
               ) : (
                  /* Guest: show full form */
                  <>
                     <div>
                        <Label htmlFor='req-phone' className='flex items-center gap-2'>
                           <Phone className='w-4 h-4' />
                           Phone Number <span className='text-red-500'>*</span>
                        </Label>
                        <input
                           id='req-phone'
                           type='tel'
                           placeholder='Enter your phone number'
                           value={phone}
                           onChange={(e) => {
                              setPhone(e.target.value)
                              setErrors((prev) => ({ ...prev, phone: '' }))
                           }}
                           className={cn(
                              'w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800',
                              errors.phone ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
                           )}
                        />
                        {errors.phone && <p className='text-sm text-red-600 mt-1'>{errors.phone}</p>}
                     </div>

                     <div>
                        <Label htmlFor='req-email' className='flex items-center gap-2'>
                           <Mail className='w-4 h-4' />
                           Email Address <span className='text-neutral-400 text-xs'>(optional)</span>
                        </Label>
                        <input
                           id='req-email'
                           type='email'
                           placeholder='Enter your email (optional)'
                           value={email}
                           onChange={(e) => {
                              setEmail(e.target.value)
                              setErrors((prev) => ({ ...prev, email: '' }))
                           }}
                           className={cn(
                              'w-full mt-1.5 px-4 py-2.5 rounded-lg border bg-white dark:bg-neutral-800',
                              errors.email ? 'border-red-500' : 'border-neutral-300 dark:border-neutral-700'
                           )}
                        />
                        {errors.email && <p className='text-sm text-red-600 mt-1'>{errors.email}</p>}
                     </div>
                  </>
               )}
            </div>

            <DialogFooter className='gap-2'>
               <button
                  type='button'
                  onClick={() => handleClose(false)}
                  disabled={isPending}
                  className='px-6 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors disabled:opacity-50'
               >
                  Cancel
               </button>
               <button
                  type='button'
                  onClick={handleSubmit}
                  disabled={isPending}
                  className='px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
               >
                  {isPending ? 'Submitting...' : isAuthenticated ? 'Confirm & Send' : 'Submit Request'}
               </button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   )
}

export default ContactRequestDialog
