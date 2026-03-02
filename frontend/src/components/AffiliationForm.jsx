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
import { submitAffiliationRequest } from '@/services/affiliation';
import { Loader2, CheckCircle2 } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import './phoneInput.css';
import { cn } from '@/lib/utils';
import LocationSelector from './LocationSelector';

const AffiliationForm = ({ open, onOpenChange }) => {
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState('');
   const [success, setSuccess] = useState(false);

   // Phone input states
   const [phoneValue, setPhoneValue] = useState('');
   const [alternatePhoneValue, setAlternatePhoneValue] = useState('');

   const [formData, setFormData] = useState({
      accountType: 'Business',
      companyName: '',
      contactPersonName: '',
      email: '',
      phone: '',
      alternatePhone: '',
      companyWebsite: '',
      businessType: 'Travel Agency',
      address: {
         street: '',
         city: '',
         state: '',
         country: '',
         zipCode: '',
      },
      yearsInBusiness: '',
      numberOfEmployees: '1-10',
      servicesOffered: [],
      message: '',
   });

   const businessTypes = ['Travel Agency', 'Tour Operator', 'Hotel', 'Transportation', 'Other'];
   const employeeRanges = ['1-10', '11-50', '51-200', '201-500', '500+'];
   const servicesOptions = [
      'Adventure Tours',
      'Honeymoon Packages',
      'Family Vacations',
      'Corporate Travel',
      'Luxury Experiences',
      'Budget-Friendly Trips',
      'Hotel Bookings',
      'Flight Bookings',
      'Transportation Services',
      'Custom Itineraries',
   ];

   const handleLocationChange = (country, state, city) => {
      setFormData({
         ...formData,
         address: {
            ...formData.address,
            country: country,
            state: state,
            city: city,
         },
      });
      if (error) setError('');
   };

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

   const handleAlternatePhoneChange = (value) => {
      setAlternatePhoneValue(value || '');
      // Extract just the numbers for backend storage
      const phoneNumber = value ? value.replace(/\D/g, '') : '';
      setFormData({
         ...formData,
         alternatePhone: phoneNumber,
      });
      if (error) setError('');
   };

   const handleAddressChange = (e) => {
      const { name, value } = e.target;
      setFormData({
         ...formData,
         address: {
            ...formData.address,
            [name]: value,
         },
      });
      if (error) setError('');
   };

   const handleServiceToggle = (service) => {
      setFormData((prev) => ({
         ...prev,
         servicesOffered: prev.servicesOffered.includes(service)
            ? prev.servicesOffered.filter((s) => s !== service)
            : [...prev.servicesOffered, service],
      }));
   };

   const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');

      // Validation - Only email and phone are required
      if (!formData.email.trim()) {
         setError('Email is required');
         return;
      }
      if (!formData.phone.trim()) {
         setError('Phone number is required');
         return;
      }

      setLoading(true);

      try {
         const response = await submitAffiliationRequest(formData);

         if (response.success) {
            setSuccess(true);
            // Reset form after 2 seconds and close dialog
            setTimeout(() => {
               setFormData({
                  accountType: 'Business',
                  companyName: '',
                  contactPersonName: '',
                  email: '',
                  phone: '',
                  alternatePhone: '',
                  companyWebsite: '',
                  businessType: 'Travel Agency',
                  address: {
                     street: '',
                     city: '',
                     state: '',
                     country: '',
                     zipCode: '',
                  },
                  yearsInBusiness: '',
                  numberOfEmployees: '1-10',
                  servicesOffered: [],
                  message: '',
               });
               setSelectedCountryCode('');
               setSelectedStateCode('');
               setPhoneValue('');
               setAlternatePhoneValue('');
               setSuccess(false);
               onOpenChange(false);
            }, 2000);
         } else {
            setError(response.message || 'Failed to submit affiliation request');
         }
      } catch (err) {
         console.error('Affiliation request error:', err);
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
         <DialogContent className="sm:max-w-3xl h-[90vh] max-h-[90vh] p-0 overflow-hidden gap-0 bg-green-50 dark:bg-neutral-950 border border-green-200 dark:border-green-900 shadow-xl">
            <div className="h-full w-full flex flex-col overflow-hidden">
               <DialogHeader className="px-8 pt-8 pb-6 border-b border-green-200 dark:border-green-900 flex-shrink-0 bg-green-100 dark:bg-green-950">
                  <DialogTitle className="text-2xl font-bold">
                     {formData.accountType === 'Business' ? 'Business Partnership Request' : 'Influencer Partnership Request'}
                  </DialogTitle>
                  <DialogDescription className="text-base">
                     Fill out the form below and we'll get back to you soon. Only email and phone are required.
                  </DialogDescription>
               </DialogHeader>

               <div className="flex-1 overflow-y-auto overflow-x-hidden px-8 py-6" style={{ WebkitOverflowScrolling: 'touch' }}>
                  {success ? (
                     <div className="flex flex-col items-center justify-center h-full space-y-4">
                        <CheckCircle2 className="h-16 w-16 text-green-500" />
                        <h3 className="text-xl font-bold text-green-700">Success!</h3>
                        <p className="text-center text-muted-foreground">
                           Your affiliation request has been submitted successfully. We'll contact you soon.
                        </p>
                     </div>
                  ) : (
                     <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Error Message */}
                        {error && (
                           <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                              {error}
                           </div>
                        )}

                        {/* Account Type Selection */}
                        <div className="space-y-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
                           <h4 className="font-semibold text-base">I am a</h4>
                           <div className="grid grid-cols-2 gap-4">
                              <button
                                 type="button"
                                 onClick={() => setFormData({ ...formData, accountType: 'Business' })}
                                 className={cn(
                                    "px-6 py-4 rounded-lg border-2 font-medium transition-all",
                                    formData.accountType === 'Business'
                                       ? "border-primary bg-primary/10 text-primary"
                                       : "border-neutral-300 dark:border-neutral-700 hover:border-primary/50"
                                 )}
                              >
                                 Business
                              </button>
                              <button
                                 type="button"
                                 onClick={() => setFormData({ ...formData, accountType: 'Influencer' })}
                                 className={cn(
                                    "px-6 py-4 rounded-lg border-2 font-medium transition-all",
                                    formData.accountType === 'Influencer'
                                       ? "border-primary bg-primary/10 text-primary"
                                       : "border-neutral-300 dark:border-neutral-700 hover:border-primary/50"
                                 )}
                              >
                                 Influencer
                              </button>
                           </div>
                        </div>

                        {/* Business-specific fields */}
                        {formData.accountType === 'Business' && (
                           <div className="space-y-4">
                              <h4 className="font-semibold text-base">
                                 Company Information
                              </h4>

                              <div className="space-y-2">
                                 <Label htmlFor="companyName">Company Name</Label>
                                 <input
                                    id="companyName"
                                    name="companyName"
                                    type="text"
                                    placeholder="Enter your company name"
                                    className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                 />
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="businessType">Business Type</Label>
                                    <select
                                       id="businessType"
                                       name="businessType"
                                       className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                       value={formData.businessType}
                                       onChange={handleInputChange}
                                    >
                                       {businessTypes.map((type) => (
                                          <option key={type} value={type}>
                                             {type}
                                          </option>
                                       ))}
                                    </select>
                                 </div>

                                 <div className="space-y-2">
                                    <Label htmlFor="companyWebsite">Company Website</Label>
                                    <input
                                       id="companyWebsite"
                                       name="companyWebsite"
                                       type="url"
                                       placeholder="https://example.com"
                                       className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                       value={formData.companyWebsite}
                                       onChange={handleInputChange}
                                    />
                                 </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                 <div className="space-y-2">
                                    <Label htmlFor="yearsInBusiness">Years in Business</Label>
                                    <input
                                       id="yearsInBusiness"
                                       name="yearsInBusiness"
                                       type="number"
                                       min="0"
                                       max="100"
                                       placeholder="0"
                                       className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                       value={formData.yearsInBusiness}
                                       onChange={handleInputChange}
                                    />
                                 </div>

                                 <div className="space-y-2">
                                    <Label htmlFor="numberOfEmployees">Number of Employees</Label>
                                    <select
                                       id="numberOfEmployees"
                                       name="numberOfEmployees"
                                       className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                       value={formData.numberOfEmployees}
                                       onChange={handleInputChange}
                                    >
                                       {employeeRanges.map((range) => (
                                          <option key={range} value={range}>
                                             {range}
                                          </option>
                                       ))}
                                    </select>
                                 </div>
                              </div>
                           </div>
                        )}

                        {/* Influencer-specific fields */}
                        {formData.accountType === 'Influencer' && (
                           <div className="space-y-4">
                              <h4 className="font-semibold text-base">
                                 Influencer Information
                              </h4>

                              <div className="space-y-2">
                                 <Label htmlFor="companyName">Name / Channel Name</Label>
                                 <input
                                    id="companyName"
                                    name="companyName"
                                    type="text"
                                    placeholder="Enter your name or channel name"
                                    className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                 />
                              </div>

                              <div className="space-y-2">
                                 <Label htmlFor="companyWebsite">Social Media Profile / Website</Label>
                                 <input
                                    id="companyWebsite"
                                    name="companyWebsite"
                                    type="url"
                                    placeholder="https://instagram.com/yourprofile or https://youtube.com/@yourchannel"
                                    className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                    value={formData.companyWebsite}
                                    onChange={handleInputChange}
                                 />
                              </div>
                           </div>
                        )}

                        {/* Contact Information */}
                        <div className="space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                           <h4 className="font-semibold text-base">
                              Contact Information
                           </h4>

                           <div className="space-y-2">
                              <Label htmlFor="contactPersonName">Full Name</Label>
                              <input
                                 id="contactPersonName"
                                 name="contactPersonName"
                                 type="text"
                                 placeholder="Enter your full name"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.contactPersonName}
                                 onChange={handleInputChange}
                              />
                           </div>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                 <Label htmlFor="email">
                                    Email <span className="text-red-500">*</span>
                                 </Label>
                                 <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="email@example.com"
                                    className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                 />
                              </div>

                              <div className="space-y-2">
                                 <Label htmlFor="phone">
                                    Phone <span className="text-red-500">*</span>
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
                           </div>

                           <div className="space-y-2">
                              <Label htmlFor="alternatePhone">Alternate Phone</Label>
                              <div className="w-full border border-neutral-300 dark:border-neutral-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary">
                                 <PhoneInput
                                    international
                                    defaultCountry="IN"
                                    value={alternatePhoneValue}
                                    onChange={handleAlternatePhoneChange}
                                    placeholder="Enter alternate phone number"
                                    className="phone-input-custom"
                                    numberInputProps={{
                                       className: 'PhoneInputInput',
                                    }}
                                 />
                              </div>
                           </div>
                        </div>

                        {/* Address */}
                        <div className="space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                           <h4 className="font-semibold text-base">
                              Address (Optional)
                           </h4>

                           <div className="space-y-2">
                              <Label htmlFor="street">Street Address</Label>
                              <input
                                 id="street"
                                 name="street"
                                 type="text"
                                 placeholder="Enter street address"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.address.street}
                                 onChange={handleAddressChange}
                              />
                           </div>

                           <LocationSelector
                              value={{
                                 country: formData.address.country,
                                 state: formData.address.state,
                                 city: formData.address.city,
                              }}
                              onChange={handleLocationChange}
                              layout="stack"
                           />

                           <div className="space-y-2">
                              <Label htmlFor="zipCode">Zip Code</Label>
                              <input
                                 id="zipCode"
                                 name="zipCode"
                                 type="text"
                                 placeholder="Enter zip code"
                                 className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-neutral-800"
                                 value={formData.address.zipCode}
                                 onChange={handleAddressChange}
                              />
                           </div>
                        </div>

                        {/* Services Offered - Only for Business */}
                        {formData.accountType === 'Business' && (
                           <div className="space-y-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                              <h4 className="font-semibold text-base">
                                 Services Offered (Optional)
                              </h4>
                              <div className="grid grid-cols-2 gap-3">
                                 {servicesOptions.map((service) => (
                                    <label
                                       key={service}
                                       className="flex items-center space-x-2 text-sm cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 p-3 rounded-lg transition-colors"
                                    >
                                       <input
                                          type="checkbox"
                                          checked={formData.servicesOffered.includes(service)}
                                          onChange={() => handleServiceToggle(service)}
                                          className="w-4 h-4 text-primary border-neutral-300 dark:border-neutral-700 rounded focus:ring-primary"
                                       />
                                       <span>{service}</span>
                                    </label>
                                 ))}
                              </div>
                           </div>
                        )}

                        {/* Message */}
                        <div className="space-y-2 pt-6 border-t border-neutral-200 dark:border-neutral-800">
                           <Label htmlFor="message">
                              Additional Message {formData.accountType === 'Influencer' ? '(Tell us about your audience, content style, etc.)' : ''}
                           </Label>
                           <textarea
                              id="message"
                              name="message"
                              rows="4"
                              placeholder={formData.accountType === 'Business'
                                 ? "Tell us more about your business and why you'd like to partner with us..."
                                 : "Tell us about your audience, content style, reach, and why you'd like to partner with us..."}
                              className="w-full px-4 py-3 text-sm border border-neutral-300 dark:border-neutral-700 rounded-lg outline-none focus:ring-2 focus:ring-primary resize-none bg-white dark:bg-neutral-800"
                              value={formData.message}
                              onChange={handleInputChange}
                              maxLength={1000}
                           />
                           <p className="text-xs text-muted-foreground text-right">
                              {formData.message.length}/1000
                           </p>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-6 flex gap-3">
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
                                 'Submit Request'
                              )}
                           </Button>
                        </div>
                     </form>
                  )}
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
};

export default AffiliationForm;
