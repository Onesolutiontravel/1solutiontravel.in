import React from 'react'
import { Hotel } from 'lucide-react'
import HotelBookingForm from '@/components/booking/HotelBookingForm'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const HotelBooking = () => {
   return (
      <div className='min-h-screen'>
         <SEOHead
            title={PAGE_SEO['/hotels'].title}
            description={PAGE_SEO['/hotels'].description}
            canonical='https://1solutiontravel.com/hotels'
         />
         {/* Hero Section */}
         <section className='relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden'>
            {/* Background Image */}
            <div
               className='absolute inset-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
               }}
            />
            <div className='container mx-auto px-4 relative z-10'>
               <div className='text-center text-white'>
                  <div className='inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6'>
                     <Hotel className='w-10 h-10' />
                  </div>
                  <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-4'>
                     Hotel Booking
                  </h1>
                  <p className='text-xl md:text-2xl text-rose-100 max-w-3xl mx-auto'>
                     Discover and book the perfect accommodation for your stay
                  </p>
               </div>
            </div>
         </section>

         {/* Booking Form Section */}
         <section className='container mx-auto px-4 -mt-16 relative z-10'>
            <div className='glass-premium rounded-2xl shadow-2xl p-8 md:p-12 backdrop-blur-2xl'>
               <h2 className='text-2xl md:text-3xl font-bold mb-8'>Search Hotels</h2>
               <HotelBookingForm themeColor="rose" />
            </div>
         </section>

         {/* Features Section */}
         <section className='container mx-auto px-4 py-16 md:py-24'>
            <div className='text-center mb-12'>
               <h2 className='text-3xl md:text-4xl font-bold mb-4'>Why Book Hotels With Us?</h2>
               <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
                  Experience premium accommodation booking with exclusive benefits
               </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl hover:shadow-green-500/20 transition-all'>
                  <div className='w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-rose-600 dark:text-rose-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Best Price Guarantee</h3>
                  <p className='text-muted-foreground'>
                     Find the lowest hotel rates or we'll match the price
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl hover:shadow-green-500/20 transition-all'>
                  <div className='w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-rose-600 dark:text-rose-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Verified Properties</h3>
                  <p className='text-muted-foreground'>
                     Stay in verified hotels with genuine customer reviews
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl hover:shadow-green-500/20 transition-all'>
                  <div className='w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-rose-600 dark:text-rose-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Flexible Booking</h3>
                  <p className='text-muted-foreground'>
                     Free cancellation on most bookings with flexible date changes
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default HotelBooking
