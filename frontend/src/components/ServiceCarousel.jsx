import React, { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Plane, Train, Car, Bus, Hotel } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/**
 * ServiceCarousel Component
 * 
 * A reusable, scalable carousel component for displaying services
 * Manages its own mock data and can be controlled via options
 * 
 * @param {Object} options - Configuration options
 * @param {number} options.autoPlayInterval - Auto-play interval in ms (default: 5000)
 * @param {boolean} options.showDots - Show dot indicators (default: true)
 * @param {boolean} options.showNavButtons - Show prev/next buttons (default: true)
 * @param {boolean} options.autoPlay - Enable auto-play (default: true)
 * @param {string} options.className - Additional CSS classes
 */
const ServiceCarousel = ({
   options = {
      autoPlayInterval: 5000,
      showDots: true,
      showNavButtons: true,
      autoPlay: true,
      className: '',
   }
}) => {
   const navigate = useNavigate();
   const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

   // Mock Services Data - Controlled by ServiceCarousel
   const services = [
      {
         icon: <Plane className='w-12 h-12' />,
         title: 'Flight Booking',
         description: 'Book domestic and international flights at the best prices with instant confirmation.',
         color: 'blue',
         gradient: 'from-blue-500 to-blue-600',
         bgGradient: 'from-blue-50 to-blue-100 dark:from-blue-950/50 dark:to-blue-900/30',
         image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000',
         link: '/flight-booking'
      },
      {
         icon: <Train className='w-12 h-12' />,
         title: 'Train Booking',
         description: 'Travel comfortably across India with multiple class options and instant confirmation.',
         color: 'purple',
         gradient: 'from-purple-500 to-purple-600',
         bgGradient: 'from-purple-50 to-purple-100 dark:from-purple-950/50 dark:to-purple-900/30',
         image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000',
         link: '/trains'
      },
      {
         icon: <Bus className='w-12 h-12' />,
         title: 'Bus Booking',
         description: 'Reliable bus services with comfortable seating and convenient timings across routes.',
         color: 'green',
         gradient: 'from-green-500 to-green-600',
         bgGradient: 'from-green-50 to-green-100 dark:from-green-950/50 dark:to-green-900/30',
         image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2000',
         link: '/bus-booking'
      },
      {
         icon: <Car className='w-12 h-12' />,
         title: 'Car Booking',
         description: 'Rent a car from our wide selection with flexible plans and 24/7 assistance.',
         color: 'orange',
         gradient: 'from-orange-500 to-orange-600',
         bgGradient: 'from-orange-50 to-orange-100 dark:from-orange-950/50 dark:to-orange-900/30',
         image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2000',
         link: '/car-booking'
      },
      {
         icon: <Hotel className='w-12 h-12' />,
         title: 'Hotel Booking',
         description: 'Find perfect accommodation from budget to luxury hotels with best price guarantee.',
         color: 'rose',
         gradient: 'from-rose-500 to-rose-600',
         bgGradient: 'from-rose-50 to-rose-100 dark:from-rose-950/50 dark:to-rose-900/30',
         image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000',
         link: '/hotels'
      },
   ];
   // Merge default options with provided options
   const {
      autoPlayInterval = 5000,
      showDots = true,
      showNavButtons = true,
      autoPlay = true,
      className = '',
   } = options;

   // Auto-scroll services carousel
   useEffect(() => {
      if (!autoPlay || services.length <= 1) return;

      const interval = setInterval(() => {
         setCurrentServiceIndex((prevIndex) => (prevIndex + 1) % services.length);
      }, autoPlayInterval);

      return () => clearInterval(interval);
   }, [autoPlay, autoPlayInterval, services.length]);

   // Navigate to previous service
   const handlePrevService = () => {
      setCurrentServiceIndex((prevIndex) =>
         prevIndex === 0 ? services.length - 1 : prevIndex - 1
      );
   };

   // Navigate to next service
   const handleNextService = () => {
      setCurrentServiceIndex((prevIndex) => (prevIndex + 1) % services.length);
   };

   // Handle direct navigation to service
   const handleServiceClick = (service) => {
      if (service.link) {
         navigate(service.link);
      }
   };

   // Handle dot click
   const handleDotClick = (index) => {
      setCurrentServiceIndex(index);
   };

   if (!services || services.length === 0) {
      return null;
   }

   return (
      <div className={`relative w-full ${className}`}>
         {/* Service Card */}
         <div className='overflow-hidden rounded-2xl'>
            <div
               className='flex transition-transform duration-700 ease-in-out'
               style={{ transform: `translateX(-${currentServiceIndex * 100}%)` }}
            >
               {services.map((service, index) => (
                  <div
                     key={index}
                     className='w-full flex-shrink-0 px-2'
                  >
                     <div
                        onClick={() => handleServiceClick(service)}
                        className='group cursor-pointer rounded-2xl relative overflow-hidden shadow-2xl border-2 border-neutral-200/50 dark:border-neutral-700/50'
                     >
                        {/* Background Image with Overlay */}
                        <div
                           className='absolute inset-0 z-0'
                           style={{
                              backgroundImage: `url(${service.image})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                           }}
                        >
                           <div className='absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/60 dark:from-black/90 dark:via-black/80 dark:to-black/70' />
                        </div>

                        {/* Content */}
                        <div className='relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 p-8 md:p-12 lg:p-16'>
                           {/* Icon */}
                           <div className={`w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center flex-shrink-0 text-white shadow-2xl`}>
                              {service.icon}
                           </div>

                           {/* Content */}
                           <div className='flex-1 text-center md:text-left'>
                              <h3 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 text-white'>
                                 {service.title}
                              </h3>
                              <p className='text-gray-200 leading-relaxed mb-5 md:mb-6 text-sm md:text-base lg:text-lg'>
                                 {service.description}
                              </p>
                              <button className={`inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r ${service.gradient} text-white rounded-lg font-semibold shadow-xl text-sm md:text-base hover:shadow-2xl transition-all hover:scale-105`}>
                                 Book Now
                                 <ArrowLeft className='w-4 h-4 md:w-5 md:h-5 rotate-180' />
                              </button>
                           </div>
                        </div>

                        {/* Decorative Pattern Overlay */}
                        <div className='absolute inset-0 opacity-5 pointer-events-none z-[1]'>
                           <div className='absolute inset-0' style={{
                              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                              backgroundSize: '30px 30px',
                           }} />
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Dots Indicator */}
         {showDots && services.length > 1 && (
            <div className='flex justify-center gap-2 mt-6'>
               {services.map((_, index) => (
                  <button
                     key={index}
                     onClick={() => handleDotClick(index)}
                     className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentServiceIndex
                        ? 'bg-primary w-8'
                        : 'bg-neutral-300 dark:bg-neutral-700 hover:bg-neutral-400 dark:hover:bg-neutral-600'
                        }`}
                     aria-label={`Go to service ${index + 1}`}
                  />
               ))}
            </div>
         )}
      </div>
   );
};

export default ServiceCarousel;
