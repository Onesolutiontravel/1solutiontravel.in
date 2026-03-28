import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const sections = [
   {
      title: 'Core Management',
      links: [
         { label: 'Dashboard', path: '/admin' },
         { label: 'Users', path: '/admin/users' },
         { label: 'Packages', path: '/admin/packages' },
         { label: 'Gallery', path: '/admin/gallery' },
         { label: 'Payment Management', path: '/admin/payment' },
      ],
   },
   {
      title: 'Bookings',
      links: [
         { label: 'Flight Bookings', path: '/admin/bookings/flight' },
         { label: 'Car Bookings', path: '/admin/bookings/car' },
         { label: 'Bus Bookings', path: '/admin/bookings/bus' },
         { label: 'Train Bookings', path: '/admin/bookings/train' },
         { label: 'Hotel Bookings', path: '/admin/bookings/hotel' },
      ],
   },
   {
      title: 'Requests & Leads',
      links: [
         { label: 'Package Requests', path: '/admin/package-requests' },
         { label: 'Trip Requests', path: '/admin/trip-requests' },
         { label: 'Affiliation Requests', path: '/admin/affiliation-requests' },
         { label: 'Phone Requests', path: '/admin/phones-requests' },
         { label: 'Enquiries', path: '/admin/enquiries' },
      ],
   },
   {
      title: 'Account & Auth',
      links: [
         { label: 'Admin Login', path: '/admin/login' },
         { label: 'Admin OTP Verify', path: '/admin/verify-otp' },
         { label: 'Forgot Password', path: '/admin/forgot-password' },
         { label: 'Reset Password', path: '/admin/reset-password' },
         { label: 'Change Password', path: '/admin/change-password' },
         { label: 'Sitemap', path: '/admin/sitemap' },
      ],
   },
];

const AdminSitemap = () => {
   return (
      <>
         <Helmet>
            <title>Admin Sitemap | 1 Solution Travel</title>
            <meta name="robots" content="noindex, nofollow" />
         </Helmet>

         <div style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 0' }}>
            <h1 style={{ marginBottom: '8px' }}>Admin Panel — Sitemap</h1>
            <p style={{ marginBottom: '32px' }}>
               All routes and sections available in the admin panel.{' '}
               <Link to="/sitemap">View public sitemap</Link>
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
               Admin Panel &mdash; 1 Solution Travel &mdash;{' '}
               <Link to="/admin">Back to Dashboard</Link>
            </p>
         </div>
      </>
   );
};

export default AdminSitemap;
