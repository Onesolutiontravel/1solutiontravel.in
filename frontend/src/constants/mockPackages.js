// Mock Packages Data - Replace with API calls later

export const MOCK_PACKAGES = [
   {
      id: 1,
      title: 'Golden Triangle Tour',
      category: 'Cultural',
      duration: '6 Days 5 Nights',
      highlights: ['Taj Mahal', 'Amber Fort', 'City Palace'],
      startingPrice: 15999,
      description: 'Explore Delhi, Agra & Jaipur with iconic landmarks and rich heritage.',
      image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
      images: [
         'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200',
         'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200',
         'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200',
      ],
      rating: 4.8,
      totalReviews: 342,
   },
   {
      id: 2,
      title: 'Kerala Backwaters',
      category: 'Beach',
      duration: '5 Days 4 Nights',
      highlights: ['Houseboat Stay', 'Backwaters', 'Beaches'],
      startingPrice: 18999,
      description: 'Serene backwaters, pristine beaches, and rejuvenating Ayurveda.',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      images: [
         'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200',
         'https://images.unsplash.com/photo-1580837119756-563d608dd119?w=1200',
         'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200',
      ],
      rating: 4.9,
      totalReviews: 428,
   },
   {
      id: 3,
      title: 'Rajasthan Heritage',
      category: 'Cultural',
      duration: '8 Days 7 Nights',
      highlights: ['Desert Safari', 'Forts', 'Palaces'],
      startingPrice: 24999,
      description: 'Royal grandeur with magnificent forts and vibrant culture.',
      image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
      images: [
         'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=1200',
         'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200',
         'https://images.unsplash.com/photo-1623923382098-e0b7f02e8157?w=1200',
      ],
      rating: 4.7,
      totalReviews: 285,
   },
   {
      id: 4,
      title: 'Himalayan Adventure',
      category: 'Adventure',
      duration: '7 Days 6 Nights',
      highlights: ['Rohtang Pass', 'Pangong Lake', 'Monasteries'],
      startingPrice: 28999,
      description: 'Epic Himalayan adventure through stunning mountain landscapes.',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      images: [
         'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200',
         'https://images.unsplash.com/photo-1571334893745-276e1739921b?w=1200',
         'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
      ],
      rating: 4.9,
      totalReviews: 198,
   },
   {
      id: 5,
      title: 'Goa Beach Paradise',
      category: 'Beach',
      duration: '4 Days 3 Nights',
      highlights: ['Beach Hopping', 'Water Sports', 'Nightlife'],
      startingPrice: 12999,
      description: 'Golden beaches, vibrant nightlife, and Portuguese heritage.',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
      images: [
         'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200',
         'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200',
         'https://images.unsplash.com/photo-1550743387-f2a6c08e2e4d?w=1200',
      ],
      rating: 4.6,
      totalReviews: 512,
   },
   {
      id: 6,
      title: 'Varanasi Spiritual',
      category: 'Pilgrimage',
      duration: '3 Days 2 Nights',
      highlights: ['Ganga Aarti', 'Boat Ride', 'Temples'],
      startingPrice: 9999,
      description: 'Spiritual journey through the sacred city on Ganges River.',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800',
      images: [
         'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1200',
         'https://images.unsplash.com/photo-1548013146-72479768bada?w=1200',
         'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=1200',
      ],
      rating: 4.8,
      totalReviews: 276,
   },
];

// Category options
export const PACKAGE_CATEGORIES = [
   'All',
   'Family',
   'Honeymoon',
   'Hill Station',
   'Wildlife',
   'Adventure',
   'International',
   'Cultural',
   'Pilgrimage',
   'Domestic',
   'Other',
];

// About Us - Team Members
export const TEAM_MEMBERS = [
   {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      description: "15+ years in travel industry"
   },
   {
      name: "Priya Sharma",
      role: "Head of Operations",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
      description: "Expert in customer experience"
   },
   {
      name: "Amit Patel",
      role: "Travel Curator",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      description: "Explored 100+ destinations"
   },
   {
      name: "Sneha Reddy",
      role: "Customer Success Manager",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      description: "24/7 support specialist"
   }
];

