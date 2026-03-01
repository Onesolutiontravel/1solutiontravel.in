import React from 'react';
import { Check, Copy, X } from 'lucide-react';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const BookingSuccessDialog = ({ open, onClose, bookingReference, packageTitle }) => {
   const handleCopyReference = () => {
      navigator.clipboard.writeText(bookingReference);
      toast.success('Booking reference copied to clipboard!');
   };

   return (
      <Dialog open={open} onOpenChange={onClose}>
         <DialogContent className='sm:max-w-md'>
            <DialogHeader>
               <div className='flex justify-end'>
                  <button
                     onClick={onClose}
                     className='text-muted-foreground hover:text-foreground transition-colors'
                  >
                     <X className='w-5 h-5' />
                  </button>
               </div>
            </DialogHeader>

            <div className='flex flex-col items-center justify-center py-6 space-y-6'>
               {/* Success Icon */}
               <div className='w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center animate-in zoom-in duration-300'>
                  <Check className='w-10 h-10 text-green-600 dark:text-green-400' />
               </div>

               {/* Success Message */}
               <div className='text-center space-y-2'>
                  <h2 className='text-2xl font-bold text-green-600 dark:text-green-400'>
                     Booking Successful!
                  </h2>
                  <p className='text-muted-foreground text-sm'>
                     Your booking request has been submitted successfully.
                  </p>
                  {packageTitle && (
                     <p className='text-sm font-medium text-foreground pt-2'>
                        {packageTitle}
                     </p>
                  )}
               </div>

               {/* Booking Reference */}
               <div className='w-full space-y-2'>
                  <label className='text-xs font-medium text-muted-foreground'>
                     Booking Reference ID
                  </label>
                  <div className='flex items-center gap-2'>
                     <div className='flex-1 px-4 py-3 rounded-lg border-2 border-green-500/30 bg-green-50 dark:bg-green-950/20 backdrop-blur-sm'>
                        <p className='text-sm font-mono font-bold text-green-700 dark:text-green-400 text-center'>
                           {bookingReference}
                        </p>
                     </div>
                     <Button
                        type='button'
                        variant='outline'
                        size='icon'
                        onClick={handleCopyReference}
                        className='h-[50px] w-[50px] border-green-500/30 hover:bg-green-50 dark:hover:bg-green-950/20'
                     >
                        <Copy className='w-4 h-4 text-green-600 dark:text-green-400' />
                     </Button>
                  </div>
                  <p className='text-xs text-muted-foreground text-center'>
                     Please save this reference ID for future communication
                  </p>
               </div>

               {/* Information Message */}
               <div className='w-full bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4'>
                  <p className='text-xs text-blue-800 dark:text-blue-300 text-center leading-relaxed'>
                     We will contact you soon to confirm your booking details. You will receive a confirmation email shortly.
                  </p>
               </div>

               {/* Close Button */}
               <Button
                  onClick={onClose}
                  className='w-full bg-gradient-to-r from-primary to-primary/80 hover:shadow-lg'
               >
                  Close
               </Button>
            </div>
         </DialogContent>
      </Dialog>
   );
};

export default BookingSuccessDialog;
