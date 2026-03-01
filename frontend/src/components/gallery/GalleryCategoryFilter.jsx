import React from 'react';
import { Button } from '@/components/ui/button';

/**
 * GalleryCategoryFilter Component
 * Displays category filter buttons with loading state
 */
const GalleryCategoryFilter = ({
   categories = [],
   selectedCategory,
   onCategoryChange,
   loading = false,
}) => {
   if (loading) {
      return (
         <div className='bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800 shadow-sm'>
            <div className='container mx-auto px-4 py-3'>
               <div className='flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
                  {/* Loading Skeleton */}
                  {[1, 2, 3, 4].map((i) => (
                     <div
                        key={i}
                        className='h-9 w-24 bg-neutral-200 dark:bg-neutral-800 rounded-full animate-pulse'
                     />
                  ))}
               </div>
            </div>
         </div>
      );
   }

   return (
      <div className='bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-800 shadow-sm'>
         <div className='container mx-auto px-4 py-3'>
            <div className='flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
               {categories.map((category) => {
                  const isSelected = selectedCategory === category;

                  return (
                     <Button
                        key={category}
                        onClick={() => onCategoryChange(category)}
                        variant={isSelected ? 'default' : 'outline'}
                        size="sm"
                        className={`
                           rounded-full font-medium whitespace-nowrap transition-all
                           ${isSelected
                              ? 'bg-primary text-white dark:bg-white dark:text-black shadow-lg scale-105'
                              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800 border-neutral-200 dark:border-neutral-700'
                           }
                        `}
                     >
                        {category}
                     </Button>
                  );
               })}
            </div>

            {/* Helper Text */}
            {categories.length === 1 && (
               <p className='text-xs text-muted-foreground mt-2 text-center'>
                  No categories available yet
               </p>
            )}
         </div>
      </div>
   );
};

export default GalleryCategoryFilter;
