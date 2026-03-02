import React from 'react'
import { Bus } from 'lucide-react'
import BusBookingForm from '@/components/booking/BusBookingForm'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const BusBooking = () => {
   return (
      <div className='min-h-screen '>
         <SEOHead
            title={PAGE_SEO['/bus-booking'].title}
            description={PAGE_SEO['/bus-booking'].description}
            canonical='https://1solutiontravel.com/bus-booking'
         />
         {/* Hero Section */}
         <section className='relative bg-gradient-to-r pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden'>
            {/* Background Image */}
            <div
               className='absolute inset-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
               }}
            />
            <div className='container mx-auto px-4 relative z-10'>
               <div className='text-center text-white'>
                  <div className='inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6'>
                     <Bus className='w-10 h-10' />
                  </div>
                  <h1 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-4'>
                     Bus Booking
                  </h1>
                  <p className='text-xl md:text-2xl text-green-100 max-w-3xl mx-auto'>
                     Travel comfortably with our reliable bus services across destinations
                  </p>
               </div>
            </div>
         </section>

         {/* Booking Form Section */}
         <section className='container mx-auto px-4 -mt-16 relative z-10'>
            <div className='glass-premium rounded-2xl shadow-2xl p-8 md:p-12 backdrop-blur-2xl'>
               <h2 className='text-2xl md:text-3xl font-bold mb-8'>Search Buses</h2>
               <BusBookingForm themeColor="green" />
            </div>
         </section>

         {/* Features Section */}
         <section className='container mx-auto px-4 py-16 md:py-24'>
            <div className='text-center mb-12'>
               <h2 className='text-3xl md:text-4xl font-bold mb-4'>Why Travel By Bus?</h2>
               <p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
                  Experience comfortable and affordable bus travel with premium amenities
               </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl transition-all'>
                  <div className='w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-green-600 dark:text-green-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Affordable Fares</h3>
                  <p className='text-muted-foreground'>
                     Travel to your destination at budget-friendly prices
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl transition-all'>
                  <div className='w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-green-600 dark:text-green-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>Comfortable Seating</h3>
                  <p className='text-muted-foreground'>
                     Enjoy spacious and comfortable seats for a relaxed journey
                  </p>
               </div>

               <div className='text-center p-8 rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-950 hover:shadow-xl transition-all'>
                  <div className='w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4'>
                     <svg className='w-8 h-8 text-green-600 dark:text-green-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' />
                     </svg>
                  </div>
                  <h3 className='text-xl font-semibold mb-3'>On-Time Service</h3>
                  <p className='text-muted-foreground'>
                     Punctual departures and arrivals for hassle-free travel
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default BusBooking
