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
import { submitTripRequest } from '@/services/trip';
import { Loader2, CheckCircle2 } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import './phoneInput.css';

const PlanTripForm = ({ open, onOpenChange }) => {
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const [success, setSuccess] = useState(false);
   const [phoneValue, setPhoneValue] = useState('');

   const [formData, setFormData] = useState({
      email: '',
      phone: '',
      destination: '',
      name: '',
      description: '',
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
      if (!formData.email.trim()) {
         setError('Email is required');
         return;
      }
      if (!formData.phone.trim()) {
         setError('Phone number is required');
         return;
      }
      if (!formData.destination.trim()) {
         setError('Destination is required');
         return;
      }
      if (!formData.name.trim()) {
         setError('Name is required');
         return;
      }
      if (!formData.description.trim()) {
         setError('Description is required');
         return;
      }
      if (formData.description.trim().length < 10) {
         setError('Description must be at least 10 characters long');
         return;
      }

      setLoading(true);

      try {
         const response = await submitTripRequest(formData);

         if (response.success) {
            setSuccess(true);
            // Reset form after 2 seconds and close dialog
            setTimeout(() => {
               setFormData({
                  email: '',
                  phone: '',
                  destination: '',
                  name: '',
                  description: '',
               });
               setPhoneValue('');
               setSuccess(false);
               onOpenChange(false);
            }, 2000);
         } else {
            setError(response.message || 'Failed to submit trip request');
         }
      } catch (err) {
         console.error('Trip request error:', err);
         const errorMessage = err.response?.data?.message || err.message || 'Failed to submit request. Please try again.';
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

   return (
      <Dialog open={open} onOpenChange={handleClose}>
         <DialogContent className="sm:max-w-2xl h-[90vh] max-h-[90vh] p-0 overflow-hidden gap-0 bg-green-50 dark:bg-neutral-950 border border-green-200 dark:border-green-900 shadow-xl">
            <div className="h-full w-full flex flex-col overflow-hidden">
               <DialogHeader className="px-8 pt-8 pb-6 border-b border-green-200 dark:border-green-900 flex-shrink-0 bg-green-100 dark:bg-green-950">
                  <DialogTitle className="text-2xl font-bold">
                     Plan Your Trip
                  </DialogTitle>
                  <DialogDescription className="text-base">
                     Tell us where you want to go and we'll help you plan the perfect trip!
                  </DialogDescription>
               </DialogHeader>

               <div className="flex-1 overflow-y-auto overflow-x-hidden px-8 py-6" style={{ WebkitOverflowScrolling: 'touch' }}>
                  {success ? (
                     <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <CheckCircle2 className="h-16 w-16 text-green-500" />
                        <h3 className="text-xl font-bold text-green-700">Success!</h3>
                        <p className="text-center text-muted-foreground">
                           Your trip request has been submitted successfully. We'll contact you soon!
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
                                 Your Name <span className="text-red-500">*</span>
                              </Label>
                              <input
                                 id="name"
                                 name="name"
                                 type="text"
                                 required
                                 placeholder="e.g., John Doe"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.name}
                                 onChange={handleInputChange}
                              />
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

                           {/* Destination */}
                           <div className="space-y-2">
                              <Label htmlFor="destination">
                                 Where do you want to go? <span className="text-red-500">*</span>
                              </Label>
                              <input
                                 id="destination"
                                 name="destination"
                                 type="text"
                                 required
                                 placeholder="e.g., Paris, France"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.destination}
                                 onChange={handleInputChange}
                              />
                           </div>

                           {/* Description */}
                           <div className="space-y-2">
                              <Label htmlFor="description">
                                 Trip Description <span className="text-red-500">*</span>
                              </Label>
                              <textarea
                                 id="description"
                                 name="description"
                                 required
                                 placeholder="Tell us about your trip plans, preferences, budget, etc. (minimum 10 characters)"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800 min-h-[100px] resize-y"
                                 value={formData.description}
                                 onChange={handleInputChange}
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
                                    'Plan My Trip'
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

export default PlanTripForm;
