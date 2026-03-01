import PhoneNumberInput from './PhoneNumberInput';

/**
 * Marketing Campaigns Configuration
 * 
 * Each campaign object can have:
 * - id: Unique identifier (required)
 * - title: Campaign title (required)
 * - description: Campaign description
 * - cta: Call-to-action button { label, onClick }
 * - component: Custom React component to inject into the dialog (optional)
 * - componentProps: Props to pass to the custom component (optional)
 * - image: Image URL
 * - imageAlt: Alt text for image
 * - icon: Icon component (for no-image layout)
 * - tagline: Additional tagline (for no-image layout)
 * - additionalInfo: Small text below CTA
 * - dismissDuration: Hours before showing again (default: 24)
 * - showDelay: Milliseconds before showing (default: 1000)
 * - isProcessing: Show loading spinner
 */

export const marketingCampaigns = {
   // End-to-End Support Campaign - Phone Number Collection
   endToEndSupport: {
      id: 'end_to_end_support_2026_01',
      title: 'We Support You End to End',
      description: 'Get personalized assistance for your travel journey. Share your number and our travel experts will guide you through every step of your adventure!',

      // 🎯 INJECTABLE COMPONENT - Phone number input form
      component: PhoneNumberInput,
      componentProps: {
         onSubmit: async (phoneNumber) => {
            // TODO: API integration will be added later
            // Placeholder handler for phone number submission
            console.log('Phone number submitted:', phoneNumber);

            // Future API call structure:
            // const response = await api.post('/api/submit-phone', { 
            //    phone: phoneNumber,
            //    timestamp: new Date().toISOString() 
            // });

            return Promise.resolve(); // Simulate successful submission for now
         },
      },

      lottiePath: '/support.json', // High-quality Lottie animation for visual engagement
      imageAlt: 'End to end travel support animation',
      additionalInfo: 'We respect your privacy. Your number will only be used for travel support.',
      dismissDuration: 24, // 24 hours
      showDelay: 2000, // 2 seconds after page load
   },

   // Upcoming Webinar Campaign (Example from reference)
   upcomingWebinar: {
      id: 'webinar_japan_2026',
      title: 'Upcoming Webinar',
      description: 'Join us to learn all about Japan and how to plan your dream trip to this amazing destination!',
      cta: {
         label: 'REGISTER NOW',
         onClick: (navigate) => {
            // Handle webinar registration - external link still uses window.open
            window.open('https://your-webinar-link.com', '_blank');
         },
      },
      image: '/images/japan-specialist.jpg',
      imageAlt: 'Register for Japan webinar',
      dismissDuration: 24,
      showDelay: 3000,
   },

   // Special Offer Campaign
   specialOffer: {
      id: 'summer_sale_2026',
      title: '🌴 Summer Sale - 30% Off',
      description: 'Book your dream vacation now and save big! Limited time offer on selected packages. Don\'t miss out on the adventure of a lifetime.',
      cta: {
         label: 'VIEW PACKAGES',
         onClick: (navigate) => {
            navigate('/packages');
         },
      },
      tagline: 'Limited Time Offer',
      icon: '🎉',
      additionalInfo: 'Offer valid until the end of the month.',
      dismissDuration: 12, // 12 hours
      showDelay: 1500,
   },

   // Early Bird Discount
   earlyBird: {
      id: 'early_bird_2026_q2',
      title: 'Early Bird Special',
      description: 'Be the first to book our new exotic destinations and get 20% off! Reserve your spot before everyone else.',
      cta: {
         label: 'BOOK NOW',
         onClick: (navigate) => {
            navigate('/packages');
         },
      },
      icon: '🐦',
      tagline: 'First Come, First Served',
      dismissDuration: 48, // 48 hours
      showDelay: 2500,
   },

   // Newsletter Subscription
   newsletter: {
      id: 'newsletter_subscribe_2026',
      title: 'Stay Updated',
      description: 'Subscribe to our newsletter and get the latest travel tips, exclusive deals, and destination guides delivered to your inbox.',
      cta: {
         label: 'SUBSCRIBE',
         onClick: (navigate) => {
            // Handle newsletter subscription
            navigate('/contact-us?newsletter=true');
         },
      },
      icon: '✉️',
      tagline: 'Never Miss an Adventure',
      additionalInfo: 'Unsubscribe anytime. We respect your privacy.',
      dismissDuration: 72, // 72 hours (3 days)
      showDelay: 4000,
   },
};

/**
 * Get active campaign based on conditions
 * @param {boolean} isAuthenticated - Whether user is authenticated (from AuthContext)
 * @param {Object} user - User data from /me API (from AuthContext)
 *                        Example: { _id, name, email, phone, createdAt, updatedAt, userId, id }
 * @returns {Object|null} - Active campaign or null
 * 
 * IMPORTANT: Campaigns are now shown to ALL users regardless of authentication status
 */
export const getActiveCampaign = (isAuthenticated = false, user = null) => {
   // ============================================
   // SHOW CAMPAIGN TO ALL USERS
   // ============================================
   // Display the end-to-end support campaign to everyone
   return marketingCampaigns.endToEndSupport;

   // ============================================
   // OPTIONAL: Add custom logic for different campaigns
   // ============================================
   // You can add conditions here to show different campaigns:

   // Example 1: Date-based campaigns
   // const now = new Date();
   // if (now.getMonth() === 6) { // July
   //    return marketingCampaigns.specialOffer;
   // }

   // Example 2: User-specific campaigns (for authenticated users)
   // if (isAuthenticated && user && user.createdAt) {
   //    const accountAge = Date.now() - new Date(user.createdAt).getTime();
   //    const daysSinceRegistration = accountAge / (1000 * 60 * 60 * 24);
   //    
   //    // Show newsletter campaign to users registered for more than 7 days
   //    if (daysSinceRegistration > 7) {
   //       return marketingCampaigns.newsletter;
   //    }
   // }

   // Example 3: Show different campaigns based on authentication
   // if (isAuthenticated) {
   //    return marketingCampaigns.specialOffer;
   // } else {
   //    return marketingCampaigns.endToEndSupport;
   // }
};
