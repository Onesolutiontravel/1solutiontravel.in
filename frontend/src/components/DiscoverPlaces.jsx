import React from 'react'
import { DISCOVER_DESTINATIONS } from '@/constants/mockPackages'
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel'
import Autoplay from 'embla-carousel-autoplay'

const DiscoverPlaces = () => {
   const autoplayPlugin = React.useRef(
      Autoplay({ delay: 5000, stopOnInteraction: true })
   )

   return (
      <section className='w-full py-16 md:py-24'>
         {/* Header with standard padding */}
         <div className='px-4 md:px-8 lg:px-12 xl:px-16 mb-12'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-center'>
               Discover amazing places in the North East of India
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl text-center max-w-2xl mx-auto'>
               Explore breathtaking destinations around North East.
            </p>
         </div>

         {/* Full-width scrolling carousel */}
         <Carousel
            opts={{
               align: 'start',
               loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className='w-full relative group'
         >
            <CarouselContent className='-ml-0'>
               {DISCOVER_DESTINATIONS.map((destination, index) => (
                  <CarouselItem key={index} className='pl-0'>
                     <div className='w-full h-[500px] md:h-[600px] lg:h-[800px] relative'>
                        <img
                           className='w-full h-full object-cover'
                           src={destination.image}
                           alt={destination.alt}
                           loading='lazy'
                        />
                        {/* Gradient Overlay */}
                        <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />

                        {/* Destination Name */}
                        <div className='absolute bottom-0 left-0 right-0 px-4 md:px-8 lg:px-12 xl:px-16 pb-12 md:pb-16'>
                           <h3 className='text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2'>
                              {destination.name}
                           </h3>
                        </div>
                     </div>
                  </CarouselItem>
               ))}
            </CarouselContent>

            {/* Navigation Buttons - Always visible on mobile, hover on desktop */}
            <CarouselPrevious className='absolute left-2 md:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 bg-white dark:bg-white hover:bg-gray-200 dark:hover:bg-gray-300 border-none shadow-lg hover:shadow-xl transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 text-black dark:text-black [&>svg]:text-black [&>svg]:dark:text-black' />
            <CarouselNext className='absolute right-2 md:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 bg-white dark:bg-white hover:bg-gray-200 dark:hover:bg-gray-300 border-none shadow-lg hover:shadow-xl transition-all duration-300 opacity-100 md:opacity-0 md:group-hover:opacity-100 text-black dark:text-black [&>svg]:text-black [&>svg]:dark:text-black' />
         </Carousel>
      </section>
   )
}

export default DiscoverPlaces
