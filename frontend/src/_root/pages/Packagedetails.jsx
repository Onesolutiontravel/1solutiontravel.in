import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar as CalendarIcon,
  ArrowLeft,
  Check,
  Clock,
  Phone,
  Mail,
  Loader2,
} from 'lucide-react';
import PackageImageSlider from '@/components/PackageImageSlider';
import ServiceCarousel from '@/components/ServiceCarousel';
import { usePackage } from '@/hooks';
import PassengerSelector from '@/components/booking/PassengerSelector';
import BookingConfirmationDialog from '@/components/booking/BookingConfirmationDialog';
import BookingSuccessDialog from '@/components/booking/BookingSuccessDialog';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { useAuth } from '@/context';
import { useSubmitPackageRequest } from '@/hooks/mutations/packageRequestMutation';
import { toast } from 'sonner';
import { SEOHead } from '@/components';
import { getTouristTripSchema } from '@/utils/seo';

const Packagedetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [isFavorite, setIsFavorite] = useState(false);
  const [passengers, setPassengers] = useState({ adults: 1, children: 0, seniors: 0 });
  const [travelDate, setTravelDate] = useState(null);
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [bookingReference, setBookingReference] = useState('');

  // Fetch package data using React Query
  const { data, isLoading, isError, error } = usePackage(id);
  const packageData = data?.data?.package;

  // Submit package request mutation
  const { mutate: submitBooking, isPending: isSubmitting } = useSubmitPackageRequest({
    onSuccess: (response) => {
      setShowBookingDialog(false);

      // Set booking reference and show success dialog
      setBookingReference(response.data.packageRequest.bookingReference);
      setShowSuccessDialog(true);

      // Reset form
      setPassengers({ adults: 1, children: 0, seniors: 0 });
      setTravelDate(null);
    },
    onError: (error) => {
      const errorMessage = error?.response?.data?.message || 'Failed to submit booking request';
      const errors = error?.response?.data?.errors;

      if (errors && Array.isArray(errors)) {
        errors.forEach(err => toast.error(err));
      } else {
        toast.error(errorMessage);
      }
    }
  });

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [id]);

  const handleToggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: packageData.title,
          text: packageData.description.substring(0, 100),
          url: window.location.href,
        })
        .catch((err) => console.log('Error sharing:', err));
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Handle Book Now button click
  const handleBookNowClick = () => {
    // Validate required fields
    if (!travelDate) {
      toast.error('Please select a travel date');
      return;
    }

    if (passengers.adults < 1) {
      toast.error('At least 1 adult traveler is required');
      return;
    }

    // Open booking confirmation dialog
    setShowBookingDialog(true);
  };

  // Handle booking confirmation from dialog
  const handleConfirmBooking = (userDetails) => {
    const bookingRequestData = {
      packageId: id,
      name: userDetails.name,
      email: userDetails.email,
      phone: userDetails.phone,
      travelDate: travelDate,
      passengers: passengers,
    };

    // Submit the booking request
    submitBooking(bookingRequestData);
  };

  return (
    <div className='min-h-screen bg-white dark:bg-black relative'>
      {/* Dynamic SEO */}
      {packageData && (
        <SEOHead
          title={packageData.title}
          description={packageData.description?.substring(0, 155)}
          canonical={`https://1solutiontravel.com/packages/${id}`}
          ogImage={packageData.images?.[0]}
          ogType='product'
          jsonLd={[getTouristTripSchema(packageData)]}
        />
      )}
      {!packageData && !isLoading && (
        <SEOHead
          title='Package Details'
          description='View travel package details, itinerary, pricing, and book your dream trip with 1solutiontravel.'
          noindex={true}
        />
      )}

      {/* Loading State */}
      {isLoading && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/80 backdrop-blur-sm'>
          <div className='flex flex-col items-center'>
            <Loader2 className='w-12 h-12 animate-spin text-primary mb-4' />
            <p className='text-muted-foreground text-lg'>Loading package details...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {isError && (
        <div className='container mx-auto px-4 pt-32 pb-20'>
          <div className='max-w-md mx-auto text-center'>
            <div className='bg-red-50 dark:bg-red-950/30 rounded-xl p-6 border border-red-200 dark:border-red-800'>
              <h2 className='text-xl font-bold text-red-600 dark:text-red-400 mb-2'>
                Failed to Load Package
              </h2>
              <p className='text-muted-foreground mb-4'>
                {error?.response?.data?.message || 'Package not found or an error occurred'}
              </p>
              <button
                onClick={() => navigate('/packages')}
                className='px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
              >
                Back to Packages
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Package Not Found */}
      {!isLoading && !isError && !packageData && (
        <div className='container mx-auto px-4 pt-32 pb-20'>
          <div className='max-w-md mx-auto text-center'>
            <div className='glass-light dark:glass-dark rounded-xl p-6 border border-neutral-200 dark:border-neutral-800'>
              <h2 className='text-xl font-bold mb-2'>Package Not Found</h2>
              <p className='text-muted-foreground mb-4'>
                The package you're looking for doesn't exist.
              </p>
              <button
                onClick={() => navigate('/packages')}
                className='px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors'
              >
                Back to Packages
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Package Data */}
      {!isLoading && !isError && packageData && (
        <>
          {/* Background Texture */}
          <div
            className='fixed inset-0 opacity-[0.15] dark:opacity-[0.08] pointer-events-none'
            style={{
              backgroundImage: `url(${packageData.images?.[0] || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2000'})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed',
            }}
          />

          {/* Content */}
          <div className='relative z-10'>
            {/* Back Button */}
            <div className='container mx-auto px-4 pt-20 pb-4 md:pt-16 md:pb-6'>
              <button
                onClick={() => navigate(-1)}
                className='flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm'
              >
                <ArrowLeft className='w-4 h-4' />
                <span className='font-medium'>Back to Packages</span>
              </button>
            </div>

            {/* Image Gallery Section */}
            <div className='container mx-auto px-4 mb-6'>
              <PackageImageSlider
                images={packageData.images || []}
                title={packageData.title}
                category={packageData.category}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
                onShare={handleShare}
              />
            </div>

            {/* Main Content */}
            <div className='container mx-auto px-4 pb-12'>
              <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                {/* Left Column - Package Details */}
                <div className='lg:col-span-2 space-y-8'>
                  {/* Title and Rating */}
                  <div>
                    <h1 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                      {packageData.title}
                    </h1>
                    <div className='flex flex-wrap items-center gap-3 text-muted-foreground text-sm'>
                      {packageData.duration && (
                        <div className='flex items-center gap-1.5'>
                          <CalendarIcon className='w-4 h-4' />
                          <span className='font-medium'>{packageData.duration} Days</span>
                        </div>
                      )}
                      {packageData.category && (
                        <div className='flex items-center gap-1.5'>
                          <MapPin className='w-4 h-4' />
                          <span className='font-medium'>{packageData.category}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className='glass-light dark:glass-dark rounded-xl p-5 md:p-6 border border-neutral-200/50 dark:border-neutral-700/50 shadow-lg backdrop-blur-xl'>
                    <h2 className='text-xl md:text-2xl font-bold mb-3'>About This Tour</h2>
                    <div className='text-muted-foreground leading-relaxed whitespace-pre-line text-sm md:text-base'>
                      {packageData.description}
                    </div>
                  </div>

                  {/* Highlights */}
                  {packageData.highlights && packageData.highlights.length > 0 && (
                    <div className='bg-gradient-to-br from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 rounded-xl p-5 md:p-6 border border-primary/30 backdrop-blur-xl shadow-lg'>
                      <h2 className='text-xl md:text-2xl font-bold mb-4 flex items-center gap-2'>
                        {/* <Check className='w-5 h-5 text-primary' /> */}
                        Tour Highlights
                      </h2>
                      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                        {packageData.highlights.map((highlight, index) => (
                          <div
                            key={index}
                            className='flex items-start gap-2 glass-light dark:glass-dark p-3 rounded-lg border border-neutral-200/50 dark:border-neutral-700/50 backdrop-blur-lg shadow-md hover:shadow-xl transition-shadow'
                          >
                            <div className='bg-primary/10 p-1.5 rounded-lg flex-shrink-0'>
                              <Check className='w-3.5 h-3.5 text-primary' />
                            </div>
                            <span className='font-medium text-neutral-900 dark:text-neutral-100 text-sm'>
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Additional Information */}
                  {packageData.duration && (
                    <div className='glass-light dark:glass-dark rounded-lg p-4 border border-neutral-200/50 dark:border-neutral-700/50 backdrop-blur-lg shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]'>
                      <div className='flex items-center gap-2 mb-2'>
                        <Clock className='w-4 h-4 text-primary' />
                        <h3 className='font-semibold text-base'>Duration</h3>
                      </div>
                      <p className='text-muted-foreground text-sm'>{packageData.duration} Days</p>
                    </div>
                  )}
                </div>

                {/* Right Column - Booking Card */}
                <div className='lg:col-span-1'>
                  <div className='sticky top-6 glass-premium rounded-xl p-5 md:p-6 border-2 border-primary/30 dark:border-primary/20 shadow-2xl backdrop-blur-2xl'>
                    {/* Price */}
                    {packageData.startingPrice > 0 && (
                      <div className='mb-5 pb-5 border-b border-neutral-200 dark:border-neutral-800'>
                        <p className='text-xs text-muted-foreground mb-1.5'>
                          Starting from
                        </p>
                        <div className='flex items-baseline gap-2'>
                          <span className='text-3xl font-bold text-primary'>
                            ₹{packageData.startingPrice.toLocaleString('en-IN')}
                          </span>
                          <span className='text-muted-foreground'>/ person</span>
                        </div>
                      </div>
                    )}

                    {/* Booking Form */}
                    <div className='space-y-3 mb-5'>
                      <div>
                        <label className='block text-xs font-medium mb-1.5'>
                          Number of Travelers
                        </label>
                        <PassengerSelector
                          value={passengers}
                          onChange={setPassengers}
                        />
                      </div>
                      <div>
                        <label className='block text-xs font-medium mb-1.5'>
                          Travel Date
                        </label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <button
                              type='button'
                              className='w-full px-4 py-3 text-sm rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-primary focus:border-transparent text-left flex items-center justify-between'
                            >
                              <span className={travelDate ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-500'}>
                                {travelDate ? format(travelDate, 'PPP') : 'Select travel date'}
                              </span>
                              <CalendarIcon className='w-4 h-4 opacity-50' />
                            </button>
                          </PopoverTrigger>
                          <PopoverContent className='w-auto p-0 bg-white dark:bg-neutral-900' align='start'>
                            <Calendar
                              mode='single'
                              selected={travelDate}
                              onSelect={setTravelDate}
                              disabled={(date) => date < new Date()}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>
                    </div>

                    {/* Book Now Button */}
                    <button
                      onClick={handleBookNowClick}
                      disabled={isSubmitting || !travelDate || passengers.adults < 1}
                      className='w-full bg-gradient-to-r from-primary to-primary/80 text-white dark:bg-white dark:text-black px-6 py-3 rounded-lg font-semibold text-base hover:shadow-2xl transition-all hover:scale-105 mb-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
                    >
                      {isSubmitting ? 'Processing...' : 'Book Now'}
                    </button>

                    {/* Contact Info */}
                    <div className='space-y-2 pt-4 border-t border-neutral-200 dark:border-neutral-800'>
                      <p className='text-xs text-muted-foreground text-center mb-2'>
                        Need help? Contact us
                      </p>
                      <a
                        href='tel:+916296869329'
                        className='flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors'
                      >
                        <Phone className='w-4 h-4 text-primary' />
                        <span className='font-medium text-sm'>+91 62968 69329</span>
                      </a>
                      <a
                        href='mailto:Booking@1solutiontravel.com'
                        className='flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors'
                      >
                        <Mail className='w-4 h-4 text-primary' />
                        <span className='font-medium text-sm'>
                          Booking@1solutiontravel.com
                        </span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Service Carousel */}
                <div className='relative w-full lg:col-span-3 mt-12'>
                  <ServiceCarousel
                    options={{
                      autoPlayInterval: 5000,
                      showDots: true,
                      showNavButtons: true,
                      autoPlay: true,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Booking Confirmation Dialog */}
          <BookingConfirmationDialog
            open={showBookingDialog}
            onClose={() => setShowBookingDialog(false)}
            bookingData={{
              packageId: id,
              travelDate: travelDate,
              passengers: passengers,
            }}
            user={isAuthenticated ? user : null}
            onConfirm={handleConfirmBooking}
            isSubmitting={isSubmitting}
          />

          {/* Booking Success Dialog */}
          <BookingSuccessDialog
            open={showSuccessDialog}
            onClose={() => setShowSuccessDialog(false)}
            bookingReference={bookingReference}
            packageTitle={packageData?.title}
          />
        </>
      )}
    </div>
  );
};

export default Packagedetails;