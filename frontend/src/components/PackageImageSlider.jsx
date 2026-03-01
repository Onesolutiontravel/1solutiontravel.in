import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Share2, Heart } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const PackageImageSlider = ({
   images,
   title,
   category,
   isFavorite,
   onToggleFavorite,
   onShare,
}) => {
   return (
      <div className='relative h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden group'>
         {/* Swiper Slider */}
         <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            speed={800}
            autoplay={{
               delay: 5000,
               disableOnInteraction: false,
               pauseOnMouseEnter: true,
            }}
            pagination={{
               clickable: true,
               dynamicBullets: true,
            }}
            navigation={{
               nextEl: '.swiper-button-next-custom',
               prevEl: '.swiper-button-prev-custom',
            }}
            loop={images.length > 1}
            className='w-full h-full package-slider'
         >
            {images.map((image, index) => (
               <SwiperSlide key={index}>
                  <div className='relative w-full h-full'>
                     <img
                        src={image}
                        alt={`${title} - Image ${index + 1}`}
                        className='w-full h-full object-cover'
                     />
                     {/* Gradient Overlay */}
                     <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />
                  </div>
               </SwiperSlide>
            ))}
         </Swiper>

         {/* Custom Navigation Arrows */}
         {images.length > 1 && (
            <>
               <button
                  className='swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-black/90 backdrop-blur-sm p-3 rounded-full hover:bg-white dark:hover:bg-black transition-all opacity-0 group-hover:opacity-100 z-10'
                  aria-label='Previous image'
               >
                  <svg
                     className='w-6 h-6'
                     fill='none'
                     stroke='currentColor'
                     viewBox='0 0 24 24'
                  >
                     <path
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        strokeWidth={2}
                        d='M15 19l-7-7 7-7'
                     />
                  </svg>
               </button>
               <button
                  className='swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 dark:bg-black/90 backdrop-blur-sm p-3 rounded-full hover:bg-white dark:hover:bg-black transition-all opacity-0 group-hover:opacity-100 z-10'
                  aria-label='Next image'
               >
                  <svg
                     className='w-6 h-6'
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
               </button>
            </>
         )}

         {/* Category Badge */}
         <div className='absolute top-6 left-6 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-primary z-10'>
            {category}
         </div>

         {/* Action Buttons */}
         <div className='absolute top-6 right-6 flex gap-3 z-10'>
            <button
               onClick={onToggleFavorite}
               className='bg-white/90 dark:bg-black/90 backdrop-blur-sm p-3 rounded-full hover:bg-white dark:hover:bg-black transition-all'
               aria-label='Add to favorites'
            >
               <Heart
                  className={`w-5 h-5 ${isFavorite
                        ? 'fill-red-500 text-red-500'
                        : 'text-neutral-700 dark:text-neutral-300'
                     }`}
               />
            </button>
            <button
               onClick={onShare}
               className='bg-white/90 dark:bg-black/90 backdrop-blur-sm p-3 rounded-full hover:bg-white dark:hover:bg-black transition-all'
               aria-label='Share package'
            >
               <Share2 className='w-5 h-5 text-neutral-700 dark:text-neutral-300' />
            </button>
         </div>
      </div>
   );
};

export default PackageImageSlider;
