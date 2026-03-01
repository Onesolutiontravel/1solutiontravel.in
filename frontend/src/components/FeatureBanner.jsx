import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mountain, Trees, Compass } from 'lucide-react';

const FeatureBanner = () => {
   return (
      <section className='relative w-full overflow-hidden'>
         {/* Background Image */}
         <div className='relative min-h-[580px] sm:min-h-[620px] md:min-h-[660px] lg:min-h-[700px]'>
            <img
               src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1400/v1770636993/SIKIM__9_zhv5qn.jpg'
               alt='Zuluk Zigzag Roads'
               className='absolute inset-0 w-full h-full object-cover object-center'
               loading='lazy'
            />

            {/* Overlay */}
            <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/75' />

            {/* Content */}
            <div className='relative min-h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 py-12 sm:py-16 md:py-20'>
               <span className='inline-block text-sm sm:text-base font-semibold tracking-widest uppercase text-white/80 mb-4 sm:mb-5'>
                  Adventure Awaits
               </span>
               <h2 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-5 sm:mb-6 md:mb-7 max-w-4xl px-2'>
                  Experience the Untouched Beauty of the{' '}
                  <span className='italic font-serif text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.4)]'>Eastern Himalayas</span>
               </h2>
               <p className='text-white/85 text-sm sm:text-base md:text-lg lg:text-xl leading-relaxed mb-7 sm:mb-8 md:mb-9 max-w-2xl px-2'>
                  Trek through ancient forests, discover hidden monasteries, and witness
                  sunrises that paint the sky above the world's highest peaks.
               </p>

               {/* Feature Cards - Better mobile layout */}
               <div className='grid grid-cols-1 min-[500px]:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-7 sm:mb-8 md:mb-9 w-full max-w-3xl px-2'>
                  <div className='flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/20 transition-colors'>
                     <Mountain className='w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white drop-shadow-md' />
                     <h3 className='text-white font-semibold text-xs sm:text-sm md:text-base drop-shadow-md'>Mountain Treks</h3>
                     <p className='text-white/80 text-[10px] sm:text-xs md:text-sm text-center leading-tight'>Sandakphu, Goechala &amp; more</p>
                  </div>
                  <div className='flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/20 transition-colors'>
                     <Trees className='w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white drop-shadow-md' />
                     <h3 className='text-white font-semibold text-xs sm:text-sm md:text-base drop-shadow-md'>Forest Retreats</h3>
                     <p className='text-white/80 text-[10px] sm:text-xs md:text-sm text-center leading-tight'>Lava, Lolegaon &amp; Lepchajagat</p>
                  </div>
                  <div className='flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/20 transition-colors'>
                     <Compass className='w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white drop-shadow-md' />
                     <h3 className='text-white font-semibold text-xs sm:text-sm md:text-base drop-shadow-md'>Cultural Tours</h3>
                     <p className='text-white/80 text-[10px] sm:text-xs md:text-sm text-center leading-tight'>Monasteries &amp; Heritage Sites</p>
                  </div>
               </div>

               <Link
                  to='/packages'
                  className='inline-flex items-center gap-2 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white text-gray-900 font-semibold text-sm sm:text-base hover:bg-white/95 transition-all duration-200 shadow-xl hover:shadow-2xl hover:shadow-green-500/30 hover:scale-105'
               >
                  Start Your Adventure
                  <ArrowRight className='w-4 h-4' />
               </Link>
            </div>
         </div>
      </section>
   );
};

export default FeatureBanner;
