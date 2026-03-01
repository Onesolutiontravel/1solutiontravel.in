import React, { useMemo } from 'react';
import { Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import PackageCard from './PackageCard';
import { usePackages } from '@/hooks';

const IndiaTourPackages = () => {
   // Fetch 8 most recent packages
   const queryParams = useMemo(() => ({
      page: 1,
      limit: 8,
      sortBy: 'createdAt',
      sortOrder: 'desc',
   }), []);

   const { data, isLoading, isError, error } = usePackages(queryParams);
   const packages = data?.data?.packages || [];

   return (
      <section className='py-16 md:py-24'>
         {/* Section Header */}
         <div className='px-4 md:px-8 lg:px-12 xl:px-16 text-center mb-12 md:mb-16'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
               North- East India Tour Packages
            </h2>
            <p className='text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto'>
               Explore the incredible diversity of north east india with our carefully curated tour packages.
               From cultural wonders to snow-capped mountains.
            </p>
         </div>

         {/* Packages Grid */}
         <div className='px-4 md:px-8 lg:px-12 xl:px-16'>
            {/* Loading State - Skeleton */}
            {isLoading && (
               <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'>
                  {[...Array(8)].map((_, index) => (
                     <Card key={index} className='overflow-hidden animate-pulse flex flex-col'>
                        {/* Skeleton Image */}
                        <div className='h-44 sm:h-48 bg-neutral-200 dark:bg-neutral-800' />

                        {/* Skeleton Content */}
                        <CardContent className='p-4 sm:p-5 flex-grow'>
                           {/* Skeleton Title */}
                           <div className='h-6 bg-neutral-200 dark:bg-neutral-800 rounded mb-3 w-3/4' />

                           {/* Skeleton Description */}
                           <div className='space-y-2 mb-4'>
                              <div className='h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-full' />
                              <div className='h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-5/6' />
                           </div>

                           {/* Skeleton Highlights */}
                           <div className='flex flex-wrap gap-1.5 mb-4'>
                              <div className='h-6 bg-neutral-200 dark:bg-neutral-800 rounded-full w-20' />
                              <div className='h-6 bg-neutral-200 dark:bg-neutral-800 rounded-full w-24' />
                           </div>
                        </CardContent>

                        {/* Skeleton Footer */}
                        <CardFooter className='pt-3 pb-4 px-4 sm:px-5 border-t'>
                           <div className='flex items-center justify-between w-full'>
                              <div>
                                 <div className='h-3 bg-neutral-200 dark:bg-neutral-800 rounded w-16 mb-1' />
                                 <div className='h-7 bg-neutral-200 dark:bg-neutral-800 rounded w-24' />
                              </div>
                           </div>
                        </CardFooter>
                     </Card>
                  ))}
               </div>
            )}

            {/* Error State */}
            {isError && (
               <div className='text-center py-12'>
                  <p className='text-xl md:text-2xl text-red-500 mb-2'>Failed to load packages</p>
                  <p className='text-muted-foreground text-sm'>
                     {error?.response?.data?.message || 'Please try again later'}
                  </p>
               </div>
            )}

            {/* Empty State */}
            {!isLoading && !isError && packages.length === 0 && (
               <div className='text-center py-12'>
                  <p className='text-xl md:text-2xl text-muted-foreground'>No packages available</p>
                  <p className='text-muted-foreground text-sm mt-2'>Check back soon for new tour packages</p>
               </div>
            )}

            {/* Packages Grid */}
            {!isLoading && !isError && packages.length > 0 && (
               <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6'>
                  {packages.map((pkg) => (
                     <PackageCard key={pkg._id} pkg={pkg} />
                  ))}
               </div>
            )}
         </div>

         {/* View All Packages Button */}
         <div className='text-center mt-12'>
            <Link
               to='/packages'
               className='px-6 py-3 bg-primary dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-primary/90 dark:hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-2'
            >
               View All Packages
               <ArrowRight className='w-5 h-5' />
            </Link>
         </div>
      </section>
   );
};

export default IndiaTourPackages;
