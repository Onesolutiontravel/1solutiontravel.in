import React from 'react'
import { FileText } from 'lucide-react'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const TermsConditions = () => {
   return (
      <div className='min-h-screen bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-950'>
         <SEOHead
            title={PAGE_SEO['/terms-conditions'].title}
            description={PAGE_SEO['/terms-conditions'].description}
            canonical='https://1solutiontravel.com/terms-conditions'
         />
         {/* Hero Section */}
         <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
            <div
               className='absolute inset-0 z-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
               }}
            >
               <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </div>

            <div className='relative z-10 container mx-auto px-4 text-center text-white pt-20'>
               <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3'>
                  Terms &amp; Conditions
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
                     These Terms and Conditions govern your use of our travel services and website. By accessing our website or using our services, you agree to comply with these terms. Please read them carefully before proceeding.
                  </p>
               </div>

               {/* Service Description */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Service Description
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We provide travel inquiry and booking assistance services for destinations in North Bengal and other regions. Our services include travel package information, booking assistance for flights, hotels, buses, trains, and car rentals. We act as an intermediary between customers and service providers.
                  </p>
               </div>

               {/* User Responsibilities */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     User Responsibilities
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     When using our services, you agree to:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Provide accurate and complete information</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Maintain the confidentiality of your account information</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Use our services for lawful purposes only</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Respect intellectual property rights</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Not misuse or attempt to disrupt our services</span>
                     </li>
                  </ul>
               </div>

               {/* Booking Process */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Booking Process
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     When you submit a booking inquiry:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Your request is sent to our team for review</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>We will contact you to confirm details and availability</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Prices quoted are subject to change until confirmed</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Bookings are confirmed only after payment verification</span>
                     </li>
                  </ul>
               </div>

               {/* Pricing and Payment */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Pricing and Payment
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     All prices displayed on our website are indicative and subject to availability. Final pricing will be communicated during the booking confirmation process. Payment terms and methods will be discussed directly with our team.
                  </p>
               </div>

               {/* Cancellation Policy */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Cancellation Policy
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     Cancellation terms vary depending on the service provider and booking type. Specific cancellation policies will be communicated at the time of booking confirmation. Please refer to our separate No Refund Policy for detailed information.
                  </p>
               </div>

               {/* Limitation of Liability */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Limitation of Liability
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     While we strive to provide accurate information and quality services:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>We are not liable for services provided by third-party vendors</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>We are not responsible for delays, cancellations, or changes by service providers</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>We are not liable for personal injuries, losses, or damages during travel</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Information on our website is provided for general guidance only</span>
                     </li>
                  </ul>
               </div>

               {/* Travel Documents */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Travel Documents
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     Customers are responsible for ensuring they have valid travel documents, including identity proof, tickets, and any required permits. We are not responsible for denied boarding or entry due to invalid or missing documents.
                  </p>
               </div>

               {/* Intellectual Property */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Intellectual Property
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     All content on our website, including text, images, logos, and graphics, is protected by copyright and intellectual property laws. You may not reproduce, distribute, or use any content without our written permission.
                  </p>
               </div>

               {/* Modifications */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Modifications to Terms
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on our website. Continued use of our services constitutes acceptance of the modified terms.
                  </p>
               </div>

               {/* Governing Law */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Governing Law
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     These Terms and Conditions are governed by the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Siliguri, West Bengal.
                  </p>
               </div>

               {/* Contact */}
               <div className='bg-neutral-50 dark:bg-neutral-950 rounded-lg p-6 border border-neutral-200 dark:border-neutral-800'>
                  <h3 className='text-xl font-bold mb-3 dark:text-white'>
                     Questions or Concerns?
                  </h3>
                  <p className='text-muted-foreground text-base mb-2'>
                     If you have any questions about these Terms and Conditions, please contact us at:
                  </p>
                  <p className='text-base font-medium dark:text-white'>
                     Email: Booking@1solutiontravel.com
                  </p>
                  <p className='text-base font-medium dark:text-white'>
                     Email: Support@1solutiontravel.com
                  </p>
                  <p className='text-base font-medium dark:text-white'>
                     Phone: +91 62968 69329 / +91 96473 64358
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default TermsConditions
