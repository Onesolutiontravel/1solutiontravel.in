import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const sections = [
   {
      title: 'Main Pages',
      links: [
         { label: 'Home', path: '/' },
         { label: 'About Us', path: '/about-us' },
         { label: 'Services', path: '/services' },
         { label: 'Packages', path: '/packages' },
         { label: 'Gallery', path: '/gallery' },
         { label: 'Contact Us', path: '/contact-us' },
         { label: 'Payment', path: '/payment' },
      ],
   },
   {
      title: 'Travel Bookings',
      links: [
         { label: 'Flight Booking', path: '/flight-booking' },
         { label: 'Car Booking', path: '/car-booking' },
         { label: 'Bus Booking', path: '/bus-booking' },
         { label: 'Train Booking', path: '/trains' },
         { label: 'Hotel Booking', path: '/hotels' },
      ],
   },
   {
      title: 'Account & Authentication',
      links: [
         { label: 'Login', path: '/login' },
         { label: 'Register', path: '/register' },
         { label: 'Verify OTP', path: '/verify-otp' },
         { label: 'Forgot Password', path: '/forgot-password' },
         { label: 'Reset Password', path: '/reset-password' },
         { label: 'My Profile', path: '/profile' },
      ],
   },
   {
      title: 'Legal & Policies',
      links: [
         { label: 'Privacy Policy', path: '/privacy-policy' },
         { label: 'Terms & Conditions', path: '/terms-conditions' },
         { label: 'Refund Policy', path: '/refund-policy' },
         { label: 'Sitemap', path: '/sitemap' },
      ],
   },
];

const Sitemap = () => {
   return (
      <>
         <Helmet>
            <title>Sitemap | 1 Solution Travel</title>
            <meta name="description" content="Complete sitemap of 1 Solution Travel website — all pages and sections listed." />
         </Helmet>

         <div style={{ maxWidth: '960px', margin: '0 auto', padding: '40px 16px'}}>
            <h1 style={{ marginBottom: '8px' }}>Sitemap</h1>
            <p style={{ marginBottom: '32px' }}>
               Complete list of all pages available on{' '}
               <a href="https://1solutiontravel.com">1solutiontravel.com</a>.
            </p>

            <div
               style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                  gap: '32px',
               }}
            >
               {sections.map((section) => (
                  <div key={section.title}>
                     <h2 style={{ marginBottom: '12px', fontSize: '1rem' }}>{section.title}</h2>
                     <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                        {section.links.map((link) => (
                           <li key={link.path} style={{ marginBottom: '6px' }}>
                              <Link to={link.path}>{link.label}</Link>
                           </li>
                        ))}
                     </ul>
                  </div>
               ))}
            </div>

            <hr style={{ margin: '40px 0' }} />
            <p style={{ fontSize: '0.85rem' }}>
               &copy; {new Date().getFullYear()} 1 Solution Travel. All rights reserved.
            </p>
         </div>
      </>
   );
};

export default Sitemap;