// About Us - Company Milestones
export const COMPANY_MILESTONES = [
   { year: "2014", title: "Founded", description: "Started with a dream to make travel accessible" },
   { year: "2017", title: "10K+ Travelers", description: "Crossed our first major milestone" },
   { year: "2020", title: "Pan-India Expansion", description: "Expanded to 150+ destinations" },
   { year: "2024", title: "Industry Leader", description: "Became top-rated travel platform" }
];

// About Us - Core Values
export const CORE_VALUES = [
   {
      icon: "Heart",
      title: "Customer First",
      description: "Your satisfaction is our top priority. We go the extra mile to ensure every journey is memorable."
   },
   {
      icon: "Shield",
      title: "Trust & Safety",
      description: "Verified partners, secure bookings, and 24/7 support for your peace of mind."
   },
   {
      icon: "Award",
      title: "Excellence",
      description: "We maintain the highest standards in service quality and customer satisfaction."
   },
   {
      icon: "Globe",
      title: "Exploration",
      description: "We believe travel enriches lives and we're here to make it accessible to everyone."
   }
];

// Contact Us - Contact Information
export const CONTACT_INFO = [
   {
      icon: "Phone",
      title: "Call Us",
      details: "+91 62968 69329",
      link: "tel:+916296869329",
      description: "24/7, Every Day"
   },
   {
      icon: "Mail",
      title: "Email Us",
      details: "Booking@1solutiontravel.com",
      link: "mailto:Booking@1solutiontravel.com",
      description: "24/7 Support - Quick Response"
   },
   {
      icon: "MapPin",
      title: "Visit Us",
      details: "Bagdogra, Siliguri",
      link: "#map",
      description: "Dist: Darjeeling, West Bengal - 734014"
   },
   {
      icon: "Clock",
      title: "Working Hours",
      details: "24/7 Available",
      link: null,
      description: "Monday to Sunday - All Day, Every Day"
   }
];

// Contact Us - Social Media Links
export const SOCIAL_LINKS = [
   { icon: "Facebook", name: 'Facebook', link: 'https://www.facebook.com/profile.php?id=61586796278633', color: 'hover:text-blue-600' },
   { icon: "Instagram", name: 'Instagram', link: 'https://www.instagram.com/1solutiontravel?igsh=MTF4MGJ3c3FiZWZuOQ==', color: 'hover:text-pink-600' },
   { icon: "Twitter", name: 'Twitter', link: 'https://x.com/1Travel8128', color: 'hover:text-blue-400' },
   { icon: "Linkedin", name: 'LinkedIn', link: 'https://www.linkedin.com/in/one-travel-solution-1b593a3b1', color: 'hover:text-blue-700' },
   { icon: "MessageCircle", name: 'WhatsApp', link: 'https://wa.me/916296869329', color: 'hover:text-green-600' }
];

// Contact Us - Quick Contact Options
export const QUICK_CONTACTS = [
   { title: "Book a Package", action: "Call Now", link: "tel:+916296869329" },
   { title: "Emergency Support", action: "24/7 Helpline", link: "tel:+919647364358" },
   { title: "Group Bookings", action: "Get Quote", link: "mailto:Support@1solutiontravel.com" }
];

// Parallax destinations for hero section - North Bengal Hill Stations
export const PARALLAX_DESTINATIONS = [
   {
      title: "Darjeeling Hilltown",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636730/DARJILING_01_tlj5lj.jpg"
   },
   {
      title: "Himalayan Mountains of Sikkim",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636997/SIKIM__1_bahb6p.jpg"
   },
   {
      title: "Meghalaya",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636849/MEGHALAYA_01_jksivo.jpg"
   },
   {
      title: "Arunachal Pradesh",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636550/ARUNACHAL_PRADESH_01_vtjtsk.jpg"
   },
   {
      title: "Bhutan - Paro Valley",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636625/BHUTAN_01_beduap.jpg"
   },
   {
      title: "Nepal",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636916/NEPAL_01_h7jzyi.jpg"
   },
   {
      title: "Dubai",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&q=80&auto=format"
   },
   {
      title: "Philippines",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=300&q=80&auto=format"
   },
   {
      title: "Thailand",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=300&q=80&auto=format"
   },
   {
      title: "Kashmir",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1715457573748-8e8a70b2c1be?w=300&q=80&auto=format"
   },
   {
      title: "Ladakh",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1593118845043-359e5f628214?w=300&q=80&auto=format"
   },
   {
      title: "Uttarakhand",
      link: "/packages",
      thumbnail: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=300&q=80&auto=format"
   },
   {
      title: "Sela Lake",
      link: "/packages",
      thumbnail: "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_300/v1770636552/ARUNACHAL_PRADESH_02_r1yzhw.jpg"
   },
];

