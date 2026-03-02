import React, { useState, useEffect } from 'react';
import { MapPin, Calendar, Search, Image as ImageIcon, X } from 'lucide-react';
import { useGetAllGalleryItems } from '@/hooks';
import { GalleryCategoryFilter } from '@/components/gallery';
import { Link } from 'react-router-dom';
import { LayoutGrid } from '@/components/ui/layout-grid';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

// Utility function to optimize Cloudinary images for thumbnails
const optimizeCloudinaryUrl = (url) => {
   if (!url || !url.includes('cloudinary.com')) return url;

   // Insert Cloudinary transformations after /upload/ for grid thumbnails
   const transformations = 'q_auto:eco,f_auto,w_1200';
   return url.replace('/upload/', `/upload/${transformations}/`);
};

// Utility function for high-quality images in dialog
const getFullQualityCloudinaryUrl = (url) => {
   if (!url || !url.includes('cloudinary.com')) return url;

   // Insert Cloudinary transformations for dialog - higher quality and larger size
   const transformations = 'q_auto:good,f_auto,w_2400';
   return url.replace('/upload/', `/upload/${transformations}/`);
};

const Gallery = () => {
   const [selectedCategory, setSelectedCategory] = useState('All');
   const [searchQuery, setSearchQuery] = useState('');
   const [debouncedSearch, setDebouncedSearch] = useState('');
   const [selectedImage, setSelectedImage] = useState(null);
   const [page, setPage] = useState(1);
   const [limit] = useState(12);

   // Debounce search query
   useEffect(() => {
      const timer = setTimeout(() => {
         setDebouncedSearch(searchQuery);
         setPage(1); // Reset to first page when search changes
      }, 500);

      return () => clearTimeout(timer);
   }, [searchQuery]);

   // Build query params for API
   const queryParams = {
      page,
      limit,
      sortBy: 'createdAt',
      sortOrder: 'desc',
      isActive: true, // Only show active items on public page
   };

   if (debouncedSearch) queryParams.search = debouncedSearch;
   if (selectedCategory && selectedCategory !== 'All') queryParams.category = selectedCategory;

   // Fetch gallery items
   const {
      data: galleryData,
      isLoading: loadingItems,
      isError: itemsError,
   } = useGetAllGalleryItems(queryParams);

   const galleryItems = galleryData?.data || [];
   const totalItems = galleryData?.pagination?.totalItems || 0;
   const currentPage = galleryData?.pagination?.currentPage || 1;
   const totalPages = galleryData?.pagination?.totalPages || 1;

   // Hardcoded categories
   const categories = [
      'All',
      'Adventure',
      'Cultural',
      'Beach',
      'Mountain',
      'Wildlife',
      'Heritage',
      'Spiritual',
      'Nature',
   ];

   // Filter gallery items (already filtered by API, but kept for client-side refinement if needed)
   const filteredImages = galleryItems;

   // Transform gallery items into card format for LayoutGrid
   const cards = filteredImages.map((item, index) => ({
      id: item._id,
      title: item.title,
      item: item, // Store full item for modal
      hoverContent: (
         <div className="text-white">
            <h3 className="font-bold text-lg mb-1 line-clamp-1">{item.title}</h3>
            <div className="flex items-center gap-2 text-white/90 text-sm">
               <MapPin className="w-3.5 h-3.5" />
               <span className="line-clamp-1">{item.location}</span>
            </div>
         </div>
      ),
      className: index % 4 === 0 || index % 4 === 3 ? "md:col-span-2" : "col-span-1",
      thumbnail: optimizeCloudinaryUrl(item.image) || '',
      category: item.category,
   }));

   // Handle category change
   const handleCategoryChange = (category) => {
      setSelectedCategory(category);
      setPage(1); // Reset to first page when filter changes
   };

   return (
      <div className='min-h-screen bg-white dark:bg-black'>
         <SEOHead title={PAGE_SEO['/gallery'].title} description={PAGE_SEO['/gallery'].description} canonical='https://1solutiontravel.com/gallery' />
         {/* Hero Section */}
         <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
            {/* Background Image with Overlay */}
            <div
               className='absolute inset-0 z-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
               }}
            >
               <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </div>

            {/* Content */}
            <div className='relative z-10 container mx-auto px-4 text-center text-white pt-20'>
               <div className='flex items-center justify-center gap-3 mb-4'>
                  {/* <ImageIcon className='w-8 h-8 md:w-10 md:h-10' /> */}
                  <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold'>
                     Travel Gallery
                  </h1>
               </div>
               <p className='text-base md:text-lg lg:text-xl max-w-3xl mx-auto text-gray-200 mb-6 leading-relaxed'>
                  Explore stunning moments captured by our travelers around the world. Get inspired for your next adventure!
               </p>

               {/* Search Bar */}
               <div className='max-w-2xl mx-auto'>
                  <div className='relative'>
                     <Search className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400' />
                     <input
                        type='text'
                        placeholder='Search by location, title, or description...'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className='w-full pl-12 pr-4 py-3 text-sm md:text-base rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/40 shadow-2xl transition-all'
                     />
                  </div>
               </div>
            </div>
         </section>

         {/* Category Filter */}
         <GalleryCategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
         />

         {/* Gallery Grid */}
         <div className='px-4 lg:px-0 '>
            {loadingItems ? (
               <div className='text-center py-12'>
                  <div className='h-12 w-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4'></div>
                  <p className='text-muted-foreground'>Loading gallery...</p>
               </div>
            ) : itemsError ? (
               <div className='text-center py-12'>
                  <ImageIcon className='w-16 h-16 mx-auto text-red-500 mb-4' />
                  <p className='text-xl md:text-2xl text-red-600 mb-2'>Failed to load gallery</p>
                  <p className='text-muted-foreground text-sm'>Please try again later</p>
               </div>
            ) : filteredImages.length === 0 ? (
               <div className='text-center py-12'>
                  <ImageIcon className='w-16 h-16 mx-auto text-muted-foreground mb-4' />
                  <p className='text-xl md:text-2xl text-muted-foreground mb-2'>No images found</p>
                  <p className='text-muted-foreground text-sm'>Try adjusting your filters or search query</p>
               </div>
            ) : (
               <>
                  {/* LayoutGrid Component */}
                  <div className="max-w-7xl mx-auto px-4">
                     <LayoutGrid
                        cards={cards}
                        onCardClick={(card) => setSelectedImage(card.item)}
                     />
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                     <div className='flex items-center justify-center gap-2 mt-12'>
                        <button
                           onClick={() => {
                              setPage(Math.max(1, currentPage - 1));
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                           }}
                           disabled={currentPage === 1}
                           className='px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
                        >
                           Previous
                        </button>

                        <div className='flex items-center gap-2'>
                           {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                              let pageNum;
                              if (totalPages <= 5) {
                                 pageNum = i + 1;
                              } else if (currentPage <= 3) {
                                 pageNum = i + 1;
                              } else if (currentPage >= totalPages - 2) {
                                 pageNum = totalPages - 4 + i;
                              } else {
                                 pageNum = currentPage - 2 + i;
                              }

                              return (
                                 <button
                                    key={pageNum}
                                    onClick={() => {
                                       setPage(pageNum);
                                       window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className={`px-4 py-2 rounded-lg transition-colors ${currentPage === pageNum
                                       ? 'bg-primary text-white'
                                       : 'border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                                       }`}
                                 >
                                    {pageNum}
                                 </button>
                              );
                           })}
                        </div>

                        <button
                           onClick={() => {
                              setPage(Math.min(totalPages, currentPage + 1));
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                           }}
                           disabled={currentPage === totalPages}
                           className='px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
                        >
                           Next
                        </button>
                     </div>
                  )}
               </>
            )}
         </div>

         {/* Call to Action Section */}
         <section className='bg-gradient-to-r from-primary/5 to-primary/10 dark:from-black dark:to-black py-12 md:py-16 border-t border-neutral-200 dark:border-neutral-800'>
            <div className='container mx-auto px-4 text-center'>
               <h2 className='text-2xl md:text-3xl font-bold mb-4'>
                  Ready to Create Your Own Story?
               </h2>
               <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8'>
                  Join thousands of happy travelers who've explored the world with us. Your adventure awaits!
               </p>
               <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                  <Link
                     to='/packages'
                     className='px-6 py-3 bg-primary dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-primary/90 dark:hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-2'
                  >
                     <ImageIcon className='w-5 h-5' />
                     Explore Packages
                  </Link>
                  <Link
                     to='/contact-us'
                     className='px-6 py-3 bg-white dark:bg-neutral-900 text-primary dark:text-white border-2 border-primary dark:border-white rounded-lg font-medium hover:bg-primary/5 dark:hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2'
                  >
                     Contact Us
                  </Link>
               </div>
            </div>
         </section>

         {/* Image Modal Dialog */}
         <Dialog open={!!selectedImage} onOpenChange={(open) => !open && setSelectedImage(null)}>
            <DialogContent className="max-w-5xl max-h-[90vh] p-0 overflow-hidden">
               {selectedImage && (
                  <div className="relative">
                     {/* Image Section */}
                     <div className="relative w-full h-[50vh] md:h-[60vh] bg-neutral-100 dark:bg-neutral-900">
                        <img
                           src={getFullQualityCloudinaryUrl(selectedImage.image) || ''}
                           alt={selectedImage.title}
                           className="w-full h-full object-contain"
                        />

                        {/* Category Badge */}
                        <div className="absolute top-4 left-4 bg-white/90 dark:bg-black/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-semibold text-primary">
                           {selectedImage.category}
                        </div>
                     </div>

                     {/* Content Section */}
                     <div className="p-6 space-y-4">
                        <div>
                           <h2 className="text-2xl md:text-3xl font-bold mb-2">
                              {selectedImage.title}
                           </h2>
                           <div className="flex items-center gap-2 text-muted-foreground">
                              <MapPin className="w-4 h-4" />
                              <span>{selectedImage.location}</span>
                           </div>
                        </div>

                        <p className="text-muted-foreground leading-relaxed">
                           {selectedImage.description}
                        </p>

                        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2 border-t">
                           <Calendar className="w-4 h-4" />
                           <span>{selectedImage.date}</span>
                        </div>
                     </div>
                  </div>
               )}
            </DialogContent>
         </Dialog>
      </div>
   );
};

export default Gallery;
