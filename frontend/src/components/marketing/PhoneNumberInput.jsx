import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import '../phoneInput.css';
import axiosInstance from '@/config/axios';
import { CheckCircle2 } from 'lucide-react';

/**
 * Phone Number Input Component for Marketing Campaign
 * Simple and clean design with international phone support
 */
const PhoneNumberInput = ({ onSubmit, campaignId, onClose }) => {
   const [phoneValue, setPhoneValue] = useState('');
   const [emailValue, setEmailValue] = useState('');
   const [isSubmitting, setIsSubmitting] = useState(false);
   const [success, setSuccess] = useState(false);
   const [error, setError] = useState('');

   const handlePhoneChange = (value) => {
      setPhoneValue(value || '');
      setError('');
   };

   const handleEmailChange = (e) => {
      setEmailValue(e.target.value);
      setError('');
   };

   const handleSubmit = async (e) => {
      e.preventDefault();

      // Validation
      if (!phoneValue || phoneValue.length < 10) {
         setError('Please enter a valid phone number');
         return;
      }

      // Optional email validation
      if (emailValue && emailValue.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
         setError('Please enter a valid email address');
         return;
      }

      setIsSubmitting(true);
      setError('');

      try {
         // Extract only digits for backend
         const phoneNumber = phoneValue.replace(/\D/g, '');

         // Prepare submission data
         const submissionData = {
            phone: phoneNumber,
            campaignId: campaignId || 'end_to_end_support_2026_01',
         };

         // Add email if provided
         if (emailValue && emailValue.trim()) {
            submissionData.email = emailValue.trim();
         }

         // Submit to backend API
         const response = await axiosInstance.post('/phone/submit', submissionData);

         if (response.data.success) {
            setSuccess(true);
            setPhoneValue('');
            setEmailValue('');

            // Call optional onSubmit callback
            if (onSubmit) {
               await onSubmit(phoneNumber);
            }

            // Close dialog after 2 seconds to show success message
            setTimeout(() => {
               if (onClose) {
                  onClose();
               }
            }, 2000);
         } else {
            setError(response.data.message || 'Failed to submit. Please try again.');
         }
      } catch (err) {
         console.error('Phone submission error:', err);
         const errorMessage = err.response?.data?.message || 'Failed to submit. Please try again.';
         setError(errorMessage);
      } finally {
         setIsSubmitting(false);
      }
   };

   if (success) {
      return (
         <div className="w-full py-6 px-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex flex-col items-center justify-center space-y-3">
               <CheckCircle2 className="w-12 h-12 text-green-500" />
               <h3 className="text-lg font-bold text-green-700 dark:text-green-400">Success!</h3>
               <p className="text-sm text-center text-green-600 dark:text-green-300">
                  Your request has been submitted successfully! Our travel experts will contact you soon.
               </p>
            </div>
         </div>
      );
   }

   return (
      <div className="w-full space-y-4">
         <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
               <label className="text-sm font-medium text-foreground">
                  Your Phone Number <span className="text-red-500">*</span>
               </label>
               <div className="w-full border-2 border-neutral-300 dark:border-neutral-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all">
                  <PhoneInput
                     international
                     defaultCountry="IN"
                     value={phoneValue}
                     onChange={handlePhoneChange}
                     placeholder="Enter your phone number"
                     className="phone-input-custom"
                     numberInputProps={{
                        className: 'PhoneInputInput',
                     }}
                     disabled={isSubmitting}
                  />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-sm font-medium text-foreground">
                  Your Email <span className="text-xs text-muted-foreground">(Optional)</span>
               </label>
               <input
                  type="email"
                  value={emailValue}
                  onChange={handleEmailChange}
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 border-2 border-neutral-300 dark:border-neutral-700 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all text-foreground bg-background disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
               />
            </div>

            {error && (
               <div className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-lg border border-red-200 dark:border-red-800">
                  {error}
               </div>
            )}

            <Button
               type="submit"
               className="w-full h-12 text-base font-semibold"
               disabled={isSubmitting || !phoneValue}
            >
               {isSubmitting ? 'Submitting...' : 'Submit'}
            </Button>

            <p className="text-xs text-center text-muted-foreground">
               We respect your privacy. Your information will only be used for travel support.
            </p>
         </form>
      </div>
   );
};

export default PhoneNumberInput;
