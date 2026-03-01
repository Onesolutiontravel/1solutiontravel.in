import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { PARALLAX_DESTINATIONS } from '@/constants/mockPackages';

const DestinationCard = ({ destination, index }) => {
   
   // Alternate between portrait and landscape aspect ratios for visual variety
   const isFeature = index === 0 || index === 7 || index === 14;

   return (
      <Link
         to={destination.link}
         className={`group relative overflow-hidden rounded-2xl cursor-pointer ${isFeature ? 'row-span-2' : ''
            }`}
      >
         {/* Image */}
         <div className='relative w-full h-full min-h-[220px] sm:min-h-[260px] md:min-h-[280px]'>
            <img
               src={destination.thumbnail.replace('w_300', 'w_600')}
               alt={destination.title}
               loading='lazy'
               className='absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110'
            />

            {/* Persistent gradient overlay */}
            <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:from-black/80' />

            {/* Hover overlay shimmer */}
            <div className='absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
         </div>

         {/* Content - always visible at bottom */}
         <div className='absolute bottom-0 left-0 right-0 p-4 sm:p-5'>
            <div className='flex items-end justify-between gap-2'>
               <div>
                  <h3 className='text-white font-semibold text-base sm:text-lg leading-tight drop-shadow-md'>
                     {destination.title}
                  </h3>
                  <div className='flex items-center gap-1.5 mt-1.5'>
                     <MapPin className='w-3.5 h-3.5 text-white/70' />
                     <span className='text-white/70 text-xs sm:text-sm font-medium'>
                        Explore destination
                     </span>
                  </div>
               </div>

               {/* Hover arrow indicator */}
               <div className='w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300'>
                  <svg
                     className='w-4 h-4 text-white'
                     fill='none'
                     stroke='currentColor'
                     viewBox='0 0 24 24'
                  >
                     <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M9 5l7 7-7 7'
                     />
                  </svg>
               </div>
            </div>
         </div>
      </Link>
   );
};

const DestinationShowcase = ({ destinations = PARALLAX_DESTINATIONS }) => {
   return (
      <section className='relative z-0 px-4 md:px-8 lg:px-12 xl:px-16 py-16 md:py-24'>
         {/* Section Header */}
         <div className='text-center mb-12 md:mb-16'>
            <span className='inline-block text-sm font-semibold tracking-widest uppercase text-primary/80 mb-3'>
               Handpicked For You
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
               Explore Our Destinations
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
               Discover the most breathtaking locations across the Eastern Himalayas — from misty
               hill stations to serene valleys and ancient monasteries
            </p>
         </div>

         {/* Destination Grid */}
         <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 auto-rows-[220px] sm:auto-rows-[260px] md:auto-rows-[280px] gap-3 sm:gap-4 md:gap-5'>
            {destinations.map((destination, index) => (
               <DestinationCard
                  key={`${destination.title}-${index}`}
                  destination={destination}
                  index={index}
               />
            ))}
         </div>

         {/* View All CTA */}
         <div className='text-center mt-10 md:mt-14'>
            <Link
               to='/packages'
               className='inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors duration-200 shadow-lg hover:shadow-xl hover:shadow-green-500/40'
            >
               View All Destinations
               <svg
                  className='w-4 h-4'
                  fill='none'
                  stroke='currentColor'
                  viewBox='0 0 24 24'
               >
                  <path
                     strokeLinecap='round'
                     strokeLinejoin='round'
                     strokeWidth={2}
                     d='M17 8l4 4m0 0l-4 4m4-4H3'
                  />
               </svg>
            </Link>
         </div>
      </section>
   );
};

export default DestinationShowcase;
