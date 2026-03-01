import React from 'react';
import { Shield, BadgeCheck, Headphones, RefreshCcw, Star, MapPin } from 'lucide-react';
import { TRUST_BADGES } from '@/constants/mockPackages';

const iconMap = {
   Shield,
   BadgeCheck,
   HeadphonesIcon: Headphones,
   RefreshCcw,
   Star,
   MapPin,
};

const TrustBadges = () => {
   return (
      <section className='py-12 md:py-16 border-y border-border/50'>
         <div className='px-4 md:px-8 lg:px-12 xl:px-16'>
            {/* Section Label */}
            <div className='text-center mb-8 md:mb-10'>
               <p className='text-sm font-semibold tracking-widest uppercase text-muted-foreground'>
                  Trusted by 29,000+ Travelers Across India
               </p>
            </div>

            {/* Badges Grid */}
            <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8'>
               {TRUST_BADGES.map((badge) => {
                  const IconComponent = iconMap[badge.icon] || Shield;
                  return (
                     <div
                        key={badge.title}
                        className='flex flex-col items-center text-center gap-2.5 group'
                     >
                        <div className='w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200'>
                           <IconComponent className='w-5.5 h-5.5 text-primary' />
                        </div>
                        <div>
                           <h4 className='font-semibold text-sm'>{badge.title}</h4>
                           <p className='text-xs text-muted-foreground mt-0.5'>
                              {badge.description}
                           </p>
                        </div>
                     </div>
                  );
               })}
            </div>
         </div>
      </section>
   );
};

export default TrustBadges;
