import React, { useState } from 'react';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from '@/components/ui/popover';
import { submitEnquiry } from '@/services/enquiry';
import { Loader2, CheckCircle2, CalendarIcon } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import './phoneInput.css';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const EnquiryForm = ({ open, onOpenChange }) => {
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const [success, setSuccess] = useState(false);
   const [phoneValue, setPhoneValue] = useState('');
   const [date, setDate] = useState();

   const [formData, setFormData] = useState({
      name: '',
      phone: '',
      email: '',
      destination: '',
      travelersCount: 1,
      message: '',
   });

   const handleInputChange = (e) => {
      const { name, value } = e.target;
      setFormData({
         ...formData,
         [name]: value,
      });
      if (error) setError('');
   };

   const handlePhoneChange = (value) => {
      setPhoneValue(value || '');
      // Extract just the numbers for backend storage
      const phoneNumber = value ? value.replace(/\D/g, '') : '';
      setFormData({
         ...formData,
         phone: phoneNumber,
      });
      if (error) setError('');
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');

      // Validation
      if (!formData.name.trim()) {
         setError('Name is required');
         return;
      }
      if (!formData.phone.trim()) {
         setError('Phone number is required');
         return;
      }
      if (!formData.email.trim()) {
         setError('Email is required');
         return;
      }
      if (!formData.destination.trim()) {
         setError('Destination is required');
         return;
      }
      if (!date) {
         setError('Travel date is required');
         return;
      }
      if (!formData.travelersCount || formData.travelersCount < 1) {
         setError('Number of travelers must be at least 1');
         return;
      }

      setLoading(true);

      try {
         const response = await submitEnquiry({
            ...formData,
            travelDate: date.toISOString(),
         });

         if (response.success) {
            setSuccess(true);
            // Reset form after 2 seconds and close dialog
            setTimeout(() => {
               setFormData({
                  name: '',
                  phone: '',
                  email: '',
                  destination: '',
                  travelersCount: 1,
                  message: '',
               });
               setPhoneValue('');
               setDate(undefined);
               setSuccess(false);
               onOpenChange(false);
            }, 2000);
         } else {
            setError(response.message || 'Failed to submit enquiry');
         }
      } catch (err) {
         console.error('Enquiry submission error:', err);
         const errorMessage = err.response?.data?.message || err.message || 'Failed to submit enquiry. Please try again.';
         setError(errorMessage);
      } finally {
         setLoading(false);
      }
   };

   const handleClose = () => {
      if (!loading) {
         onOpenChange(false);
         setError('');
         setSuccess(false);
      }
   };

   // Get today's date in YYYY-MM-DD format for min attribute
   const today = new Date().toISOString().split('T')[0];

   return (
      <Dialog open={open} onOpenChange={handleClose}>
         <DialogContent className="sm:max-w-2xl h-[90vh] max-h-[90vh] p-0 overflow-hidden gap-0 bg-white dark:bg-neutral-900">
            <div className="h-full w-full flex flex-col overflow-hidden">
               <DialogHeader className="px-8 pt-8 pb-6 border-b border-neutral-200 dark:border-neutral-800 flex-shrink-0 bg-neutral-50 dark:bg-neutral-900/50">
                  <DialogTitle className="text-2xl font-bold">
                     Enquire Now
                  </DialogTitle>
                  <DialogDescription className="text-base">
                     Fill in the details below and we'll help you plan your perfect trip!
                  </DialogDescription>
               </DialogHeader>

               <div className="flex-1 overflow-y-auto overflow-x-hidden px-8 py-6" style={{ WebkitOverflowScrolling: 'touch' }}>
                  {success ? (
                     <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <CheckCircle2 className="h-16 w-16 text-green-500" />
                        <h3 className="text-xl font-bold text-green-700">Success!</h3>
                        <p className="text-center text-muted-foreground">
                           Your enquiry has been submitted successfully. We'll contact you soon!
                        </p>
                     </div>
                  ) : (
                     <div className="min-h-full flex items-center">
                        <form onSubmit={handleSubmit} className="space-y-5 w-full py-4">
                           {/* Error Message */}
                           {error && (
                              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                                 {error}
                              </div>
                           )}

                           {/* Name */}
                           <div className="space-y-2">
                              <Label htmlFor="name">
                                 Full Name <span className="text-red-500">*</span>
                              </Label>
                              <input
                                 id="name"
                                 name="name"
                                 type="text"
                                 required
                                 placeholder="Enter your full name"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.name}
                                 onChange={handleInputChange}
                              />
                           </div>

                           {/* Phone */}
                           <div className="space-y-2">
                              <Label htmlFor="phone">
                                 Phone Number <span className="text-red-500">*</span>
                              </Label>
                              <div className="w-full border border-neutral-300 dark:border-neutral-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary">
                                 <PhoneInput
                                    international
                                    defaultCountry="IN"
                                    value={phoneValue}
                                    onChange={handlePhoneChange}
                                    placeholder="Enter phone number"
                                    className="phone-input-custom"
                                    numberInputProps={{
                                       className: 'PhoneInputInput',
                                    }}
                                 />
                              </div>
                           </div>

                           {/* Email */}
                           <div className="space-y-2">
                              <Label htmlFor="email">
                                 Email <span className="text-red-500">*</span>
                              </Label>
                              <input
                                 id="email"
                                 name="email"
                                 type="email"
                                 required
                                 placeholder="your@email.com"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.email}
                                 onChange={handleInputChange}
                              />
                           </div>

                           {/* Destination */}
                           <div className="space-y-2">
                              <Label htmlFor="destination">
                                 Destination <span className="text-red-500">*</span>
                              </Label>
                              <input
                                 id="destination"
                                 name="destination"
                                 type="text"
                                 required
                                 placeholder="e.g., Darjeeling, Sikkim"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.destination}
                                 onChange={handleInputChange}
                              />
                           </div>

                           {/* Travel Date & Travelers Count */}
                           <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                 <Label htmlFor="travelDate">
                                    Travel Date <span className="text-red-500">*</span>
                                 </Label>
                                 <Popover modal={true}>
                                    <PopoverTrigger asChild>
                                       <Button
                                          variant="outline"
                                          className={cn(
                                             "w-full justify-start text-left font-normal h-[46px]",
                                             !date && "text-muted-foreground"
                                          )}
                                       >
                                          <CalendarIcon className="mr-2 h-4 w-4" />
                                          {date ? format(date, "PPP") : "Pick a date"}
                                       </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0 z-[100000]" align="start">
                                       <Calendar
                                          mode="single"
                                          selected={date}
                                          onSelect={setDate}
                                          disabled={(date) => date < new Date()}
                                          initialFocus
                                       />
                                    </PopoverContent>
                                 </Popover>
                              </div>

                              <div className="space-y-2">
                                 <Label htmlFor="travelersCount">
                                    Travelers <span className="text-red-500">*</span>
                                 </Label>
                                 <input
                                    id="travelersCount"
                                    name="travelersCount"
                                    type="number"
                                    required
                                    min="1"
                                    max="100"
                                    placeholder="1"
                                    className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                    value={formData.travelersCount}
                                    onChange={handleInputChange}
                                 />
                              </div>
                           </div>

                           {/* Message */}
                           <div className="space-y-2">
                              <Label htmlFor="message">Additional Message (Optional)</Label>
                              <textarea
                                 id="message"
                                 name="message"
                                 rows="3"
                                 placeholder="Any specific requirements or questions..."
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary resize-none bg-white dark:bg-neutral-800"
                                 value={formData.message}
                                 onChange={handleInputChange}
                                 maxLength={2000}
                              />
                           </div>

                           {/* Submit Buttons */}
                           <div className="pt-4 flex gap-3">
                              <Button
                                 type="button"
                                 variant="outline"
                                 className="flex-1 h-11"
                                 onClick={handleClose}
                                 disabled={loading}
                              >
                                 Cancel
                              </Button>
                              <Button type="submit" className="flex-1 h-11" disabled={loading}>
                                 {loading ? (
                                    <>
                                       <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                       Submitting...
                                    </>
                                 ) : (
                                    'Submit Enquiry'
                                 )}
                              </Button>
                           </div>
                        </form>
                     </div>
                  )}
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
};

export default EnquiryForm;
