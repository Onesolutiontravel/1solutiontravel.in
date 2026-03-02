import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGetActiveQRCode } from '@/hooks';
import { toast } from 'sonner';
import {
   Copy,
   CheckCircle2,
   AlertTriangle,
   Loader2,
   RefreshCw,
   Plane,
   Bus,
   Train,
   Car,
   Hotel,
   Package,
} from 'lucide-react';
import {
   Carousel,
   CarouselContent,
   CarouselItem,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { SEOHead } from '@/components';
import { PAGE_SEO } from '@/utils/seo';

/**
 * PaymentPage Component
 * Public page for displaying QR code payment information
 */
const PaymentPage = () => {
   const [copiedUpiId, setCopiedUpiId] = useState(false);

   // Services data for carousel
   const services = [
      { name: 'Flight Booking', icon: Plane, color: 'text-blue-400' },
      { name: 'Bus Booking', icon: Bus, color: 'text-green-400' },
      { name: 'Train Booking', icon: Train, color: 'text-purple-400' },
      { name: 'Car Booking', icon: Car, color: 'text-yellow-400' },
      { name: 'Hotel Booking', icon: Hotel, color: 'text-pink-400' },
      { name: 'Tour Packages', icon: Package, color: 'text-orange-400' },
   ];

   // Autoplay plugin for carousel
   const plugin = useRef(
      Autoplay({ delay: 2000, stopOnInteraction: false })
   );

   // Fetch active QR code
   const {
      data: qrData,
      isLoading,
      isError,
      error,
      refetch,
   } = useGetActiveQRCode({
      retry: 2,
      onError: (error) => {
         console.error('Error fetching QR code:', error);
      },
   });

   const paymentInfo = qrData?.data;
   const isDisabled = error?.response?.status === 404;

   // Copy UPI ID to clipboard
   const handleCopyUpiId = async () => {
      if (!paymentInfo?.upiId) return;

      try {
         await navigator.clipboard.writeText(paymentInfo.upiId);
         setCopiedUpiId(true);
         toast.success('UPI ID copied to clipboard');
         setTimeout(() => setCopiedUpiId(false), 2000);
      } catch (err) {
         console.error('Failed to copy:', err);
         toast.error('Failed to copy UPI ID');
      }
   };

   return (
      <div className='min-h-screen bg-white dark:bg-black'>
         <SEOHead title={PAGE_SEO['/payment'].title} description={PAGE_SEO['/payment'].description} noindex={true} />
         {/* Hero Section */}
         <section className='relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden pt-16'>
            {/* Background Image */}
            <div
               className='absolute inset-0 z-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
               }}
            >
               <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </div>

            {/* Content */}
            <div className='relative z-10 container mx-auto px-4 text-center text-white pt-20'>
               <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4'>
                  Scan to Pay
               </h1>
               <p className='text-base md:text-lg lg:text-xl max-w-3xl mx-auto text-gray-200 leading-relaxed mb-8'>
                  Complete your payment securely using the QR code below
               </p>

               {/* Services Carousel */}
               <div className='max-w-4xl mx-auto'>
                  <Carousel
                     plugins={[plugin.current]}
                     className='w-full'
                     opts={{
                        align: 'start',
                        loop: true,
                     }}
                  >
                     <CarouselContent>
                        {services.map((service, index) => {
                           const Icon = service.icon;
                           return (
                              <CarouselItem key={index} className='basis-1/2 md:basis-1/3 lg:basis-1/4'>
                                 <div className='p-4'>
                                    <div className='bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300'>
                                       <Icon className={`w-12 h-12 mx-auto mb-3 ${service.color}`} />
                                       <p className='text-sm font-medium text-white'>{service.name}</p>
                                    </div>
                                 </div>
                              </CarouselItem>
                           );
                        })}
                     </CarouselContent>
                  </Carousel>
               </div>
            </div>
         </section>

         {/* Main Content */}
         <div className='px-4 lg:px-0 py-12 md:py-16'>
            <div className='container mx-auto max-w-4xl'>
               {/* Loading State */}
               {isLoading && (
                  <div className='flex flex-col items-center justify-center py-20'>
                     <Loader2 className='w-12 h-12 animate-spin text-primary mb-4' />
                     <p className='text-muted-foreground text-lg'>Loading payment information...</p>
                  </div>
               )}

               {/* Error State - System Disabled */}
               {isError && isDisabled && (
                  <div className='text-center py-12'>
                     <AlertTriangle className='w-16 h-16 text-yellow-500 mx-auto mb-4' />
                     <p className='text-xl md:text-2xl font-semibold mb-2'>Payment System Unavailable</p>
                     <p className='text-muted-foreground mb-6'>
                        The QR code payment system is temporarily unavailable. Please contact support or try alternative payment methods.
                     </p>
                  </div>
               )}

               {/* Error State - Other Errors */}
               {isError && !isDisabled && (
                  <div className='text-center py-12'>
                     <AlertTriangle className='w-16 h-16 text-red-500 mx-auto mb-4' />
                     <p className='text-xl md:text-2xl font-semibold mb-2'>Failed to Load Payment Information</p>
                     <p className='text-muted-foreground mb-6'>
                        Unable to fetch payment details. Please check your connection and try again.
                     </p>
                     <button
                        onClick={() => refetch()}
                        className='px-6 py-3 bg-white dark:bg-neutral-900 text-primary dark:text-white border-2 border-primary dark:border-white rounded-lg font-medium hover:bg-primary/5 dark:hover:bg-neutral-800 transition-colors inline-flex items-center gap-2'
                     >
                        <RefreshCw className='w-5 h-5' />
                        Retry
                     </button>
                  </div>
               )}

               {/* Success State - Display QR Code */}
               {!isLoading && !isError && paymentInfo && (
                  <div className='space-y-8'>
                     {/* QR Code Display */}
                     <div className='text-center'>
                        <div className='inline-block bg-white dark:bg-neutral-900 p-6 rounded-2xl border-2 border-neutral-200 dark:border-neutral-800'>
                           <img
                              src={paymentInfo.qrCodeUrl}
                              alt='Payment QR Code'
                              className='w-64 h-64 md:w-80 md:h-80 object-contain mx-auto'
                           />
                        </div>
                        <p className='text-lg font-semibold mt-6 mb-2'>
                           Scan with any UPI app to pay
                        </p>
                        <p className='text-sm text-muted-foreground'>
                           Use Google Pay, PhonePe, Paytm, or any UPI app
                        </p>
                     </div>

                     {/* UPI ID Section */}
                     {paymentInfo.upiId && (
                        <div className='bg-neutral-100 dark:bg-neutral-900 rounded-lg p-6 border border-neutral-200 dark:border-neutral-800'>
                           <div className='flex items-center justify-between gap-4'>
                              <div className='flex-1 min-w-0'>
                                 <p className='text-sm text-muted-foreground mb-1'>UPI ID</p>
                                 <p className='text-lg md:text-xl font-mono font-semibold truncate'>
                                    {paymentInfo.upiId}
                                 </p>
                              </div>
                              <button
                                 onClick={handleCopyUpiId}
                                 className={`px-4 py-2 rounded-lg font-medium transition-colors inline-flex items-center gap-2 ${copiedUpiId
                                    ? 'bg-primary dark:bg-white text-white dark:text-black'
                                    : 'bg-white dark:bg-neutral-800 text-primary dark:text-white border border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-700'
                                    }`}
                              >
                                 {copiedUpiId ? (
                                    <>
                                       <CheckCircle2 className='w-4 h-4' />
                                       Copied
                                    </>
                                 ) : (
                                    <>
                                       <Copy className='w-4 h-4' />
                                       Copy
                                    </>
                                 )}
                              </button>
                           </div>
                        </div>
                     )}

                     {/* Payment Instructions */}
                     {paymentInfo.instructions && (
                        <div className='bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-6 border border-blue-200 dark:border-blue-900'>
                           <p className='text-sm font-semibold mb-2 text-blue-900 dark:text-blue-100'>
                              Payment Instructions
                           </p>
                           <p className='text-sm text-blue-800 dark:text-blue-200 whitespace-pre-wrap'>
                              {paymentInfo.instructions}
                           </p>
                        </div>
                     )}
                  </div>
               )}
            </div>
         </div>

         {/* Call to Action Section */}
         <section className='bg-gradient-to-r from-primary/5 to-primary/10 dark:from-black dark:to-black py-12 md:py-16 border-t border-neutral-200 dark:border-neutral-800'>
            <div className='container mx-auto px-4 text-center'>
               <h2 className='text-2xl md:text-3xl font-bold mb-4'>
                  Need Help?
               </h2>
               <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-8'>
                  If you're having trouble with the payment, please contact our support team or return to the home page.
               </p>
               <div className='flex flex-col sm:flex-row gap-4 justify-center'>
                  <Link
                     to='/contact-us'
                     className='px-6 py-3 bg-primary dark:bg-white text-white dark:text-black rounded-lg font-medium hover:bg-primary/90 dark:hover:bg-white/90 transition-colors inline-flex items-center justify-center gap-2'
                  >
                     Contact Support
                  </Link>
                  <Link
                     to='/'
                     className='px-6 py-3 bg-white dark:bg-neutral-900 text-primary dark:text-white border-2 border-primary dark:border-white rounded-lg font-medium hover:bg-primary/5 dark:hover:bg-neutral-800 transition-colors inline-flex items-center justify-center gap-2'
                  >
                     Return to Home
                  </Link>
               </div>
            </div>
         </section>
      </div>
   );
};

export default PaymentPage;