// Testimonials Data
export const TESTIMONIALS_DATA = [
   {
      id: 1,
      name: 'Rajesh Kumar Sharma',
      role: 'Honeymoon Trip',
      rating: 5,
      text: "I've been using this travel service for nearly two years, and it has been incredibly user-friendly. They made planning my dream vacation effortless and memorable! The Darjeeling package was absolutely romantic."
   },
   {
      id: 2,
      name: 'Priya Devi',
      role: 'Solo Trip',
      rating: 5,
      text: 'Exceptional service! The team helped me find the perfect destinations within my budget. Their 24/7 support made my solo journey through North Bengal stress-free and empowering.'
   },
   {
      id: 3,
      name: 'Amit Chowdhury',
      role: 'Family Vacation',
      rating: 5,
      text: 'Our family vacation was absolutely perfect thanks to their expert planning. Every detail was taken care of, and we created memories that will last a lifetime in the beautiful hills of Kalimpong.'
   },
   {
      id: 4,
      name: 'Sanjay Gupta',
      role: 'Adventure Trip',
      rating: 5,
      text: 'The adventure trek to Sandakphu was phenomenal! Professional guides, amazing hospitality, and breathtaking views. Highly recommend for thrill-seekers looking to explore North Bengal.'
   },
   {
      id: 5,
      name: 'Meera Banerjee',
      role: 'Group Tour',
      rating: 5,
      text: 'Organized a group tour for 15 friends to Sikkim and North Bengal. Everything was perfectly coordinated - from hotels to sightseeing. Will definitely book again!'
   },
   {
      id: 6,
      name: 'Vikram Singh',
      role: 'Weekend Getaway',
      rating: 5,
      text: 'Perfect quick escape from Siliguri to Mirik! The tea garden visits and lake activities were rejuvenating. Great service for short trips and weekend plans.'
   },
   {
      id: 7,
      name: 'Ananya Das',
      role: 'Pilgrimage Tour',
      rating: 5,
      text: 'The spiritual journey to monasteries in Darjeeling and Sikkim was deeply moving. The team respected our religious needs and arranged everything beautifully.'
   },
   {
      id: 8,
      name: 'Rahul Bhattacharya',
      role: 'Corporate Retreat',
      rating: 5,
      text: 'Booked a corporate team retreat in Gangtok. Professional arrangements, excellent venues, and team-building activities were top-notch. Our team loved it!'
   }
];

// Popular Destinations - Home Page
export const POPULAR_DESTINATIONS = [
   {
      title: 'Darjeeling',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636730/DARJILING_04_rkr0cn.jpg',
      description: 'The Queen of Hills - Famous for world-class tea gardens, stunning views of Kanchenjunga, the iconic Toy Train, and charming colonial architecture.'
   },
   {
      title: 'Nepal Mountains',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636914/NEPAL_03_wfrpfy.jpg',
      description: 'Home to the mighty Himalayas - Experience breathtaking mountain vistas, ancient temples, vibrant culture, and warm Nepalese hospitality.'
   },
   {
      title: 'Sikkim Lakes',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770637059/SIKIM__4_ezcc8k.jpg',
      description: 'Crystal clear alpine lakes - Discover the pristine beauty of Tsomgo, Gurudongmar, and enchanting glacial lakes nestled in the Himalayas.'
   },
   {
      title: 'Bhutan Cultural Dance',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636651/BHUTAN_03_nahob6.jpg',
      description: 'Land of Happiness - Experience ancient Buddhist traditions, colorful masked dances, fortress monasteries, and the last Himalayan kingdom\'s rich heritage.'
   },
   {
      title: 'Krang Suri Waterfall',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636847/MEGHALAYA_05_znltxh.jpg',
      description: 'Nature\'s crystal pool - Marvel at the turquoise blue waters cascading through lush green hills, one of Meghalaya\'s most stunning natural wonders.'
   },
   {
      title: 'Dubai',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80&auto=format',
      description: 'City of Gold - Explore futuristic skyscrapers, luxurious shopping malls, desert safaris, and the iconic Burj Khalifa in this dazzling Middle Eastern gem.'
   },
   {
      title: 'Philippines',
      image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&q=80&auto=format',
      description: 'Tropical Paradise - Dive into crystal-clear waters, relax on pristine white-sand beaches, and explore over 7,000 islands of natural beauty.'
   },
   {
      title: 'Thailand',
      image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80&auto=format',
      description: 'Land of Smiles - From ornate temples and floating markets to vibrant nightlife and world-famous street food, Thailand has it all.'
   },
   {
      title: 'Kashmir',
      image: 'https://images.unsplash.com/photo-1715457573748-8e8a70b2c1be?w=300&q=80&auto=format',
      description: 'Paradise on Earth - Drift along serene Dal Lake houseboats, wander through saffron fields, and witness the snow-capped majesty of the Pir Panjal range.'
   },
   {
      title: 'Ladakh',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80&auto=format',
      description: 'Land of High Passes - Experience the raw beauty of barren mountains, ancient monasteries, turquoise Pangong Lake, and the thrill of high-altitude adventure.'
   },
   {
      title: 'Uttarakhand',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80&auto=format',
      description: 'Devbhoomi - The Land of Gods awaits with sacred rivers, lush valley treks to Kedarnath, Rishikesh\'s spiritual energy, and Jim Corbett\'s wild tigers.'
   },
];

