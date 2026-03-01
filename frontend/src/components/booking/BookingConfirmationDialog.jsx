import React, { useState, useEffect } from 'react';
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Loader2, User, Mail, Phone, Calendar, Users } from 'lucide-react';
import { format } from 'date-fns';

/**
 * BookingConfirmationDialog - Dialog for confirming package booking
 * Shows user details (auto-filled or manual entry) before submitting
 * 
 * @param {boolean} open - Controls dialog visibility
 * @param {function} onClose - Callback when dialog closes
 * @param {object} bookingData - Pre-filled booking data (packageId, passengers, travelDate)
 * @param {object} user - Logged in user data (null if guest)
 * @param {function} onConfirm - Callback with complete booking data
 * @param {boolean} isSubmitting - Loading state during submission
 */
const BookingConfirmationDialog = ({
   open,
   onClose,
   bookingData = {},
   user = null,
   onConfirm,
   isSubmitting = false
}) => {
   const isLoggedIn = !!user;

   // Form state for user details
   const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
   });

   const [errors, setErrors] = useState({});

   // Auto-fill form with user data when dialog opens
   useEffect(() => {
      if (open) {
         if (isLoggedIn) {
            setFormData({
               name: user.name || '',
               email: user.email || '',
               phone: user.phone || '',
            });
         } else {
            // Reset for guest users
            setFormData({
               name: '',
               email: '',
               phone: '',
            });
         }
         setErrors({});
      }
   }, [open, user, isLoggedIn]);

   // Handle input change
   const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData(prev => ({
         ...prev,
         [name]: value
      }));
      // Clear error for this field
      if (errors[name]) {
         setErrors(prev => ({
            ...prev,
            [name]: ''
         }));
      }
   };

   // Validate form
   const validateForm = () => {
      const newErrors = {};

      if (!formData.name || formData.name.trim().length < 2) {
         newErrors.name = 'Name must be at least 2 characters';
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!formData.email || !emailRegex.test(formData.email)) {
         newErrors.email = 'Please enter a valid email address';
      }

      const phoneRegex = /^[0-9]{10,15}$/;
      if (!formData.phone || !phoneRegex.test(formData.phone)) {
         newErrors.phone = 'Please enter a valid phone number (10-15 digits)';
      }

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
   };

   // Handle form submission
   const handleSubmit = (e) => {
      e.preventDefault();

      if (!validateForm()) {
         return;
      }

      // Combine booking data with user details
      const completeBookingData = {
         ...bookingData,
         name: formData.name.trim(),
         email: formData.email.trim(),
         phone: formData.phone.trim(),
      };

      onConfirm(completeBookingData);
   };

   // Calculate total travelers
   const totalTravelers = bookingData.passengers
      ? (bookingData.passengers.adults || 0) +
      (bookingData.passengers.children || 0) +
      (bookingData.passengers.seniors || 0)
      : 0;

   return (
      <Dialog open={open} onOpenChange={onClose}>
         <DialogContent className="max-w-md">
            <DialogHeader>
               <DialogTitle className="text-xl font-bold">
                  Confirm Your Booking
               </DialogTitle>
               <DialogDescription>
                  Please review and confirm your booking details
               </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
               {/* Booking Summary */}
               <div className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-4 space-y-2">
                  <h3 className="font-semibold text-sm mb-2">Booking Summary</h3>

                  {bookingData.travelDate && (
                     <div className="flex items-center gap-2 text-sm">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Travel Date:</span>
                        <span className="font-medium">
                           {format(new Date(bookingData.travelDate), 'PPP')}
                        </span>
                     </div>
                  )}

                  {totalTravelers > 0 && (
                     <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">Travelers:</span>
                        <span className="font-medium">
                           {bookingData.passengers.adults} Adult(s)
                           {bookingData.passengers.children > 0 && `, ${bookingData.passengers.children} Child(ren)`}
                           {bookingData.passengers.seniors > 0 && `, ${bookingData.passengers.seniors} Senior(s)`}
                        </span>
                     </div>
                  )}
               </div>

               {/* User Details Form */}
               <div className="space-y-3">
                  <h3 className="font-semibold text-sm">
                     {isLoggedIn ? 'Your Details' : 'Enter Your Details'}
                  </h3>

                  {/* Name */}
                  <div className="space-y-1.5">
                     <Label htmlFor="name" className="text-sm">
                        Full Name <span className="text-red-500">*</span>
                     </Label>
                     <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                           id="name"
                           name="name"
                           type="text"
                           placeholder="Enter your full name"
                           value={formData.name}
                           onChange={handleChange}
                           disabled={isLoggedIn || isSubmitting}
                           className={`pl-10 ${errors.name ? 'border-red-500' : ''}`}
                        />
                     </div>
                     {errors.name && (
                        <p className="text-xs text-red-500">{errors.name}</p>
                     )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                     <Label htmlFor="email" className="text-sm">
                        Email Address <span className="text-red-500">*</span>
                     </Label>
                     <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                           id="email"
                           name="email"
                           type="email"
                           placeholder="your.email@example.com"
                           value={formData.email}
                           onChange={handleChange}
                           disabled={isLoggedIn || isSubmitting}
                           className={`pl-10 ${errors.email ? 'border-red-500' : ''}`}
                        />
                     </div>
                     {errors.email && (
                        <p className="text-xs text-red-500">{errors.email}</p>
                     )}
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                     <Label htmlFor="phone" className="text-sm">
                        Phone Number <span className="text-red-500">*</span>
                     </Label>
                     <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                           id="phone"
                           name="phone"
                           type="tel"
                           placeholder="10-15 digit phone number"
                           value={formData.phone}
                           onChange={handleChange}
                           disabled={isLoggedIn || isSubmitting}
                           className={`pl-10 ${errors.phone ? 'border-red-500' : ''}`}
                        />
                     </div>
                     {errors.phone && (
                        <p className="text-xs text-red-500">{errors.phone}</p>
                     )}
                  </div>

                  {isLoggedIn && (
                     <p className="text-xs text-muted-foreground">
                        Details auto-filled from your account
                     </p>
                  )}
               </div>

               {/* Action Buttons */}
               <div className="flex gap-3 pt-4">
                  <Button
                     type="submit"
                     disabled={isSubmitting}
                     className="flex-1"
                  >
                     {isSubmitting ? (
                        <>
                           <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                           Submitting...
                        </>
                     ) : (
                        'Confirm Booking'
                     )}
                  </Button>
               </div>
            </form>
         </DialogContent>
      </Dialog>
   );
};

export default BookingConfirmationDialog;
