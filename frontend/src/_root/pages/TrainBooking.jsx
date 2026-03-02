import React from 'react'
import { Train } from 'lucide-react'
import TrainBookingForm from '@/components/booking/TrainBookingForm'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const TrainBooking = () => {
   return (
      <div className='min-h-screen '>
         <SEOHead
            title={PAGE_SEO['/trains'].title}
            description={PAGE_SEO['/trains'].description}
            canonical='https://1solutiontravel.com/trains'
         />
         {/* Hero Section */}
         <section className='relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden'>
            {/* Background Image */}
            <div
               className='absolute inset-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
               }}
            />
            <div className='container mx-auto px-4 relative z-10'>
               <div className='text-center text-white'>
                  <div className='inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6'>
                     <Train className='w-10 h-10' />
                  </div>
                  <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-4'>
                     Train Booking
                  </h1>
                  <p className='text-xl md:text-2xl text-purple-100 max-w-3xl mx-auto'>
                     Book train tickets for a comfortable and scenic journey across India
                  </p>
               </div>
            </div>
         </section>

         {/* Booking Form Section */}
         <section className='container mx-auto px-4 -mt-16 relative z-10'>
            <div className='glass-premium rounded-2xl shadow-2xl p-8 md:p-12 backdrop-blur-2xl'>
               <h2 className='text-2xl md:text-3xl font-bold mb-8'>Search Trains</h2>
               <TrainBookingForm themeColor="purple" />
            </div>
         </section>

         {/* Features Section */}
         <section className='container mx-auto px-4 py-16 md:py-24'>
            <div className='text-center mb-12'>
               <h2 className='text-3xl md:text-4xl font-bold mb-4'>Why Book Train Tickets With Us?</h2>
               <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
                  Experience seamless train booking with exclusive benefits and convenience
               </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl hover:shadow-green-500/20 transition-all'>
                  <div className='w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-purple-600 dark:text-purple-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Instant Confirmation</h3>
                  <p className='text-muted-foreground'>
                     Get confirmed tickets instantly with real-time availability
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl hover:shadow-green-500/20 transition-all'>
                  <div className='w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-purple-600 dark:text-purple-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Easy Cancellation</h3>
                  <p className='text-muted-foreground'>
                     Cancel or modify your bookings hassle-free with quick refunds
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl transition-all'>
                  <div className='w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-purple-600 dark:text-purple-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Live Train Status</h3>
                  <p className='text-muted-foreground'>
                     Track your train in real-time with live running status updates
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default TrainBooking
