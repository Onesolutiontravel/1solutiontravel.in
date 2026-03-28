import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useRegisterUser } from '@/hooks';
import OTPVerification from './OTPVerification';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import './phoneInput.css';
import { useAuthAnimation } from '@/_auth/AuthLayout';

const RegisterForm = ({ onClose }) => {
   const navigate = useNavigate();
   const [showOTP, setShowOTP] = useState(false);
   const [showPassword, setShowPassword] = useState(false);
   const { setAnimationType } = useAuthAnimation();

   // Update animation when OTP state changes
   useEffect(() => {
      setAnimationType(showOTP ? 'otp' : 'login');
   }, [showOTP, setAnimationType]);
   const [userId, setUserId] = useState('');
   const [registeredEmail, setRegisteredEmail] = useState('');
   const [validationError, setValidationError] = useState('');

   const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      password: '',
   });

   const [phoneValue, setPhoneValue] = useState('');

   const { mutate: register, isPending, isError, error: mutationError } = useRegisterUser({
      onSuccess: (response) => {
         console.log('Registration response:', response);

         if (response.success) {
            setUserId(response.userId);
            setRegisteredEmail(formData.email);

            // Handle different registration scenarios
            if (response.needsVerification) {
               // Case: Existing unverified account - OTP resent
               console.log('Existing unverified account found, OTP resent');
            } else {
               // Case: New account created - OTP sent
               console.log('New account created, OTP sent');
            }

            setShowOTP(true);
            setValidationError('');
         }
      },
      onError: (error) => {
         console.error('Registration error:', error);

         // Handle specific error cases
         if (error?.response?.status === 409) {
            // Email already registered (verified account)
            setValidationError('Email already registered. Please login instead.');
         }
      }
   });

   const handleInputChange = (e) => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value,
      });
      if (validationError) setValidationError('');
   };

   const handlePhoneChange = (value) => {
      setPhoneValue(value || '');
      // Extract just the numbers for backend storage
      const phoneNumber = value ? value.replace(/\D/g, '') : '';
      setFormData({
         ...formData,
         phone: phoneNumber,
      });
      if (validationError) setValidationError('');
   };

   const handleSubmit = (e) => {
      e.preventDefault();

      // Additional frontend validation
      if (!formData.name.trim()) {
         setValidationError('Name is required');
         return;
      }

      if (!formData.email.trim()) {
         setValidationError('Email is required');
         return;
      }

      if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
         setValidationError('Please provide a valid email address');
         return;
      }

      if (!formData.phone.trim() || formData.phone.length < 10) {
         setValidationError('Please provide a valid phone number');
         return;
      }

      if (formData.password.length < 6) {
         setValidationError('Password must be at least 6 characters long');
         return;
      }

      setValidationError('');

      console.log('Submitting registration:', {
         name: formData.name,
         email: formData.email,
         phone: formData.phone
      });

      register({
         name: formData.name,
         email: formData.email,
         phone: formData.phone,
         password: formData.password,
      });
   };

   const handleOTPVerified = () => {
      // Navigate to home and reload so the auth cookie is picked up by the full app
      navigate('/');
      setTimeout(() => window.location.reload(), 500);
   };

   const handleBackToRegister = () => {
      setShowOTP(false);
      setValidationError('');
   };

   const errorMessage = mutationError?.response?.data?.message || mutationError?.message || validationError;

   if (showOTP) {
      return (
         <OTPVerification
            userId={userId}
            email={registeredEmail}
            onVerified={handleOTPVerified}
            onBack={handleBackToRegister}
         />
      );
   }

   return (
      <form onSubmit={handleSubmit}>
         <div className='space-y-4'>
            <div className='space-y-2'>
               <label htmlFor='register-name' className='text-sm font-bold'>
                  Full Name
               </label>
               <input
                  id='register-name'
                  name='name'
                  type='text'
                  placeholder='Enter your full name'
                  className='w-full px-4 py-3 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                  value={formData.name}
                  onChange={handleInputChange}
                  autoComplete='name'
               />
            </div>

            <div className='space-y-2'>
               <label htmlFor='register-email' className='text-sm font-bold'>
                  Email Address
               </label>
               <input
                  id='register-email'
                  name='email'
                  type='email'
                  placeholder='Enter your email'
                  className='w-full px-4 py-3 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                  value={formData.email}
                  onChange={handleInputChange}
                  autoComplete='email'
               />
            </div>

            <div className='space-y-2'>
               <label htmlFor='register-phone' className='text-sm font-bold'>
                  Phone Number
               </label>
               <div className="w-full border rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-ring">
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

            <div className='space-y-2'>
               <label
                  htmlFor='register-password'
                  className='text-sm font-bold'
               >
                  Password
               </label>
               <div className='relative'>
                  <input
                     id='register-password'
                     name='password'
                     type={showPassword ? 'text' : 'password'}
                     placeholder='Create a password'
                     className='w-full px-4 py-3 pr-11 text-sm border rounded-lg outline-none focus:ring-2 focus:ring-ring'
                     value={formData.password}
                     onChange={handleInputChange}
                     autoComplete='new-password'
                  />
                  <button
                     type='button'
                     tabIndex={-1}
                     onClick={() => setShowPassword(v => !v)}
                     className='absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors'
                  >
                     {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
               </div>
            </div>

            {/* Terms and Conditions Checkbox */}
            <div className='flex items-start space-x-2'>
               <input
                  type='checkbox'
                  id='register-terms'
                  className='mt-1 h-4 w-4 rounded border-gray-300'
                  required
               />
               <label htmlFor='register-terms' className='text-xs text-muted-foreground leading-relaxed'>
                  I agree to the{' '}
                  <Link to='/privacy-policy' target='_blank' rel='noopener noreferrer' className='text-primary hover:underline'>
                     Privacy Policy
                  </Link>
                  ,{' '}
                  <Link to='/terms-conditions' target='_blank' rel='noopener noreferrer' className='text-primary hover:underline'>
                     User Agreement
                  </Link>{' '}
                  and{' '}
                  <Link to='/terms-conditions' target='_blank' rel='noopener noreferrer' className='text-primary hover:underline'>
                     Terms & Conditions
                  </Link>
               </label>
            </div>

            {errorMessage && (
               <div className='p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg'>
                  {errorMessage}
               </div>
            )}

            <button
               type='submit'
               className='w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
               disabled={
                  isPending ||
                  !formData.name ||
                  !formData.email ||
                  !formData.phone ||
                  !formData.password
               }
            >
               {isPending ? 'Creating Account...' : 'Create Account'}
            </button>
         </div>
      </form>
   );
};

export default RegisterForm;
