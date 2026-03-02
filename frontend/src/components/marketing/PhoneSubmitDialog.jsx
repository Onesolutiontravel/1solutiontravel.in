import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
} from '@/components/ui/dialog';
import PhoneNumberInput from './PhoneNumberInput';

/**
 * PhoneSubmitDialog - Standalone phone submission dialog
 * Shows automatically on mount, no localStorage tracking
 * @param {boolean} autoShow - Whether to show dialog automatically on mount (default: true)
 * @param {number} showDelay - Delay in milliseconds before showing dialog (default: 1000)
 * @param {string} campaignId - Campaign ID for tracking (default: 'packages_page_phone_submit')
 * @param {string} title - Dialog title
 * @param {string} description - Dialog description
 */
const PhoneSubmitDialog = ({
   autoShow = true,
   showDelay = 1000,
   campaignId = 'packages_page_phone_submit',
   title = 'Get Instant Travel Support',
   description = 'Share your phone number and let our travel experts help you plan your perfect journey.',
}) => {
   const [isOpen, setIsOpen] = useState(false);

   // Auto-show dialog after delay
   useEffect(() => {
      if (!autoShow) return;

      const timer = setTimeout(() => {
         setIsOpen(true);
      }, showDelay);

      return () => clearTimeout(timer);
   }, [autoShow, showDelay]);

   const handleClose = () => {
      setIsOpen(false);
   };

   const handlePhoneSubmit = async (phoneNumber) => {
      console.log('Phone submitted:', phoneNumber);
      // Dialog will auto-close after success message in PhoneNumberInput component
   };

   return (
      <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
         <DialogContent className="sm:max-w-md bg-green-50 dark:bg-neutral-950 border border-green-200 dark:border-green-900 shadow-xl">
            {/* Close Button */}
            <button
               onClick={handleClose}
               className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
               aria-label="Close dialog"
            >
               <X className="h-4 w-4" />
            </button>

            {/* Single Section Content */}
            <div className="space-y-6">
               <DialogHeader className="space-y-3">
                  <DialogTitle className="text-2xl font-bold text-foreground">
                     {title}
                  </DialogTitle>

                  <DialogDescription className="text-sm text-muted-foreground">
                     {description}
                  </DialogDescription>
               </DialogHeader>

               {/* Phone Number Input Component */}
               <PhoneNumberInput
                  onSubmit={handlePhoneSubmit}
                  campaignId={campaignId}
                  onClose={handleClose}
               />
            </div>
         </DialogContent>
      </Dialog>
   );
};

export default PhoneSubmitDialog;
