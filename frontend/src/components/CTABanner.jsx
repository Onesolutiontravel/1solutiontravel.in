import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PlanTripForm from './PlanTripForm';

const CTABanner = () => {
   const [planTripOpen, setPlanTripOpen] = useState(false);

   return (
      <section className='relative w-full overflow-hidden'>
         {/* Background Image */}
         <div className='relative min-h-[450px] sm:min-h-[500px] md:min-h-[520px] lg:min-h-[560px] py-16 sm:py-20 md:py-24'>
            <img
               src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1400/v1770636733/DARJILING_05_hbcsrc.jpg'
               alt='Explore the Eastern Himalayas'
               className='absolute inset-0 w-full h-full object-cover object-center'
               loading='lazy'
            />

            {/* Dark overlay */}
            <div className='absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30' />

            {/* Content */}
            <div className='relative h-full flex items-center'>
               <div className='px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28 max-w-3xl'>
                  <span className='inline-block text-xs sm:text-sm font-semibold tracking-widest uppercase text-white/70 mb-3 sm:mb-4'>
                     Your Journey Awaits
                  </span>
                  <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4 sm:mb-5 md:mb-6'>
                     Discover the Magic of{' '}
                     <span className='italic font-serif text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.3)]'>North East India</span>
                  </h2>
                  <p className='text-white/80 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-7 md:mb-8 max-w-xl'>
                     From the misty peaks of Darjeeling to the serene monasteries of Sikkim
                     — embark on a journey that will stay with you forever.
                  </p>
                  <div className='flex flex-wrap gap-3 sm:gap-4'>
                     <Link
                        to='/packages'
                        className='inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white text-gray-900 font-semibold text-sm sm:text-base hover:bg-white/90 transition-colors duration-200 shadow-lg hover:shadow-xl'
                     >
                        Explore Packages
                        <ArrowRight className='w-4 h-4' />
                     </Link>
                     <button
                        onClick={() => setPlanTripOpen(true)}
                        className='inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white/15 backdrop-blur-sm text-white font-semibold text-sm sm:text-base hover:bg-white/25 transition-colors duration-200 border border-white/30 shadow-md hover:shadow-lg'
                     >
                        Plan Custom Trip
                     </button>
                  </div>
               </div>
            </div>
         </div>

         {/* Plan Trip Form Dialog */}
         <PlanTripForm open={planTripOpen} onOpenChange={setPlanTripOpen} />
      </section>
   );
};

export default CTABanner;
