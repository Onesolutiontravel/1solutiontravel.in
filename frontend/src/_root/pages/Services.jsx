import React from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plane,
  Train,
  Car,
  Bus,
  Hotel,
  Package,
  MapPin,
  Headphones,
  Shield,
  Clock,
  Star,
  Users,
  Phone,
  Mail,
  CheckCircle,
  ArrowRight,
  Globe,
  Calendar,
  CreditCard,
  Award
} from 'lucide-react'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const Services = () => {
  const navigate = useNavigate()

  const mainServices = [
    {
      icon: <Plane className='w-8 h-8' />,
      title: 'Flight Booking',
      description: 'Book domestic and international flights at the best prices. Compare airlines and find the perfect flight for your journey with real-time availability.',
      features: ['Domestic & International Flights', 'Best Price Guarantee', 'Instant Confirmation', 'Flexible Booking Options'],
      color: 'blue',
      gradient: 'from-blue-50 to-blue-100 dark:from-blue-950 dark:to-black',
      borderColor: 'border-blue-500',
      bgColor: 'bg-blue-600 dark:bg-blue-500',
      textColor: 'text-blue-900 dark:text-blue-100',
      descColor: 'text-blue-700 dark:text-blue-300',
      linkColor: 'text-blue-600 dark:text-blue-400',
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000',
      link: '/flight-booking'
    },
    {
      icon: <Train className='w-8 h-8' />,
      title: 'Train Booking',
      description: 'Book train tickets across India with ease. Travel comfortably with multiple class options, instant confirmation, and real-time availability across all routes.',
      features: ['All Major Routes', 'Multiple Classes', 'Instant Confirmation', 'Live Train Status'],
      color: 'purple',
      gradient: 'from-purple-50 to-purple-100 dark:from-purple-950 dark:to-black',
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-600 dark:bg-purple-500',
      textColor: 'text-purple-900 dark:text-purple-100',
      descColor: 'text-purple-700 dark:text-purple-300',
      linkColor: 'text-purple-600 dark:text-purple-400',
      image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?q=80&w=2000',
      link: '/trains'
    },
    {
      icon: <Car className='w-8 h-8' />,
      title: 'Car Booking',
      description: 'Rent a car for your trip from our wide selection of vehicles. Enjoy flexible rentals with competitive rates, and 24/7 roadside assistance.',
      features: ['Wide Vehicle Selection', 'Flexible Rental Plans', '24/7 Roadside Assistance'],
      color: 'orange',
      gradient: 'from-orange-50 to-orange-100 dark:from-orange-950 dark:to-black',
      borderColor: 'border-orange-500',
      bgColor: 'bg-orange-600 dark:bg-orange-500',
      textColor: 'text-orange-900 dark:text-orange-100',
      descColor: 'text-orange-700 dark:text-orange-300',
      linkColor: 'text-orange-600 dark:text-orange-400',
      image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2000',
      link: '/car-booking'
    },
    {
      icon: <Bus className='w-8 h-8' />,
      title: 'Bus Booking',
      description: 'Travel comfortably with our reliable bus services. Book seats on routes across the country with convenient timings, multiple boarding points, and comfortable seating.',
      features: ['Multiple Routes', 'Comfortable Seating', 'On-time Departure', 'Affordable Pricing'],
      color: 'green',
      gradient: 'from-green-50 to-green-100 dark:from-green-950 dark:to-black',
      borderColor: 'border-green-500',
      bgColor: 'bg-green-600 dark:bg-green-500',
      textColor: 'text-green-900 dark:text-green-100',
      descColor: 'text-green-700 dark:text-green-300',
      linkColor: 'text-green-600 dark:text-green-400',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2000',
      link: '/bus-booking'
    },
    {
      icon: <Hotel className='w-8 h-8' />,
      title: 'Hotel Booking',
      description: 'Find and book the perfect accommodation for your stay. Choose from budget to luxury hotels with verified properties, best prices, and flexible cancellation.',
      features: ['Verified Properties', 'Best Price Match', 'Flexible Cancellation', 'Premium Amenities'],
      color: 'rose',
      gradient: 'from-rose-50 to-rose-100 dark:from-rose-950 dark:to-black',
      borderColor: 'border-rose-500',
      bgColor: 'bg-rose-600 dark:bg-rose-500',
      textColor: 'text-rose-900 dark:text-rose-100',
      descColor: 'text-rose-700 dark:text-rose-300',
      linkColor: 'text-rose-600 dark:text-rose-400',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000',
      link: '/hotels'
    },
    {
      icon: <Package className='w-8 h-8' />,
      title: 'Tour Packages',
      description: 'Discover amazing destinations with our carefully curated tour packages. Experience the best of India with customized itineraries, expert guides, and hassle-free travel.',
      features: ['Customized Itineraries', 'Expert Tour Guides', 'Accommodation Included', 'Meals & Activities'],
      color: 'purple',
      gradient: 'from-purple-50 to-purple-100 dark:from-purple-950 dark:to-black',
      borderColor: 'border-purple-500',
      bgColor: 'bg-purple-600 dark:bg-purple-500',
      textColor: 'text-purple-900 dark:text-purple-100',
      descColor: 'text-purple-700 dark:text-purple-300',
      linkColor: 'text-purple-600 dark:text-purple-400',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000',
      link: '/packages'
    }
  ]

  const additionalServices = [
    {
      icon: <MapPin className='w-7 h-7 text-primary' />,
      title: 'Trip Planning',
      description: 'Let our experts plan your perfect trip with personalized itineraries tailored to your preferences and budget.'
    },
    {
      icon: <Headphones className='w-7 h-7 text-primary' />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you at every step of your journey, wherever you are.'
    },
    {
      icon: <Globe className='w-7 h-7 text-primary' />,
      title: 'Visa Assistance',
      description: 'Complete visa processing support with documentation help and application tracking services.'
    },
    {
      icon: <Calendar className='w-7 h-7 text-primary' />,
      title: 'Group Bookings',
      description: 'Special packages and discounts for group travel, corporate tours, and family vacations.'
    },
    {
      icon: <Award className='w-7 h-7 text-primary' />,
      title: 'Loyalty Rewards',
      description: 'Earn points on every booking and redeem them for exciting rewards and exclusive discounts.'
    }
  ]

  const whyChooseUs = [
    {
      icon: <Star className='w-6 h-6' />,
      title: 'Best Price Guarantee',
      description: 'We match any price and ensure you get maximum value for your money.'
    },
    {
      icon: <Users className='w-6 h-6' />,
      title: 'Expert Team',
      description: 'Experienced travel professionals dedicated to making your trip memorable.'
    },
    {
      icon: <Clock className='w-6 h-6' />,
      title: 'Instant Booking',
      description: 'Quick and easy booking process with instant confirmation and support.'
    },
    {
      icon: <CreditCard className='w-6 h-6' />,
      title: 'Secure Payments',
      description: 'Multiple payment options with 100% secure transaction processing.'
    }
  ]

  return (
    <div className='min-h-screen bg-white dark:bg-black'>
      <SEOHead title={PAGE_SEO['/services'].title} description={PAGE_SEO['/services'].description} canonical='https://1solutiontravel.com/services' />
      {/* Hero Section */}
      <section className='relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden pt-16'>
        {/* Background Image */}
        <div
          className='absolute inset-0 z-0'
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1530521954074-e64f6810b32d?q=80&w=2000)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
        </div>

        {/* Content */}
        <div className='relative z-10 container mx-auto px-4 text-center text-white'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-4'>
            Our Services
          </h1>
          <p className='text-base md:text-lg lg:text-xl max-w-3xl mx-auto text-gray-200 mb-6 leading-relaxed'>
            Discover a world of exceptional travel services designed to make your journey seamless, comfortable, and unforgettable. From booking to destination, we've got you covered.
          </p>
          <div className='flex flex-col sm:flex-row justify-center gap-3'>
            <button
              onClick={() => navigate('/packages')}
              className='glass-premium-light px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105 shadow-xl text-sm md:text-base'
            >
              Explore Packages
            </button>
            <button
              onClick={() => navigate('/contact-us')}
              className='glass-premium px-6 py-3 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-xl text-sm md:text-base'
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className='container mx-auto px-4 py-12 md:py-16'>
        <div className='text-center mb-8 md:mb-12'>
          <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
            Core Travel Services
          </h2>
          <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto'>
            Everything you need for your perfect journey, all in one place
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {mainServices.map((service, index) => (
            <div
              key={index}
              onClick={() => navigate(service.link)}
              className={`group cursor-pointer rounded-xl bg-gradient-to-br ${service.gradient} p-6 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:${service.borderColor} relative overflow-hidden`}
            >
              {/* Background Image */}
              <div
                className='absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-300'
                style={{
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              />

              <div className='relative z-10'>
                <div className={`w-14 h-14 ${service.bgColor} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform text-white`}>
                  {service.icon}
                </div>

                <h3 className={`text-xl md:text-2xl font-bold mb-2 ${service.textColor}`}>
                  {service.title}
                </h3>

                <p className={`${service.descColor} leading-relaxed mb-4 text-sm md:text-base`}>
                  {service.description}
                </p>

                {/* Features List */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4'>
                  {service.features.map((feature, idx) => (
                    <div key={idx} className='flex items-start gap-1.5'>
                      <CheckCircle className={`w-4 h-4 ${service.linkColor} flex-shrink-0 mt-0.5`} />
                      <span className={`text-xs md:text-sm ${service.descColor}`}>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className={`flex items-center ${service.linkColor} font-semibold group-hover:gap-2 gap-1.5 transition-all text-sm md:text-base`}>
                  Book Now
                  <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className='bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-950 dark:to-black py-12 md:py-16'>
        <div className='container mx-auto px-4'>
          <div className='text-center mb-8 md:mb-12'>
            <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
              Additional Services
            </h2>
            <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto'>
              Comprehensive travel solutions for every need
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className='group bg-white dark:bg-neutral-900 rounded-xl p-6 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2 border border-neutral-200 dark:border-neutral-800'
              >
                <div className='w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors'>
                  {service.icon}
                </div>
                <h3 className='text-lg font-bold mb-2'>{service.title}</h3>
                <p className='text-muted-foreground leading-relaxed text-sm'>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services