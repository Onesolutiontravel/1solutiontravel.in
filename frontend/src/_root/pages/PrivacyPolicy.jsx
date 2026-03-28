import React from 'react'
import { Shield, Mail, Phone, MapPin } from 'lucide-react'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const PrivacyPolicy = () => {
   return (
      <div className='min-h-screen bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-950'>
         <SEOHead
            title={PAGE_SEO['/privacy-policy'].title}
            description={PAGE_SEO['/privacy-policy'].description}
            canonical='https://1solutiontravel.com/privacy-policy'
         />
         {/* Hero Section */}
         <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
            <div
               className='absolute inset-0 z-0'
               style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=2000)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
               }}
            >
               <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
            </div>

            <div className='relative z-10 container mx-auto px-4 text-center text-white pt-20'>
               <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3'>
                  Privacy Policy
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
                     We respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you use our travel services and website.
                  </p>
               </div>

               {/* Information We Collect */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Information We Collect
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     We collect the following information when you submit inquiries or booking requests:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Full Name</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Email Address</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Phone Number</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Travel Preferences and Requirements</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Any Additional Information You Provide in Messages</span>
                     </li>
                  </ul>
               </div>

               {/* How We Use Your Information */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     How We Use Your Information
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     Your information is used solely for the following purposes:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>To respond to your travel inquiries and booking requests</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>To contact you via phone, email, or messaging services</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>To provide information about travel packages and services</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>To improve our services and customer experience</span>
                     </li>
                  </ul>
               </div>

               {/* Data Protection */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Data Protection
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure. Your data is stored securely and accessed only by authorized personnel for legitimate business purposes.
                  </p>
               </div>

               {/* Data Sharing */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Data Sharing
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We do not sell, trade, or rent your personal information to third parties. Your information may be shared with service providers (such as hotels or transportation services) only when necessary to fulfill your booking requests.
                  </p>
               </div>

               {/* Your Rights */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Your Rights
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base mb-3'>
                     You have the right to:
                  </p>
                  <ul className='space-y-2 text-muted-foreground text-base'>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Access and review your personal information</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Request corrections to your data</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Request deletion of your information</span>
                     </li>
                     <li className='flex gap-2'>
                        <span className='text-primary mt-1.5'>•</span>
                        <span>Opt-out of marketing communications</span>
                     </li>
                  </ul>
               </div>

               {/* Cookies */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Cookies
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     Our website uses cookies to enhance user experience and analyze website traffic. You can control cookie preferences through your browser settings.
                  </p>
               </div>

               {/* Contact Information */}
               <div className='bg-neutral-50 dark:bg-neutral-950 rounded-lg p-6 border border-neutral-200 dark:border-neutral-800'>
                  <h3 className='text-xl font-bold mb-4 dark:text-white'>
                     Contact Us
                  </h3>
                  <p className='text-muted-foreground text-base mb-4'>
                     If you have any questions about this Privacy Policy or wish to exercise your rights, please contact us:
                  </p>
                  <div className='space-y-3'>
                     <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center'>
                           <Phone className='w-5 h-5 text-primary' />
                        </div>
                        <div>
                           <p className='text-sm text-muted-foreground'>Phone</p>
                           <p className='text-base font-medium dark:text-white'>+91 62968 69329</p>
                           <p className='text-base font-medium dark:text-white'>+91 96473 64358</p>
                        </div>
                     </div>
                     <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center'>
                           <Mail className='w-5 h-5 text-primary' />
                        </div>
                        <div>
                           <p className='text-sm text-muted-foreground'>Email</p>
                           <p className='text-base font-medium dark:text-white'>Booking@1solutiontravel.com</p>
                           <p className='text-base font-medium dark:text-white'>Support@1solutiontravel.com</p>
                        </div>
                     </div>
                     <div className='flex items-center gap-3'>
                        <div className='w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center'>
                           <MapPin className='w-5 h-5 text-primary' />
                        </div>
                        <div>
                           <p className='text-sm text-muted-foreground'>Address</p>
                           <p className='text-base font-medium dark:text-white'>Bagdogra, Siliguri</p>
                           <p className='text-sm text-muted-foreground'>Dist: Darjeeling, West Bengal - 734014</p>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Updates */}
               <div>
                  <h3 className='text-xl md:text-2xl font-bold mb-3 dark:text-white'>
                     Policy Updates
                  </h3>
                  <p className='text-muted-foreground leading-relaxed text-base'>
                     We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
                  </p>
               </div>
            </div>
         </section>
      </div>
   )
}

export default PrivacyPolicy
