import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Calendar, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

/**
 * GalleryImageModal Component
 * Displays gallery item details in a modal with image carousel support
 */
const GalleryImageModal = ({ image, onClose }) => {
   const [currentImageIndex, setCurrentImageIndex] = useState(0);

   if (!image) return null;

   // Handle both single image and multiple images
   const images = Array.isArray(image.images) ? image.images :
      image.image ? [image.image] : [];

   const hasMultipleImages = images.length > 1;

   const handlePreviousImage = (e) => {
      e.stopPropagation();
      setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
   };

   const handleNextImage = (e) => {
      e.stopPropagation();
      setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
   };

   return (
      <Dialog open={!!image} onOpenChange={onClose}>
         <DialogContent className='max-w-6xl max-h-[95vh] p-0 gap-0 overflow-hidden'>
            <div className='grid md:grid-cols-[1.2fr,1fr] gap-0 h-full'>
               {/* Image Side with Carousel */}
               <div className='relative bg-neutral-100 dark:bg-neutral-800 min-h-[300px] md:min-h-[600px] flex items-center justify-center'>
                  {/* Main Image */}
                  <img
                     src={images[currentImageIndex]}
                     alt={`${image.title} - Image ${currentImageIndex + 1}`}
                     className='w-full h-full object-contain'
                  />

                  {/* Category Badge */}
                  <Badge
                     variant="secondary"
                     className='absolute top-4 left-4 bg-background/95 backdrop-blur-sm shadow-lg'
                  >
                     {image.category}
                  </Badge>

                  {/* Image Counter */}
                  {hasMultipleImages && (
                     <Badge
                        variant="secondary"
                        className='absolute top-4 right-4 bg-background/95 backdrop-blur-sm shadow-lg'
                     >
                        {currentImageIndex + 1} / {images.length}
                     </Badge>
                  )}

                  {/* Navigation Arrows */}
                  {hasMultipleImages && (
                     <>
                        <Button
                           onClick={handlePreviousImage}
                           variant="secondary"
                           size="icon"
                           className='absolute left-4 top-1/2 -translate-y-1/2 bg-background/95 hover:bg-background shadow-lg rounded-full'
                        >
                           <ChevronLeft className='w-5 h-5' />
                        </Button>
                        <Button
                           onClick={handleNextImage}
                           variant="secondary"
                           size="icon"
                           className='absolute right-4 top-1/2 -translate-y-1/2 bg-background/95 hover:bg-background shadow-lg rounded-full'
                        >
                           <ChevronRight className='w-5 h-5' />
                        </Button>
                     </>
                  )}

                  {/* Thumbnail Strip */}
                  {hasMultipleImages && (
                     <div className='absolute bottom-4 left-0 right-0 flex justify-center px-4'>
                        <ScrollArea className='w-full max-w-md'>
                           <div className='flex gap-2 pb-2'>
                              {images.map((img, index) => (
                                 <Button
                                    key={index}
                                    variant="ghost"
                                    className={`flex-shrink-0 w-16 h-16 p-0 rounded-lg overflow-hidden border-2 transition-all ${index === currentImageIndex
                                       ? 'border-primary scale-110 ring-2 ring-primary'
                                       : 'border-transparent opacity-60 hover:opacity-100'
                                       }`}
                                    onClick={(e) => {
                                       e.stopPropagation();
                                       setCurrentImageIndex(index);
                                    }}
                                 >
                                    <img
                                       src={img}
                                       alt={`Thumbnail ${index + 1}`}
                                       className='w-full h-full object-cover'
                                    />
                                 </Button>
                              ))}
                           </div>
                        </ScrollArea>
                     </div>
                  )}
               </div>

               {/* Details Side with Scroll */}
               <div className='flex flex-col'>
                  <DialogHeader className='p-6 pb-4'>
                     <DialogTitle className='text-2xl font-bold'>{image.title}</DialogTitle>
                  </DialogHeader>

                  <Separator />

                  <ScrollArea className='flex-1 px-6'>
                     <div className='py-6 space-y-6'>
                        {/* Metadata */}
                        <div className='space-y-3'>
                           <div className='flex items-start gap-3'>
                              <MapPin className='w-5 h-5 text-primary flex-shrink-0 mt-0.5' />
                              <div className='flex-1'>
                                 <p className='text-xs text-muted-foreground mb-1'>Location</p>
                                 <p className='text-sm font-medium'>{image.location}</p>
                              </div>
                           </div>

                           <div className='flex items-start gap-3'>
                              <Calendar className='w-5 h-5 text-primary flex-shrink-0 mt-0.5' />
                              <div className='flex-1'>
                                 <p className='text-xs text-muted-foreground mb-1'>Date</p>
                                 <p className='text-sm font-medium'>{image.date}</p>
                              </div>
                           </div>

                           {image.clientName && (
                              <div className='flex items-start gap-3'>
                                 <User className='w-5 h-5 text-primary flex-shrink-0 mt-0.5' />
                                 <div className='flex-1'>
                                    <p className='text-xs text-muted-foreground mb-1'>Client</p>
                                    <p className='text-sm font-medium'>{image.clientName}</p>
                                 </div>
                              </div>
                           )}
                        </div>

                        {/* Description */}
                        {image.description && (
                           <>
                              <Separator />
                              <div>
                                 <h4 className='text-sm font-semibold mb-2'>Description</h4>
                                 <p className='text-sm text-muted-foreground leading-relaxed'>
                                    {image.description}
                                 </p>
                              </div>
                           </>
                        )}

                        {/* Tags */}
                        {image.tags && image.tags.length > 0 && (
                           <>
                              <Separator />
                              <div>
                                 <h4 className='text-sm font-semibold mb-3'>Tags</h4>
                                 <div className='flex flex-wrap gap-2'>
                                    {image.tags.map((tag, index) => (
                                       <Badge key={index} variant="secondary">
                                          {tag}
                                       </Badge>
                                    ))}
                                 </div>
                              </div>
                           </>
                        )}

                        {/* Batch Information */}
                        {image.batch && (
                           <>
                              <Separator />
                              <div>
                                 <h4 className='text-sm font-semibold mb-2'>Batch</h4>
                                 <Badge variant="outline">{image.batch}</Badge>
                              </div>
                           </>
                        )}
                     </div>
                  </ScrollArea>

                  <Separator />

                  {/* Actions */}
                  <div className='p-6 pt-4'>
                     <Button onClick={onClose} className='w-full'>
                        Close
                     </Button>
                  </div>
               </div>
            </div>
         </DialogContent>
      </Dialog>
   );
};

export default GalleryImageModal;
