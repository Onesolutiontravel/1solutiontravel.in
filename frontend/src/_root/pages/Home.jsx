import React from 'react'
import { HeroNew, HeroV3, DiscoverPlaces, Testimonials, PopularDestinations, IndiaTourPackages, FAQ, BookingServices, DestinationShowcase, CTABanner, MissionPreview, TravelTips, FeatureBanner, TrustBadges, SEOHead } from '@/components'
import { Phone, MessageCircle, MapPin, Plane, Car, Bus, ArrowRight } from 'lucide-react'
import { NumberTicker } from '@/components/ui/number-ticker'
// import { HeroParallax } from '@/components/ui/hero-parallax'
import { useNavigate } from 'react-router-dom'
// import { PARALLAX_DESTINATIONS } from '@/constants/mockPackages'
import { PAGE_SEO, getTravelAgencySchema, getWebSiteSchema, getFAQSchema } from '@/utils/seo'
import { FAQ_DATA } from '@/constants/mockPackages'

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className='min-h-screen'>
      <SEOHead
        title={PAGE_SEO['/'].title}
        description={PAGE_SEO['/'].description}
        canonical='https://1solutiontravel.com/'
        useTitleTemplate={false}
        jsonLd={[
          getTravelAgencySchema(),
          getWebSiteSchema(),
          getFAQSchema(FAQ_DATA),
        ]}
      />
      {/* Hero Section with Video */}

      {/* HERO V2 - AI Generated Parallax Design - Commented out per client feedback */}
      {/* <HeroNew /> */}

      {/* HERO V3 - Split layout design - ACTIVE */}
      <HeroV3 />

      {/* Destination Showcase - Clean Grid */}
      <DestinationShowcase />

      {/* OLD: Parallax Destinations Showcase - Removed due to scroll/animation issues */}
      {/* <section className='relative w-full overflow-hidden'>
        <HeroParallax products={PARALLAX_DESTINATIONS} />
      </section> */}

      {/* Popular Destinations */}
      <PopularDestinations />

      {/* Full-Width CTA Banner */}
      <CTABanner />

      {/* India Tour Packages */}
      <IndiaTourPackages />

      {/* Booking Services Section */}
      <BookingServices />

      {/* Company Mission / About Preview */}
      <MissionPreview />

      {/* Discover Amazing Places */}
      <DiscoverPlaces />

      {/* USP Section */}
      <section className='px-4 md:px-8 lg:px-12 xl:px-16 py-16 md:py-24'>
        <div className='text-center mb-12 md:mb-16'>
          <h2 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
            Why Choose Us
          </h2>
          <p className='text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto'>
            Experience travel like never before with our exceptional services
          </p>
        </div>

        <div className='grid grid-cols-1 gap-8 md:grid-cols-3'>
          {/* USP 1 - Best Prices */}
          <div className='group rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 p-8 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2'>
            <div className='w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors'>
              <svg className='w-8 h-8 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
              </svg>
            </div>
            <h3 className='text-2xl font-semibold mb-3'>Best Price Guarantee</h3>
            <p className='text-muted-foreground leading-relaxed'>
              Get the best deals on your dream destinations. We match any price and ensure you get maximum value for your money.
            </p>
          </div>

          {/* USP 2 - Expert Guidance */}
          <div className='group rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 p-8 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2'>
            <div className='w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors'>
              <svg className='w-8 h-8 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' />
              </svg>
            </div>
            <h3 className='text-2xl font-semibold mb-3'>Expert Travel Guides</h3>
            <p className='text-muted-foreground leading-relaxed'>
              Our experienced travel experts are here to help you plan the perfect trip with personalized recommendations.
            </p>
          </div>

          {/* USP 3 - 24/7 Support */}
          <div className='group rounded-2xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 p-8 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2'>
            <div className='w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors'>
              <svg className='w-8 h-8 text-primary' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' />
              </svg>
            </div>
            <h3 className='text-2xl font-semibold mb-3'>24/7 Customer Support</h3>
            <p className='text-muted-foreground leading-relaxed'>
              We're always here for you. Get instant support anytime, anywhere during your travel journey.
            </p>
          </div>
        </div>
      </section>


      {/* Feature Banner - Adventure CTA */}
      <FeatureBanner />

      {/* Travel Tips & Blog */}
      {/* <TravelTips /> */}

      {/* Testimonials */}
      <Testimonials />

      {/* Social Proof / Stats Section */}
      <section className=' py-16 md:py-20'>
        <div className='container mx-auto px-4'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12'>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={29000} className='text-4xl md:text-5xl font-bold text-primary' />
                <span className='text-4xl md:text-5xl font-bold text-primary'>+</span>
              </div>
              <div className='text-muted-foreground font-medium'>Happy Travelers</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={150} delay={0.2} className='text-4xl md:text-5xl font-bold text-primary' />
                <span className='text-4xl md:text-5xl font-bold text-primary'>+</span>
              </div>
              <div className='text-muted-foreground font-medium'>Destinations</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={4.9} delay={0.4} decimalPlaces={1} className='text-4xl md:text-5xl font-bold text-primary' />
              </div>
              <div className='text-muted-foreground font-medium'>Average Rating</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={10} delay={0.6} className='text-4xl md:text-5xl font-bold text-primary' />
                <span className='text-4xl md:text-5xl font-bold text-primary'>+</span>
              </div>
              <div className='text-muted-foreground font-medium'>Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <TrustBadges />

      {/* FAQ Section */}
      <FAQ />
    </div>
  )
}

export default Home