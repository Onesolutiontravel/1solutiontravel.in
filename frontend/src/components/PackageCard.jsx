
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const PackageCard = ({ pkg }) => {

   const optimizeCloudinaryImage = (url, width = 1000) => {
      if (!url || typeof url !== "string") return url;

      // Check if it's a Cloudinary URL
      if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
         // Insert transformation parameters after /upload/
         return url.replace(
            "/upload/",
            `/upload/q_auto:eco,f_auto,w_${width}/`
         );
      }

      return url;
   };

   return (
      <Link
         to={`/packages/${pkg._id}`}
         className='group block h-full'
      >
         <Card className='h-full flex flex-col overflow-hidden hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2'>
            {/* Package Image */}
            <div className='relative h-48 overflow-hidden flex-shrink-0'>
               <img
                  src={optimizeCloudinaryImage(pkg.images?.[0]) || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800'}
                  alt={pkg.title}
                  className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500'
               />
               <div className='absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent' />

               {/* Category Badge */}
               {pkg.category && (
                  <div className='absolute top-3 left-3'>
                     <Badge className='bg-white/90 dark:bg-black/90 backdrop-blur-sm text-primary border-0 shadow-sm hover:bg-white dark:hover:bg-black text-xs'>
                        {pkg.category}
                     </Badge>
                  </div>
               )}
            </div>

            {/* Package Content */}
            <CardContent className='p-5 flex flex-col flex-grow'>
               {/* Title */}
               <h3 className='text-lg font-bold mb-2 line-clamp-1 group-hover:text-primary transition-colors'>
                  {pkg.title}
               </h3>

               {/* Duration & Location */}
               {pkg.duration && (
                  <div className='flex items-center gap-1.5 mb-2 text-xs text-muted-foreground'>
                     <Calendar className='w-3.5 h-3.5' />
                     <span>{pkg.duration}</span>
                     <span className='mx-1.5'>•</span>
                     <MapPin className='w-3.5 h-3.5' />
                     <span>India</span>
                  </div>
               )}

               {/* Description */}
               <p className='text-muted-foreground text-xs md:text-sm mb-3 line-clamp-2 flex-grow'>
                  {pkg.description}
               </p>

               {/* Highlights */}
               {pkg.highlights && pkg.highlights.length > 0 && (
                  <div className='mb-3'>
                     <div className='flex flex-wrap gap-2'>
                        {pkg.highlights.slice(0, 3).map((highlight, index) => (
                           <Badge
                              key={index}
                              variant='outline'
                              className='bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 text-xs'
                           >
                              {highlight}
                           </Badge>
                        ))}
                     </div>
                  </div>
               )}
            </CardContent>

            {/* Price & CTA Footer */}
            <CardFooter className='pt-3 pb-5 px-5 border-t mt-auto'>
               <div className='flex items-center justify-between w-full'>
                  {pkg.startingPrice ? (
                     <div>
                        <p className='text-[10px] text-muted-foreground'>Starting from</p>
                        <p className='text-xl font-bold text-primary'>
                           ₹{pkg.startingPrice.toLocaleString('en-IN')}
                        </p>
                     </div>
                  ) : (
                     <div>
                        <p className='text-xs text-muted-foreground'></p>
                     </div>
                  )}
                  <div className='flex items-center gap-1.5 text-primary text-sm font-semibold group-hover:gap-2 transition-all'>
                     View Details
                     <ArrowRight className='w-3.5 h-3.5' />
                  </div>
               </div>
            </CardFooter>
         </Card>
      </Link>
   );
};

export default PackageCard;
