import React, { useState } from 'react'
import { POPULAR_DESTINATIONS } from '@/constants/mockPackages'

const PopularDestinations = () => {
   const [stopScroll, setStopScroll] = useState(false)

   // const handleDestinationClick = (packageId) => {
   //   // Uncomment when ready for redirection
   //   // navigate(`/packages/${packageId}`)
   // }

   return (
      <section className='bg-gradient-to-b py-16 md:py-24'>
         <div className='container mx-auto px-4 mb-12 md:mb-16'>
            <div className='text-center'>
               <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                  Most Popular Destinations
               </h2>
               <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
                  Explore the breathtaking beauty of North Bengal's finest destinations
               </p>
            </div>
         </div>

         <style>{`
        .marquee-inner {
          animation: marqueeScroll linear infinite;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

         <div
            className='overflow-hidden w-full relative'
            onMouseEnter={() => setStopScroll(true)}
            onMouseLeave={() => setStopScroll(false)}
         >
            <div className='absolute left-0 top-0 h-full w-10 md:w-32 z-10 pointer-events-none bg-gradient-to-r from-neutral-50 to-transparent dark:from-neutral-950 dark:to-transparent' />

            <div
               className='marquee-inner flex w-fit'
               style={{
                  animationPlayState: stopScroll ? 'paused' : 'running',
                  animationDuration: POPULAR_DESTINATIONS.length * 2500 + 'ms'
               }}
            >
               <div className='flex'>
                  {[...POPULAR_DESTINATIONS, ...POPULAR_DESTINATIONS].map((destination, index) => (
                     <div
                        key={index}
                        className='w-64 md:w-80 lg:w-96 mx-2 md:mx-6 h-[22rem] md:h-[28rem] relative group hover:scale-95 transition-all duration-300 rounded-2xl overflow-hidden cursor-pointer'
                     // onClick={() => handleDestinationClick(destination.packageId)} // Uncomment when ready for redirection
                     >
                        <img
                           src={destination.image}
                           alt={destination.title}
                           className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-110'
                        />

                        {/* Hover overlay with description */}
                        <div className='flex flex-col items-center justify-center px-4 md:px-6 py-4 opacity-0 group-hover:opacity-100 transition-all duration-300 absolute inset-0 backdrop-blur-md bg-black/50'>
                           <h3 className='text-white text-xl md:text-2xl lg:text-3xl font-bold text-center drop-shadow-lg mb-2 md:mb-3'>
                              {destination.title}
                           </h3>
                           <p className='text-white/90 text-xs md:text-sm lg:text-base text-center leading-relaxed drop-shadow-md px-2'>
                              {destination.description}
                           </p>
                        </div>

                        {/* Static gradient overlay */}
                        <div className='absolute bottom-0 left-0 w-full h-24 md:h-32 bg-gradient-to-t from-black/70 to-transparent pointer-events-none group-hover:opacity-0 transition-opacity duration-300' />

                        {/* Static title (hidden on hover) */}
                        <div className='absolute bottom-0 left-0 right-0 p-3 md:p-4 group-hover:opacity-0 transition-opacity duration-300'>
                           <p className='text-white text-base md:text-lg lg:text-xl font-semibold text-center drop-shadow-md'>
                              {destination.title}
                           </p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            <div className='absolute right-0 top-0 h-full w-10 md:w-32 z-10 pointer-events-none bg-gradient-to-l from-neutral-50 to-transparent dark:from-neutral-950 dark:to-transparent' />
         </div>
      </section>
   )
}

export default PopularDestinations
