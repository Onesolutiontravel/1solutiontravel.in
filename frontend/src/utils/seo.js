/**
 * SEO Configuration & Utilities for 1solutiontravel.com
 * Central place for all SEO-related constants, page meta data, and helper functions.
 */

// ─── Site-Wide Meta Constants ────────────────────────────────────────────────

export const SITE_META = {
   siteName: '1solutiontravel',
   siteUrl: 'https://1solutiontravel.com',
   defaultTitle: '1solutiontravel - Your Trusted Travel Partner',
   titleTemplate: '%s | 1solutiontravel',
   defaultDescription:
      'Book flights, hotels, cars, buses, trains & tour packages with 1solutiontravel. 10+ years of travel expertise, 29,000+ happy travelers, 150+ destinations. Based in Siliguri, West Bengal.',
   defaultImage: 'https://1solutiontravel.com/logo-512.png',
   twitterHandle: '@1Travel8128',
   locale: 'en_IN',
   type: 'website',
   themeColor: '#16a34a',
};

// ─── Per-Page SEO Configuration ──────────────────────────────────────────────

export const PAGE_SEO = {
   '/': {
      title: '1solutiontravel - Your Trusted Travel Partner',
      description:
         'Book flights, hotels, cars, buses, trains & tour packages with 1solutiontravel. 10+ years of expertise, 29,000+ happy travelers. Best prices guaranteed.',
      useTitleTemplate: false,
   },
   '/about-us': {
      title: 'About Us - Our Story & Mission',
      description:
         'Learn about 1solutiontravel - 10+ years of travel excellence from Siliguri, West Bengal. 29,000+ happy travelers, 150+ destinations, 4.9-star rating.',
   },
   '/contact-us': {
      title: 'Contact Us - Get in Touch',
      description:
         'Contact 1solutiontravel for travel bookings & enquiries. Call +91 62968 69329, email Booking@1solutiontravel.com. Available 24/7 from Siliguri, West Bengal.',
   },
   '/packages': {
      title: 'Tour Packages - Explore India & Beyond',
      description:
         'Browse curated tour packages for families, honeymoons, adventures & pilgrimages. Destinations across India, Nepal, Bhutan & beyond. Book with 1solutiontravel.',
   },
   '/services': {
      title: 'Our Services - Flights, Hotels, Cars & More',
      description:
         'Comprehensive travel services: flight booking, hotel reservations, car & bus rental, train tickets, tour packages, visa assistance & 24/7 support.',
   },
   '/gallery': {
      title: 'Travel Gallery - Destination Photos',
      description:
         'Explore stunning travel photography from 150+ destinations. Adventure, cultural, beach, mountain, wildlife & heritage experiences by 1solutiontravel.',
   },
   '/flight-booking': {
      title: 'Flight Booking - Best Deals on Flights',
      description:
         'Book domestic & international flights at the best prices. Secure booking, instant confirmation & 24/7 support with 1solutiontravel.',
   },
   '/car-booking': {
      title: 'Car Booking - Rent Cars at Best Prices',
      description:
         'Rent cars for your journey with competitive pricing, wide vehicle selection & flexible rental options. Book with 1solutiontravel today.',
   },
   '/bus-booking': {
      title: 'Bus Booking - Comfortable Bus Travel',
      description:
         'Book bus tickets for comfortable travel across destinations. Affordable fares, comfortable seating & on-time service with 1solutiontravel.',
   },
   '/trains': {
      title: 'Train Booking - Book Train Tickets Online',
      description:
         'Book train tickets for a scenic journey across India. Instant confirmation, easy cancellation & live status tracking with 1solutiontravel.',
   },
   '/hotels': {
      title: 'Hotel Booking - Find Perfect Accommodation',
      description:
         'Discover and book verified hotels & accommodations at best prices. Flexible booking, verified properties & 24/7 support with 1solutiontravel.',
   },
   '/privacy-policy': {
      title: 'Privacy Policy',
      description:
         'Privacy policy of 1solutiontravel.com. Learn how we collect, use and protect your personal information. Last updated January 2026.',
   },
   '/terms-conditions': {
      title: 'Terms & Conditions',
      description:
         'Terms and conditions for using 1solutiontravel.com services. Read about booking process, user responsibilities & service terms.',
   },
   '/refund-policy': {
      title: 'Refund Policy',
      description:
         'Refund and cancellation policy for 1solutiontravel.com. Understand our no-refund policy, booking confirmation & cancellation terms.',
   },
   '/payment': {
      title: 'Payment - Secure Online Payment',
      description:
         'Make secure payments for your travel bookings via UPI, QR code & more. Safe and instant payment processing with 1solutiontravel.',
      noindex: true,
   },
   // Auth routes (noindex)
   '/login': {
      title: 'Login',
      description: 'Login to your 1solutiontravel account to manage bookings and travel plans.',
      noindex: true,
   },
   '/register': {
      title: 'Create Account',
      description: 'Register for a 1solutiontravel account to start booking your travel adventures.',
      noindex: true,
   },
   '/verify-otp': {
      title: 'Verify OTP',
      description: 'Verify your account with one-time password.',
      noindex: true,
   },
   '/forgot-password': {
      title: 'Forgot Password',
      description: 'Reset your 1solutiontravel account password.',
      noindex: true,
   },
   '/reset-password': {
      title: 'Reset Password',
      description: 'Set a new password for your 1solutiontravel account.',
      noindex: true,
   },
   '/profile': {
      title: 'My Profile',
      description: 'View and manage your 1solutiontravel profile and booking history.',
      noindex: true,
   },
};