// Discover Places - Home Page Carousel
export const DISCOVER_DESTINATIONS = [
   {
      name: 'Lush Rolling Tea Gardens',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636733/DARJILING_05_hbcsrc.jpg',
      alt: 'Lush Rolling Tea Gardens'
   },
   {
      name: 'Tsuglagkhang Complex',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636673/BHUTAN_04_fi8mq8.jpg',
      alt: 'Tsuglagkhang Complex'
   },
   {
      name: 'Nepal',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636916/NEPAL_04_praf2m.jpg',
      alt: 'Nepal'
   },
   {
      name: 'Yumthang Valley',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770637061/SIKIM__6_bbcrkw.jpg',
      alt: 'Yumthang Valley'
   },
   {
      name: 'Bridge in Dawki',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636866/MEGHALAYA_07_ivejz8.jpg',
      alt: 'Bridge in Dawki'
   },
   {
      name: 'Tawang Monastery',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636562/ARUNACHAL_PRADESH_03_op9ggu.jpg',
      alt: 'Tawang Monastery'
   },
   {
      name: 'Chele La Pass',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770637066/SIKIM__7_at99ou.jpg',
      alt: 'Chele La Pass'
   },
   // {
   //    name: 'Namche Bazaar',
   //    image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636921/NEPAL_05_u3oern.jpg',
   //    alt: 'Namche Bazaar'
   // },
   {
      name: 'Punakha Dzong',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636632/BHUTAN_05_yyknli.jpg',
      alt: 'Punakha Dzong'
   },
   {
      name: 'Gurudongmar Lake',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770637003/SIKIM__8_fdt2mo.jpg',
      alt: 'Gurudongmar Lake'
   },
   {
      name: 'Shnongpdeng',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636866/MEGHALAYA_07_ivejz8.jpg',
      alt: 'Shnongpdeng'
   },
   {
      name: 'Buddha Statue',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636993/SIKIM__9_zhv5qn.jpg',
      alt: 'Buddha Statue'
   }
];

