import React from 'react';
import { Link } from 'react-router-dom';
import RegisterForm from '@/components/RegisterForm';

const RegisterPage = () => {
   return (
      <div className='p-6 md:p-8 lg:p-12'>
         {/* Header */}
         <div className='mb-6'>
            <h1 className='text-2xl md:text-3xl font-bold text-foreground mb-2'>
               Create Account
            </h1>
            <p className='text-muted-foreground'>
               Register to start your journey with us
            </p>
         </div>

         {/* Register Form */}
         <RegisterForm onClose={() => window.history.back()} />

         {/* Login Link */}
         <div className='mt-6 text-center'>
            <p className='text-sm text-muted-foreground'>
               Already have an account?{' '}
               <Link
                  to='/login'
                  className='text-primary font-semibold hover:underline'
               >
                  Login here
               </Link>
            </p>
         </div>
      </div>
   );
};

export default RegisterPage;
