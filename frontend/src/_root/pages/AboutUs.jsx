import React from 'react'
import { NumberTicker } from '@/components/ui/number-ticker'
import { MapPin, Users, Award, Heart, Globe, Shield, Clock, Star, Compass, TrendingUp, Phone, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react'
import { TEAM_MEMBERS, COMPANY_MILESTONES, CORE_VALUES, SOCIAL_LINKS } from '@/constants/mockPackages'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const AboutUs = () => {
  // Map icon names to actual icon components
  const iconMap = { Heart, Shield, Award, Globe };

  // Add icon components to values
  const values = CORE_VALUES.map(value => ({
    ...value,
    icon: iconMap[value.icon]
  }));

  return (
    <div className='min-h-screen bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-950'>
      <SEOHead title={PAGE_SEO['/about-us'].title} description={PAGE_SEO['/about-us'].description} canonical='https://1solutiontravel.com/about-us' />
      {/* Hero Section */}
      <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
        {/* Background Image */}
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
        <div className='relative z-10 container mx-auto px-4 text-center text-white'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4'>
            About Us
          </h1>
          <p className='text-base md:text-lg lg:text-xl max-w-3xl mx-auto text-gray-200'>
            At One Solution Travel, we make travel simple and unforgettable.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className='container mx-auto px-4 py-12 md:py-16'>
        <div className='grid md:grid-cols-2 gap-12 items-center'>
          <div>
            <h2 className='text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
              Our Story
            </h2>
            <div className='space-y-4 text-muted-foreground leading-relaxed text-base'>
              <p>
                At One Solution Travel, we make travel simple and unforgettable. We provide "End to End"
                complete travel solutions for individuals, families, and businesses; covering flights and
                holiday packages to custom itineraries; hotels, and transport services, across all major cities
                of India, North east of India and worldwide. Our experts ensure seamless planning,
                transparent pricing, and reliable support.
              </p>
              <p>
                At One Solution Travel, we believe travel should be simple, affordable, and unforgettable. We
                are a customer-first travel solutions company dedicated to creating seamless journeys for
                individuals, families, and businesses across the globe. From flight bookings and holiday
                packages to corporate travel and customized itineraries, our team of travel experts works
                tirelessly to deliver convenience, value, and peace of mind at every step. With trusted
                partnerships, transparent pricing, and round-the-clock support, we ensure that your travel
                experience is smooth from planning to landing. Whether you’re chasing adventure, planning a
                romantic getaway, or managing business travel, One Solution Travel is your one-stop
                destination for smarter, better travel.
              </p>
            </div>
          </div>

          <div className='relative'>
            <img
              src='https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop'
              alt='Travel Story'
              className='rounded-2xl shadow-2xl'
            />
            <div
              className='absolute bottom-3 right-3 md:-bottom-6 md:-right-6 p-4 md:p-6 rounded-xl md:rounded-2xl shadow-2xl border border-white/20 bg-white/80 text-neutral-900 dark:bg-neutral-900/80 dark:text-white'
              style={{
                backdropFilter: 'blur(12px) saturate(200%)',
                WebkitBackdropFilter: 'blur(12px) saturate(200%)'
              }}
            >
              <div className='text-center'>
                <div className='text-3xl md:text-4xl font-bold'>
                  <NumberTicker value={10} />+
                </div>
                <div className='text-xs md:text-sm'>Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='bg-gradient-to-r from-primary/5 to-primary/10 dark:from-primary/10 dark:to-black py-12 md:py-16'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-8'>
            <h2 className='text-2xl md:text-3xl font-bold mb-3'>Our Impact in Numbers</h2>
            <p className='text-muted-foreground text-base'>Milestones that define our journey</p>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={29000} />+
              </div>
              <div className='text-muted-foreground font-medium'>Happy Travelers</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={150} delay={0.2} />+
              </div>
              <div className='text-muted-foreground font-medium'>Destinations</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={4.9} delay={0.4} decimalPlaces={1} />
              </div>
              <div className='text-muted-foreground font-medium'>Average Rating</div>
            </div>
            <div className='text-center'>
              <div className='text-4xl md:text-5xl font-bold text-primary mb-2'>
                <NumberTicker value={98} delay={0.6} />%
              </div>
              <div className='text-muted-foreground font-medium'>Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className='container mx-auto px-4 py-12 md:py-16'>
        <div className='text-center mb-8 md:mb-12'>
          <h2 className='text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
            Our Core Values
          </h2>
          <p className='text-muted-foreground text-base max-w-2xl mx-auto'>
            The principles that guide everything we do
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className='group rounded-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800'
              >
                <div className='w-12 h-12 bg-primary/10 dark:bg-primary/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors'>
                  <Icon className='w-6 h-6 text-primary' />
                </div>
                <h3 className='text-lg font-semibold mb-2 dark:text-white'>{value.title}</h3>
                <p className='text-muted-foreground leading-relaxed text-sm'>{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Connect With Us Section */}
      <section className='container mx-auto px-4 py-12 md:py-16 border-t border-neutral-200 dark:border-neutral-800'>
        <div className='text-center'>
          <h2 className='text-2xl md:text-3xl font-bold mb-3'>Connect With Us</h2>
          <p className='text-muted-foreground text-base mb-8'>Follow our journey and stay updated with our latest adventures</p>

          <div className='flex justify-center items-center gap-6'>
            {SOCIAL_LINKS.filter(link => link.icon !== 'MessageCircle').map((social) => {
              const iconMap = { Facebook, Instagram, Twitter, Linkedin };
              const Icon = iconMap[social.icon];
              return Icon ? (
                <a
                  key={social.name}
                  href={social.link}
                  target='_blank'
                  rel='noopener noreferrer'
                  className={`group flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-neutral-100 dark:bg-neutral-900 ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                  aria-label={social.name}
                >
                  <Icon className='w-5 h-5 md:w-6 md:h-6 text-muted-foreground group-hover:text-current transition-colors' />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs