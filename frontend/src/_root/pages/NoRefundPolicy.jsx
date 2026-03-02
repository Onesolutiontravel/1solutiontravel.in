import React from 'react'
import { XCircle } from 'lucide-react'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const NoRefundPolicy = () => {
   return (
      <div className='min-h-screen bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-950'>
         <SEOHead
            title={PAGE_SEO['/refund-policy'].title}
            description={PAGE_SEO['/refund-policy'].description}
            canonical='https://1solutiontravel.com/refund-policy'
         />
         {/* Hero Section */}
         <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
            <div
               className='absolute inset-0 z-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
               }}
            >
               <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </div>

            <div className='relative z-10 container mx-auto px-4 text-center text-white pt-20'>
               <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3'>
                  Refund Policy
               </h1>
               <p className='text-base md:text-lg max-w-2xl mx-auto text-gray-200'>
                  Last Updated: January 24, 2026
               </p>
            </div>
         </section>

         {/* Content Section */}
         <section className='container mx-auto px-4 py-12 md:py-16 max-w-4xl'>
            <div className='bg-white dark:bg-neutral-900 rounded-xl p-6 md:p-8 border border-neutral-200 dark:border-neutral-800 space-y-8'>

               {/* Introduction */}
               <div>
                  <h2 className='text-2xl md:text-3xl font-bold mb-4 dark:text-white'>
                     Introduction
                  </h2>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     This No Refund Policy outlines our terms regarding cancellations, refunds, and related matters. Please read this policy carefully before making any bookings or payments.
                  </p>
               </div>

               {/* General Policy */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     General Refund Policy
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     As a general rule, all payments made for travel services are non-refundable. Once a booking is confirmed and payment is received, no refunds will be issued except in specific circumstances outlined below.
                  </p>
               </div>

               {/* Booking Confirmation */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Booking Confirmation
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     Once you submit a booking request and make payment:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>The booking is considered confirmed and binding</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Cancellation requests will not result in automatic refunds</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Changes to bookings may incur additional charges</span>
                     </li>
                  </ul>
               </div>

               {/* Cancellation by Customer */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Cancellation by Customer
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     If you choose to cancel your booking:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>No refund will be provided for cancellations made after payment confirmation</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Cancellation charges may apply as per service provider policies</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Last-minute cancellations will result in 100% forfeiture of payment</span>
                     </li>
                  </ul>
               </div>

               {/* Service Provider Policies */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Service Provider Policies
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     Many of our services are provided by third-party vendors (airlines, hotels, bus operators, etc.). Their cancellation and refund policies may apply:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Airlines: Governed by airline-specific cancellation policies</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Hotels: Subject to hotel cancellation terms and booking type</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Transport Services: Governed by operator-specific policies</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Tour Packages: Non-refundable once travel has commenced</span>
                     </li>
                  </ul>
               </div>

               {/* Exceptions */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Exceptions
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     Refunds may be considered only in the following exceptional circumstances:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Service failure: If we are unable to provide the booked service</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Duplicate payments: If you were charged multiple times for the same booking</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Service provider cancellation: If the service provider cancels the service</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Medical emergencies: Subject to verification and documentation</span>
                     </li>
                  </ul>
                  <p className='text-muted-foreground leading-relaxed text-base mt-3'>
                     Even in these cases, refund amounts may be subject to deductions for processing fees, cancellation charges, and non-refundable components.
                  </p>
               </div>

               {/* Refund Process */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Refund Request Process
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     If you believe you qualify for a refund under the exceptions listed:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Contact us within 24 hours of the incident</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Provide all relevant documentation and proof</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Allow 15-30 business days for review and processing</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Refunds, if approved, will be processed to the original payment method</span>
                     </li>
                  </ul>
               </div>

               {/* Modification of Bookings */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Modification of Bookings
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     Changes to confirmed bookings are subject to availability and may incur additional charges. Modification requests must be made at least 48 hours before the scheduled service. Some bookings may not be modifiable depending on the service provider's terms.
                  </p>
               </div>

               {/* Force Majeure */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Force Majeure
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We are not liable for cancellations or service disruptions caused by events beyond our control, including natural disasters, political unrest, strikes, pandemics, or government restrictions. In such cases, refunds will be subject to the policies of the respective service providers.
                  </p>
               </div>

               {/* No-Show Policy */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     No-Show Policy
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     If you fail to show up for a confirmed booking without prior cancellation, the entire payment will be forfeited. No refunds or credits will be issued for no-shows.
                  </p>
               </div>

               {/* Contact for Disputes */}
               <div className='bg-neutral-50 dark:bg-neutral-950 rounded-lg p-6 border border-neutral-200 dark:border-neutral-800'>
                  <h3 className='text-xl font-bold mb-3 dark:text-white'>
                     Disputes and Concerns
                  </h3>
                  <p className='text-muted-foreground text-base mb-3'>
                     If you have any concerns regarding cancellations or refunds, please contact us:
                  </p>
                  <p className='text-base font-medium dark:text-white mb-1'>
                     Email: Booking@1solutiontravel.com
                  </p>
                  <p className='text-base font-medium dark:text-white mb-1'>
                     Email: support@1solutiontravel.com
                  </p>
                  <p className='text-base font-medium dark:text-white'>
                     Phone: +91 62968 69329 / +91 96473 64358
                  </p>
                  <p className='text-sm text-muted-foreground mt-3'>
                     We will review each case individually and respond within 7-10 business days.
                  </p>
               </div>

               {/* Acceptance */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Acceptance of Policy
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     By using our services and making a booking, you acknowledge that you have read, understood, and agree to this No Refund Policy. This policy is part of our Terms and Conditions.
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default NoRefundPolicy
