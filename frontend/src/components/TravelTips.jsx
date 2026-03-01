import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Tag } from 'lucide-react';
import { TRAVEL_TIPS } from '@/constants/mockPackages';

const TravelTips = () => {
   const [featured, ...rest] = TRAVEL_TIPS;

   return (
      <section className='px-4 md:px-8 lg:px-12 xl:px-16 py-16 md:py-24'>
         {/* Section Header */}
         <div className='text-center mb-12 md:mb-16'>
            <span className='inline-block text-sm font-semibold tracking-widest uppercase text-primary/80 mb-3'>
               From Our Journal
            </span>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
               Travel Tips &amp; Stories
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
               Expert advice, hidden gems, and inspiring travel stories to help you
               plan your next adventure
            </p>
         </div>

         {/* Blog Grid - Featured + 3 smaller */}
         <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8'>
            {/* Featured Article (large) */}
            <Link
               to='/packages'
               className='group relative overflow-hidden rounded-2xl bg-muted/30 dark:bg-neutral-900/50 h-[420px] sm:h-[500px] lg:h-[600px]'
            >
               <div className='relative w-full h-full overflow-hidden'>
                  <img
                     src={featured.image}
                     alt={featured.title}
                     className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                     loading='lazy'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent' />

                  {/* Category badge */}
                  <div className='absolute top-4 left-4'>
                     <span className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-semibold'>
                        <Tag className='w-3 h-3' />
                        {featured.category}
                     </span>
                  </div>

                  {/* Content at bottom */}
                  <div className='absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-7'>
                     <h3 className='text-white text-xl sm:text-2xl font-bold leading-tight mb-2 group-hover:underline decoration-2 underline-offset-4'>
                        {featured.title}
                     </h3>
                     <p className='text-white/70 text-sm sm:text-base leading-relaxed line-clamp-2 mb-3'>
                        {featured.excerpt}
                     </p>
                     <div className='flex items-center gap-4 text-white/60 text-xs sm:text-sm'>
                        <span className='flex items-center gap-1.5'>
                           <Clock className='w-3.5 h-3.5' />
                           {featured.readTime}
                        </span>
                        <span>{featured.date}</span>
                     </div>
                  </div>
               </div>
            </Link>

            {/* Right column - 3 smaller articles with equal heights */}
            <div className='flex flex-col gap-4 lg:gap-5 h-[420px] sm:h-[500px] lg:h-[600px]'>
               {rest.map((tip) => (
                  <Link
                     key={tip.id}
                     to='/packages'
                     className='group flex gap-3 sm:gap-4 rounded-2xl bg-muted/30 dark:bg-neutral-900/50 overflow-hidden hover:bg-muted/50 dark:hover:bg-neutral-900/80 transition-colors duration-200 flex-1 min-h-0'
                  >
                     {/* Thumbnail */}
                     <div className='relative w-28 sm:w-36 md:w-40 lg:w-44 shrink-0 overflow-hidden'>
                        <img
                           src={tip.image}
                           alt={tip.title}
                           className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                           loading='lazy'
                        />
                     </div>

                     {/* Content */}
                     <div className='py-3 sm:py-4 pr-3 sm:pr-4 flex flex-col justify-center min-w-0 flex-1'>
                        <span className='inline-flex items-center gap-1 text-primary text-xs font-semibold mb-1.5 w-fit'>
                           <Tag className='w-3 h-3' />
                           {tip.category}
                        </span>
                        <h3 className='font-semibold text-sm sm:text-base leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors'>
                           {tip.title}
                        </h3>
                        <p className='text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2 mb-2 hidden sm:block'>
                           {tip.excerpt}
                        </p>
                        <div className='flex items-center gap-3 text-muted-foreground text-xs mt-auto'>
                           <span className='flex items-center gap-1'>
                              <Clock className='w-3 h-3' />
                              {tip.readTime}
                           </span>
                           <span>{tip.date}</span>
                        </div>
                     </div>
                  </Link>
               ))}
            </div>
         </div>
      </section>
   );
};

export default TravelTips;
