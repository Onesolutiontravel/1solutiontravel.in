import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Shield, Award, Globe, ArrowRight } from 'lucide-react';
import { CORE_VALUES } from '@/constants/mockPackages';

const iconMap = {
   Heart,
   Shield,
   Award,
   Globe,
};

const MissionPreview = () => {
   return (
      <section className='px-4 md:px-8 lg:px-12 xl:px-16 py-16 md:py-24'>
         <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
            {/* Left - Image Collage */}
            <div className='relative'>
               <div className='grid grid-cols-2 gap-4'>
                  <div className='space-y-4'>
                     <div className='rounded-2xl overflow-hidden aspect-[3/4]'>
                        <img
                           src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_600/v1770636921/NEPAL_05_u3oern.jpg'
                           alt='Pelling Monasteries'
                           className='w-full h-full object-cover'
                           loading='lazy'
                        />
                     </div>
                     <div className='rounded-2xl overflow-hidden aspect-square'>
                        <img
                           src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_600/v1770636651/BHUTAN_03_nahob6.jpg'
                           alt='Mirik'
                           className='w-full h-full object-cover'
                           loading='lazy'
                        />
                     </div>
                  </div>
                  <div className='space-y-4 pt-8'>
                     <div className='rounded-2xl overflow-hidden aspect-square'>
                        <img
                           src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_600/v1770637066/SIKIM__7_at99ou.jpg'
                           alt='Gangtok Views'
                           className='w-full h-full object-cover'
                           loading='lazy'
                        />
                     </div>
                     <div className='rounded-2xl overflow-hidden aspect-[3/4]'>
                        <img
                           src='https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_600/v1770636632/BHUTAN_05_yyknli.jpg'
                           alt='Namchi'
                           className='w-full h-full object-cover'
                           loading='lazy'
                        />
                     </div>
                  </div>
               </div>

               {/* Floating badge */}
               <div className='absolute -bottom-4 -right-2 sm:bottom-4 sm:right-4 bg-primary text-primary-foreground rounded-2xl p-4 sm:p-5 shadow-xl'>
                  <div className='text-2xl sm:text-3xl font-bold'>10+</div>
                  <div className='text-xs sm:text-sm font-medium opacity-90'>Years of Trust</div>
               </div>
            </div>

            {/* Right - Content */}
            <div>
               <span className='inline-block text-sm font-semibold tracking-widest uppercase text-primary/80 mb-3'>
                  Our Philosophy
               </span>
               <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                  Creating Journeys That Matter
               </h2>
               <p className='text-muted-foreground text-base md:text-lg leading-relaxed mb-8'>
                  At 1 Solution Travel, we believe travel is more than sightseeing — it's about
                  connection, discovery, and creating moments that last a lifetime. With over a
                  decade of expertise in North East India tourism, we craft experiences that
                  respect local cultures and preserve natural beauty.
               </p>

               {/* Core Values Grid */}
               <div className='grid grid-cols-2 gap-4 mb-8'>
                  {CORE_VALUES.map((value) => {
                     const IconComponent = iconMap[value.icon] || Globe;
                     return (
                        <div
                           key={value.title}
                           className='flex items-start gap-3 p-3 rounded-xl bg-muted/50 dark:bg-neutral-900/50'
                        >
                           <div className='w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5'>
                              <IconComponent className='w-4.5 h-4.5 text-primary' />
                           </div>
                           <div>
                              <h4 className='font-semibold text-sm'>{value.title}</h4>
                              <p className='text-xs text-muted-foreground leading-relaxed mt-0.5'>
                                 {value.description.split('.')[0]}.
                              </p>
                           </div>
                        </div>
                     );
                  })}
               </div>

               <Link
                  to='/about-us'
                  className='inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-colors duration-200 shadow-lg hover:shadow-xl hover:shadow-green-500/40'
               >
                  More About Us
                  <ArrowRight className='w-4 h-4' />
               </Link>
            </div>
         </div>
      </section>
   );
};

export default MissionPreview;