// Booking Services - Home Page
export const BOOKING_SERVICES = [
   {
      id: 'flight',
      title: 'Flight Booking',
      description: 'Book domestic and international flights at the best prices. Compare airlines and find the perfect flight for your journey.',
      gradient: 'from-blue-50 to-blue-100 dark:from-blue-950 dark:to-black',
      hoverBorder: 'hover:border-blue-500',
      iconBg: 'bg-blue-600 dark:bg-blue-500',
      textColor: 'text-blue-900 dark:text-blue-100',
      descColor: 'text-blue-700 dark:text-blue-300',
      ctaColor: 'text-blue-600 dark:text-blue-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636915/NEPAL_06_bdqmy8.jpg',
      route: '/flight-booking'
   },
   {
      id: 'hotel',
      title: 'Hotel Booking',
      description: 'Find and book comfortable hotels worldwide. From luxury resorts to budget stays, get the best deals on accommodations.',
      gradient: 'from-purple-50 to-purple-100 dark:from-purple-950 dark:to-black',
      hoverBorder: 'hover:border-purple-500',
      iconBg: 'bg-purple-600 dark:bg-purple-500',
      textColor: 'text-purple-900 dark:text-purple-100',
      descColor: 'text-purple-700 dark:text-purple-300',
      ctaColor: 'text-purple-600 dark:text-purple-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636624/BHUTAN_06_nfx7hu.jpg',
      route: '/hotels'
   },
   {
      id: 'car',
      title: 'Car Booking',
      description: 'Rent a car for your trip from our wide selection of vehicles. Enjoy flexible rentals with competitive rates and great service.',
      gradient: 'from-orange-50 to-orange-100 dark:from-orange-950 dark:to-black',
      hoverBorder: 'hover:border-orange-500',
      iconBg: 'bg-orange-600 dark:bg-orange-500',
      textColor: 'text-orange-900 dark:text-orange-100',
      descColor: 'text-orange-700 dark:text-orange-300',
      ctaColor: 'text-orange-600 dark:text-orange-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770637059/SIKIM__10_kl7o0v.jpg',
      route: '/car-booking'
   },
   {
      id: 'bus',
      title: 'Bus Booking',
      description: 'Travel comfortably with our reliable bus services. Book seats on routes across the country with convenient timings.',
      gradient: 'from-green-50 to-green-100 dark:from-green-950 dark:to-black',
      hoverBorder: 'hover:border-green-500',
      iconBg: 'bg-green-600 dark:bg-green-500',
      textColor: 'text-green-900 dark:text-green-100',
      descColor: 'text-green-700 dark:text-green-300',
      ctaColor: 'text-green-600 dark:text-green-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636866/MEGHALAYA_07_ivejz8.jpg',
      route: '/bus-booking'
   },
   {
      id: 'train',
      title: 'Train Booking',
      description: 'Experience comfortable train journeys across India. Book confirmed tickets with multiple class options and hassle-free reservations.',
      gradient: 'from-red-50 to-red-100 dark:from-red-950 dark:to-black',
      hoverBorder: 'hover:border-red-500',
      iconBg: 'bg-red-600 dark:bg-red-500',
      textColor: 'text-red-900 dark:text-red-100',
      descColor: 'text-red-700 dark:text-red-300',
      ctaColor: 'text-red-600 dark:text-red-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636920/NEPAL_07_hzztue.jpg',
      route: '/trains'
   },
   {
      id: 'package',
      title: 'Tour Packages',
      description: 'Explore curated tour packages with everything included. From sightseeing to activities, experience hassle-free vacations.',
      gradient: 'from-teal-50 to-teal-100 dark:from-teal-950 dark:to-black',
      hoverBorder: 'hover:border-teal-500',
      iconBg: 'bg-teal-600 dark:bg-teal-500',
      textColor: 'text-teal-900 dark:text-teal-100',
      descColor: 'text-teal-700 dark:text-teal-300',
      ctaColor: 'text-teal-600 dark:text-teal-400',
      bgImage: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770637007/SIKIM__11_mzxuhh.jpg',
      route: '/packages'
   }
];

// Travel Tips / Blog Data - Home Page
export const TRAVEL_TIPS = [
   {
      id: 1,
      title: 'Best Time to Visit Darjeeling: A Seasonal Guide',
      category: 'Travel Guide',
      excerpt: 'Plan your perfect Darjeeling getaway with our month-by-month breakdown of weather, crowds, and experiences across every season.',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636730/DARJILING_04_rkr0cn.jpg',
      readTime: '5 min read',
      date: 'Feb 2026'
   },
   {
      id: 2,
      title: 'Top 10 Hidden Gems in Sikkim You Must Explore',
      category: 'Destinations',
      excerpt: 'Beyond Gangtok lies a world of untouched beauty. Discover secret valleys, sacred lakes, and villages frozen in time.',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770637058/SIKIM__5_cys6my.jpg',
      readTime: '7 min read',
      date: 'Jan 2026'
   },
   {
      id: 3,
      title: 'A Complete Packing Guide for Himalayan Treks',
      category: 'Tips & Tricks',
      excerpt: 'From layering essentials to must-have gear — everything you need to pack for a comfortable and safe Himalayan adventure.',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636562/ARUNACHAL_PRADESH_03_op9ggu.jpg',
      readTime: '6 min read',
      date: 'Jan 2026'
   },
   {
      id: 4,
      title: 'Exploring the Living Root Bridges of Meghalaya',
      category: 'Adventure',
      excerpt: 'Witness one of nature\'s greatest architectural marvels — centuries-old bridges grown from living tree roots deep in the Khasi hills.',
      image: 'https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_800/v1770636847/MEGHALAYA_05_znltxh.jpg',
      readTime: '4 min read',
      date: 'Dec 2025'
   }
];

