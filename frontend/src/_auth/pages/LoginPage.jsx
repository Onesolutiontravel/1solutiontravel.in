import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '@/components/LoginForm';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

const LoginPage = () => {
   return (
      <div className='p-6 md:p-8 lg:p-12'>
         <SEOHead title={PAGE_SEO['/login'].title} description={PAGE_SEO['/login'].description} noindex={true} />
         {/* Header */}
         <div className='mb-6'>
            <h1 className='text-2xl md:text-3xl font-bold text-foreground mb-2'>
               Welcome Back
            </h1>
            <p className='text-muted-foreground'>
               Login to your account to continue
            </p>
         </div>

         {/* Login Form */}
         <LoginForm onClose={() => window.history.back()} />

         {/* Register Link */}
         <div className='mt-6 text-center'>
            <p className='text-sm text-muted-foreground'>
               Don't have an account?{' '}
               <Link
                  to='/register'
                  className='text-primary font-semibold hover:underline'
               >
                  Register here
               </Link>
            </p>
         </div>
      </div>
   );
};

export default LoginPage;
