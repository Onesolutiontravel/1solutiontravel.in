import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode } from 'swiper/modules'
import { TESTIMONIALS_DATA } from '@/constants/mockPackages'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/free-mode'

const Testimonials = () => {

   const QuoteIcon = () => (
      <svg width='44' height='40' viewBox='0 0 44 40' fill='none' xmlns='http://www.w3.org/2000/svg'>
         <path
            d='M33.172 5.469q2.555 0 4.547 1.547a7.4 7.4 0 0 1 2.695 4.007q.47 1.711.469 3.61 0 2.883-1.125 5.86a22.8 22.8 0 0 1-3.094 5.577 33 33 0 0 1-4.57 4.922A35 35 0 0 1 26.539 35l-3.398-3.398q5.296-4.243 7.218-6.563 1.946-2.32 2.016-4.617-2.86-.329-4.781-2.461-1.923-2.133-1.922-4.992 0-3.117 2.18-5.297 2.202-2.203 5.32-2.203m-20.625 0q2.555 0 4.547 1.547a7.4 7.4 0 0 1 2.695 4.007q.47 1.711.469 3.61 0 2.883-1.125 5.86a22.8 22.8 0 0 1-3.094 5.577 33 33 0 0 1-4.57 4.922A35 35 0 0 1 5.914 35l-3.398-3.398q5.296-4.243 7.218-6.563 1.946-2.32 2.016-4.617-2.86-.329-4.781-2.461-1.922-2.133-1.922-4.992 0-3.117 2.18-5.297 2.202-2.203 5.32-2.203'
            fill='currentColor'
            className='text-primary'
         />
      </svg>
   )

   const StarIcon = () => (
      <svg width='16' height='15' viewBox='0 0 16 15' fill='none' xmlns='http://www.w3.org/2000/svg'>
         <path
            d='M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z'
            fill='#FF532E'
         />
      </svg>
   )

   return (
      <section className='w-full px-0 py-16 md:py-24 overflow-hidden'>
         <div className='text-center px-4 mb-12 md:mb-16'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4'>
               What Our Travelers Say
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
               Join thousands of happy travelers who transformed their vacation dreams into reality with us
            </p>
         </div>

         <div className='w-full'>
            <Swiper
               modules={[Autoplay, FreeMode]}
               spaceBetween={24}
               slidesPerView={1}
               loop={true}
               speed={3000}
               freeMode={{
                  enabled: true,
                  momentum: false,
               }}
               autoplay={{
                  delay: 0,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
               }}
               allowTouchMove={false}
               breakpoints={{
                  640: {
                     slidesPerView: 2,
                     spaceBetween: 20,
                  },
                  1024: {
                     slidesPerView: 3,
                     spaceBetween: 24,
                  },
                  1280: {
                     slidesPerView: 4,
                     spaceBetween: 24,
                  },
               }}
               className='testimonials-swiper px-4'
            >
               {TESTIMONIALS_DATA.map((testimonial) => (
                  <SwiperSlide key={testimonial.id}>
                     <div className='h-full flex flex-col items-start border border-border bg-card text-card-foreground p-6 rounded-2xl hover:shadow-xl hover:shadow-green-500/20 transition-all duration-300'>
                        <QuoteIcon />

                        <div className='flex items-center justify-center mt-4 gap-1'>
                           {[...Array(testimonial.rating)].map((_, index) => (
                              <StarIcon key={index} />
                           ))}
                        </div>

                        <p className='text-sm md:text-base mt-4 text-muted-foreground leading-relaxed flex-grow min-h-[120px]'>
                           {testimonial.text}
                        </p>

                        <div className='flex flex-col gap-2 mt-6 w-full pt-4 border-t border-border'>
                           <h3 className='text-base md:text-lg font-semibold'>{testimonial.name}</h3>
                           <p className='text-xs md:text-sm text-primary font-medium bg-primary/10 px-3 py-1.5 rounded-full inline-block w-fit'>
                              {testimonial.role}
                           </p>
                        </div>
                     </div>
                  </SwiperSlide>
               ))}
            </Swiper>
         </div>
      </section>
   )
}

export default Testimonials
