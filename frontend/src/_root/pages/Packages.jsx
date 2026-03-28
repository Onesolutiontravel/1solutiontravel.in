import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Loader2, Compass } from 'lucide-react';
import { PACKAGE_CATEGORIES } from '@/constants/mockPackages';
import { usePackages } from '@/hooks';
import EnquiryForm from '@/components/EnquiryForm';
import PackageCard from '@/components/PackageCard';
import PhoneSubmitDialog from '@/components/marketing/PhoneSubmitDialog';
import PackageHotelRequest from '@/components/booking/PackageHotelRequest';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

const Packages = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  // Read URL parameters on mount and sync with state
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    if (categoryParam && PACKAGE_CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam);
    }

    if (searchParam) {
      setSearchQuery(searchParam);
      setDebouncedSearch(searchParam);
    }
  }, []);

  // Debounce search query and update URL
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1); // Reset to first page when search changes

      // Update URL parameters
      const params = new URLSearchParams();
      if (searchQuery.trim()) {
        params.set('search', searchQuery.trim());
      }
      if (selectedCategory && selectedCategory !== 'All') {
        params.set('category', selectedCategory);
      }
      setSearchParams(params, { replace: true });
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [searchQuery, selectedCategory, setSearchParams]);

  // Build query parameters
  const queryParams = useMemo(() => {
    const params = {
      page,
      limit: 12,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    };

    if (selectedCategory && selectedCategory !== 'All') {
      params.category = selectedCategory;
    }

    if (debouncedSearch.trim()) {
      params.search = debouncedSearch.trim();
    }

    return params;
  }, [selectedCategory, debouncedSearch, page]);

  // Fetch packages using React Query
  const { data, isLoading, isError, error, isFetching } = usePackages(queryParams);

  // Extract packages and pagination from response
  const packages = data?.data?.packages || [];
  const pagination = data?.data?.pagination || {
    currentPage: 1,
    totalPages: 1,
    totalPackages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  };

  // Check if user is currently searching/filtering
  const isSearching = searchQuery !== debouncedSearch;

  return (
    <div className='min-h-screen bg-white dark:bg-black'>
      <SEOHead title={PAGE_SEO['/packages'].title} description={PAGE_SEO['/packages'].description} canonical='https://1solutiontravel.com/packages' />
      {/* Hero Section */}
      <section className='relative min-h-[50vh] flex items-center justify-center z-20 pt-24 pb-8'>
        {/* Background Image */}
        <div
          className='absolute inset-0 z-0'
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2000)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
        </div>

        {/* Content */}
        <div className='relative z-10 container mx-auto px-4 text-center text-white'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4'>
            North- East India Tour Packages
          </h1>
          <p className='text-base md:text-lg lg:text-xl max-w-3xl mx-auto text-gray-200 mb-6 leading-relaxed'>
            Explore the incredible diversity of north east india with our carefully curated tour packages.
            From cultural wonders to snow-capped mountains.
          </p>

          {/* Search Bar */}
          <div className='max-w-2xl mx-auto'>
            <div className='relative'>
              {isSearching || isFetching ? (
                <Loader2 className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 animate-spin' />
              ) : (
                <Search className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400' />
              )}
              <input
                type='text'
                placeholder='Search packages...'
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full pl-12 pr-4 py-3 text-sm md:text-base rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/40 shadow-2xl transition-all'
              />
            </div>
          </div>

          {/* Hotel Request Bar */}
          <div className='mt-6 max-w-6xl mx-auto text-left'>
            <PackageHotelRequest />
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <div className='bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-neutral-200 dark:border-neutral-800 shadow-sm'>
        <div className='container mx-auto px-4 py-3'>
          <div className='flex gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
            {PACKAGE_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setPage(1); // Reset to first page when category changes

                  // Update URL parameters
                  const params = new URLSearchParams();
                  if (category !== 'All') {
                    params.set('category', category);
                  }
                  if (searchQuery.trim()) {
                    params.set('search', searchQuery.trim());
                  }
                  setSearchParams(params, { replace: true });
                }}
                className={`px-4 py-2 text-sm rounded-full font-medium whitespace-nowrap transition-all ${selectedCategory === category
                  ? 'bg-primary text-white dark:bg-white dark:text-black shadow-lg scale-105'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Packages Grid */}
      <div className='px-4 lg:px-0 py-12 md:py-16'>
        {/* Loading State */}
        {isLoading && (
          <div className='flex flex-col items-center justify-center py-20'>
            <Loader2 className='w-12 h-12 animate-spin text-primary mb-4' />
            <p className='text-muted-foreground text-lg'>Loading packages...</p>
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className='text-center py-12'>
            <p className='text-xl md:text-2xl text-red-500 mb-2'>Failed to load packages</p>
            <p className='text-muted-foreground text-sm'>{error?.response?.data?.message || 'Please try again later'}</p>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && packages.length === 0 && (
          <div className='text-center py-12'>
            <p className='text-xl md:text-2xl text-muted-foreground'>No packages found</p>
            <p className='text-muted-foreground text-sm mt-2'>Try adjusting your filters or search query</p>
          </div>
        )}

        {/* Packages List */}
        {!isLoading && !isError && packages.length > 0 && (
          <>
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-6 md:gap-8 lg:px-6 xl:px-8 transition-opacity duration-200 ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
              {packages.map((pkg) => (
                <PackageCard key={pkg._id} pkg={pkg} />
              ))}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className='flex justify-center items-center gap-4 mt-12'>
                <button
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={!pagination.hasPrevPage}
                  className='px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors'
                >
                  Previous
                </button>
                <span className='text-sm text-muted-foreground'>
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>
                <button
                  onClick={() => setPage((prev) => Math.min(pagination.totalPages, prev + 1))}
                  disabled={!pagination.hasNextPage}
                  className='px-4 py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors'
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
            Ready to Start Your Journey?
          </h2>
          <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8'>
            Explore our gallery to see the beautiful destinations our travelers have visited, or get in touch to plan your perfect trip!
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <Link
              to='/gallery'
              className='px-6 py-3 bg-primary dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-primary/90 dark:hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-2'
            >
              <Compass className='w-5 h-5' />
              View Gallery
            </Link>
            <button
              onClick={() => setEnquiryOpen(true)}
              className='px-6 py-3 bg-white dark:bg-neutral-900 text-primary dark:text-white border-2 border-primary dark:border-white rounded-lg font-medium hover:bg-primary/5 dark:hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2'
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      {/* Enquiry Form Dialog */}
      <EnquiryForm open={enquiryOpen} onOpenChange={setEnquiryOpen} />

      {/* Phone Submit Dialog - Shows automatically on page load */}
      <PhoneSubmitDialog
        autoShow={true}
        showDelay={1500}
        campaignId="packages_page_phone_submit"
        title="Get Instant Travel Support"
        description="Share your phone number and let our travel experts help you plan your perfect journey."
      />
    </div>
  );
};

export default Packages;