// Trust Badges / Why Trust Us - Home Page
export const TRUST_BADGES = [
   {
      icon: 'Shield',
      title: 'Secure Payments',
      description: '256-bit SSL encrypted transactions'
   },
   {
      icon: 'BadgeCheck',
      title: 'Verified Partners',
      description: 'All hotels & operators vetted'
   },
   {
      icon: 'HeadphonesIcon',
      title: '24/7 Support',
      description: 'Round-the-clock assistance'
   },
   {
      icon: 'RefreshCcw',
      title: 'Easy Refunds',
      description: 'Hassle-free cancellation policy'
   },
   {
      icon: 'Star',
      title: '29,000+ Travelers',
      description: 'Trusted by thousands'
   },
   {
      icon: 'MapPin',
      title: '150+ Destinations',
      description: 'Across North East India'
   }
];

// FAQ Data - Home Page
export const FAQ_DATA = [
   {
      id: 'faq-1',
      question: 'How do I book a travel package?',
      answer: 'Booking a travel package is simple! Browse through our packages, select your preferred destination, choose your dates, and click on "Book Now". You can also contact our travel experts via WhatsApp or phone for personalized assistance with your booking.',
   },
   {
      id: 'faq-2',
      question: 'What is your cancellation policy?',
      answer: 'Our cancellation policy varies by package and booking type. Generally, cancellations made 30+ days before departure receive a full refund minus processing fees. Cancellations within 15-30 days receive 50% refund, and cancellations within 15 days are non-refundable. Please check specific package terms for detailed information.',
   },
   {
      id: 'faq-4',
      question: 'Can I customize my travel package?',
      answer: 'Absolutely! We specialize in creating customized travel experiences. Contact our travel experts to discuss your preferences, budget, and interests. We can modify existing packages or create entirely new itineraries tailored to your needs.',
   },
   {
      id: 'faq-5',
      question: 'What payment methods do you accept?',
      answer: 'We accept multiple payment methods including credit/debit cards, net banking, UPI, digital wallets, and bank transfers. For larger bookings, we also offer installment payment plans. All transactions are secured with industry-standard encryption.',
   },
   {
      id: 'faq-6',
      question: 'Do you provide visa assistance?',
      answer: 'Yes, we provide complete visa assistance for international travel. Our team helps with document preparation, application submission, and tracking. Visa fees and processing times vary by destination and nationality.',
   },
   {
      id: 'faq-7',
      question: 'What happens if my flight gets delayed or cancelled?',
      answer: 'In case of flight delays or cancellations, our 24/7 support team will assist you with rebooking and alternative arrangements. We work closely with airlines to minimize disruptions to your travel plans.',
   },
   {
      id: 'faq-8',
      question: 'Are group discounts available?',
      answer: 'Yes! We offer attractive group discounts for bookings of 10 or more travelers. The discount percentage varies by package and season. Contact our sales team for a customized group travel quote and special group rates.',
   },
   {
      id: 'faq-9',
      question: 'What is included in the package price?',
      answer: 'Package inclusions vary by destination but typically include accommodation, transfers, sightseeing, meals as specified, and tour guide services. Flight tickets, visa fees, and personal expenses are usually excluded unless specifically mentioned.',
   },
   {
      id: 'faq-10',
      question: 'How do I contact customer support during my trip?',
      answer: 'We provide 24/7 customer support during your trip. You\'ll receive emergency contact numbers, WhatsApp support, and email assistance. Our local representatives are also available at most destinations to help with any on-ground requirements.',
   },
];