// ─── Breadcrumb Route Labels ─────────────────────────────────────────────────

export const BREADCRUMB_LABELS = {
   '/': 'Home',
   '/about-us': 'About Us',
   '/contact-us': 'Contact Us',
   '/packages': 'Tour Packages',
   '/services': 'Services',
   '/gallery': 'Gallery',
   '/flight-booking': 'Flight Booking',
   '/car-booking': 'Car Booking',
   '/bus-booking': 'Bus Booking',
   '/trains': 'Train Booking',
   '/hotels': 'Hotel Booking',
   '/privacy-policy': 'Privacy Policy',
   '/terms-conditions': 'Terms & Conditions',
   '/refund-policy': 'Refund Policy',
   '/payment': 'Payment',
   '/login': 'Login',
   '/register': 'Register',
   '/profile': 'My Profile',
};

// ─── Structured Data Generators ──────────────────────────────────────────────

/**
 * TravelAgency (LocalBusiness) structured data — used on all public pages.
 */
export const getTravelAgencySchema = () => ({
   '@context': 'https://schema.org',
   '@type': 'TravelAgency',
   name: '1solutiontravel',
   alternateName: 'One Solution Travel',
   url: 'https://1solutiontravel.com',
   logo: 'https://1solutiontravel.com/logo-512.png',
   image: 'https://1solutiontravel.com/logo-512.png',
   description:
      'Your trusted travel partner for flights, hotels, cars, buses, trains & tour packages. 10+ years of excellence.',
   address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bagdogra',
      addressLocality: 'Siliguri',
      addressRegion: 'West Bengal',
      postalCode: '734014',
      addressCountry: 'IN',
   },
   telephone: ['+91-62968-69329', '+91-96473-64358'],
   email: 'Booking@1solutiontravel.com',
   openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
         'Monday',
         'Tuesday',
         'Wednesday',
         'Thursday',
         'Friday',
         'Saturday',
         'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
   },
   sameAs: [
      'https://www.facebook.com/profile.php?id=61586796278633',
      'https://www.instagram.com/1solutiontravel',
      'https://x.com/1Travel8128',
      'https://www.linkedin.com/in/one-travel-solution-1b593a3b1',
   ],
   aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '29000',
      bestRating: '5',
   },
   foundingDate: '2014',
   areaServed: ['India', 'Nepal', 'Bhutan'],
   priceRange: '$$',
});

/**
 * WebSite with SearchAction structured data — used on home page.
 */
export const getWebSiteSchema = () => ({
   '@context': 'https://schema.org',
   '@type': 'WebSite',
   name: '1solutiontravel',
   url: 'https://1solutiontravel.com',
   potentialAction: {
      '@type': 'SearchAction',
      target: 'https://1solutiontravel.com/packages?search={search_term_string}',
      'query-input': 'required name=search_term_string',
   },
});

/**
 * FAQPage structured data — used on home page with FAQ section.
 */
export const getFAQSchema = (faqItems) => ({
   '@context': 'https://schema.org',
   '@type': 'FAQPage',
   mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
         '@type': 'Answer',
         text: faq.answer,
      },
   })),
});

/**
 * BreadcrumbList structured data — auto-generated from breadcrumb items.
 */
export const getBreadcrumbSchema = (items) => ({
   '@context': 'https://schema.org',
   '@type': 'BreadcrumbList',
   itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
   })),
});

/**
 * TouristTrip structured data — used on package detail pages.
 */
export const getTouristTripSchema = (pkg) => ({
   '@context': 'https://schema.org',
   '@type': 'TouristTrip',
   name: pkg.title,
   description: pkg.description,
   image: pkg.images?.[0] || 'https://1solutiontravel.com/logo-512.png',
   touristType: pkg.category || 'General',
   offers: {
      '@type': 'Offer',
      price: pkg.startingPrice,
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
   },
   provider: {
      '@type': 'TravelAgency',
      name: '1solutiontravel',
      url: 'https://1solutiontravel.com',
   },
});

// ─── Helper Functions ────────────────────────────────────────────────────────

/**
 * Build breadcrumb items array from a pathname.
 * @param {string} pathname - Current route pathname (e.g. '/packages/abc123')
 * @param {string} [dynamicLabel] - Optional override for the last segment label (e.g. package title)
 * @returns {Array<{name: string, url: string}>}
 */
export const buildBreadcrumbs = (pathname, dynamicLabel) => {
   const items = [{ name: 'Home', url: 'https://1solutiontravel.com/' }];

   if (pathname === '/') return items;

   const segments = pathname.split('/').filter(Boolean);
   let currentPath = '';

   segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;

      // Use dynamic label for last segment if provided
      const label =
         isLast && dynamicLabel
            ? dynamicLabel
            : BREADCRUMB_LABELS[currentPath] || segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      items.push({
         name: label,
         url: `https://1solutiontravel.com${currentPath}`,
      });
   });

   return items;
};

/**
 * Get the formatted page title using template.
 * @param {string} title - Page-specific title
 * @param {boolean} [useTemplate=true] - Whether to use the title template
 * @returns {string}
 */
export const getPageTitle = (title, useTemplate = true) => {
   if (!useTemplate) return title;
   return SITE_META.titleTemplate.replace('%s', title);
};
