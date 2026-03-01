import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Hotel, Car, Bus, Train, Package, ArrowRight } from 'lucide-react';
import { BOOKING_SERVICES } from '@/constants/mockPackages';

const BookingServices = () => {
   const navigate = useNavigate();

   // Icon mapping for services
   const iconMap = {
      flight: Plane,
      hotel: Hotel,
      car: Car,
      bus: Bus,
      train: Train,
      package: Package
   };

   return (
      <section className='px-4 md:px-8 lg:px-12 xl:px-16 py-16 md:py-24'>
         <div className='text-center mb-12 md:mb-16'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
               Book Your Journey
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
               Choose from our wide range of booking services for a seamless travel experience
            </p>
         </div>

         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8'>
            {BOOKING_SERVICES.map((service) => {
               const IconComponent = iconMap[service.id];
               return (
                  <div
                     key={service.id}
                     onClick={() => navigate(service.route)}
                     className={`group cursor-pointer rounded-2xl bg-gradient-to-br ${service.gradient} p-6 md:p-8 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent ${service.hoverBorder} relative overflow-hidden`}
                  >
                     {/* Background Image */}
                     <div
                        className='absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300'
                        style={{
                           backgroundImage: `url(${service.bgImage})`,
                           backgroundSize: 'cover',
                           backgroundPosition: 'center'
                        }}
                     />

                     <div className='relative z-10'>
                        <div className={`w-16 h-16 md:w-20 md:h-20 ${service.iconBg} rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform`}>
                           <IconComponent className='w-8 h-8 md:w-10 md:h-10 text-white' />
                        </div>
                        <h3 className={`text-xl md:text-2xl font-bold mb-2 md:mb-3 ${service.textColor}`}>
                           {service.title}
                        </h3>
                        <p className={`${service.descColor} leading-relaxed mb-4 md:mb-6 text-sm md:text-base`}>
                           {service.description}
                        </p>
                        <div className={`flex items-center ${service.ctaColor} font-semibold group-hover:gap-3 gap-2 transition-all text-sm md:text-base`}>
                           Book Now
                           <ArrowRight className='w-4 h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform' />
                        </div>
                     </div>
                  </div>
               );
            })}
         </div>
      </section>
   );
};

export default BookingServices;
