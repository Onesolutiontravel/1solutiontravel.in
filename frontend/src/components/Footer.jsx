import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Handshake, MessageCircle } from 'lucide-react';
import AffiliationForm from './AffiliationForm';
import { SOCIAL_LINKS } from '@/constants/mockPackages';

const Footer = () => {
   const currentYear = new Date().getFullYear();
   const [showAffiliationForm, setShowAffiliationForm] = useState(false);

   return (
      <>
         <AffiliationForm
            open={showAffiliationForm}
            onOpenChange={setShowAffiliationForm}
         />
         <footer className="relative overflow-hidden">

            {/* ── Premium Footer Background ─────────────────────────────────── */}

            {/* Base solid layer */}
            <div className="absolute inset-0 bg-stone-100 dark:bg-neutral-950" />

            {/* Top accent gradient line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-green-400 dark:via-green-500 to-transparent" />

            {/* ── Green radial glow orbs ── */}

            {/* Top-left orb — light mode (soft mint) */}
            <div
               className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-55 dark:opacity-0 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #bbf7d0, transparent 68%)' }}
            />
            {/* Top-left orb — dark mode (deep forest glow) */}
            <div
               className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full blur-3xl opacity-0 dark:opacity-30 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #166534, transparent 68%)' }}
            />

            {/* Bottom-right orb — light mode (soft emerald) */}
            <div
               className="absolute -bottom-28 -right-28 w-[420px] h-[420px] rounded-full blur-3xl opacity-45 dark:opacity-0 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #a7f3d0, transparent 65%)' }}
            />
            {/* Bottom-right orb — dark mode (teal-emerald glow) */}
            <div
               className="absolute -bottom-28 -right-28 w-[420px] h-[420px] rounded-full blur-3xl opacity-0 dark:opacity-25 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #065f46, transparent 65%)' }}
            />

            {/* Centre-right secondary accent — light */}
            <div
               className="absolute top-1/2 -right-16 -translate-y-1/2 w-[280px] h-[280px] rounded-full blur-2xl opacity-25 dark:opacity-0 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #d1fae5, transparent 70%)' }}
            />
            {/* Centre-right secondary accent — dark */}
            <div
               className="absolute top-1/2 -right-16 -translate-y-1/2 w-[280px] h-[280px] rounded-full blur-2xl opacity-0 dark:opacity-15 pointer-events-none"
               style={{ background: 'radial-gradient(circle, #14532d, transparent 70%)' }}
            />

            {/* ── Dot grid pattern ── */}
            <div
               className="absolute inset-0 opacity-[0.07] dark:opacity-[0.04] pointer-events-none"
               style={{
                  backgroundImage: 'radial-gradient(circle, #15803d 1.5px, transparent 1.5px)',
                  backgroundSize: '28px 28px',
               }}
            />

            {/* ── Decorative diagonal line set (top-right corner) ── */}
            <svg
               className="absolute top-0 right-0 w-64 h-64 opacity-[0.06] dark:opacity-[0.04] pointer-events-none"
               viewBox="0 0 256 256"
               fill="none"
               xmlns="http://www.w3.org/2000/svg"
               aria-hidden="true"
            >
               {[0, 28, 56, 84, 112, 140, 168, 196, 224].map((offset) => (
                  <line key={offset} x1={offset} y1="0" x2="256" y2={256 - offset} stroke="#16a34a" strokeWidth="1" />
               ))}
            </svg>

            {/* ── Subtle inner top shadow for depth ── */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-green-100/30 dark:from-green-950/40 to-transparent pointer-events-none" />

            {/* ─────────────────────────────────────────────────────────────── */}

            <div className="relative container mx-auto px-4 py-12 pb-24 md:pb-12">
               {/* Main Footer Content */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

                  {/* Column 1: About Us */}
                  <div className="space-y-4">
                     <div className="mb-4">
                        <img src="/logo.png" alt="Logo" className="h-24 w-auto mb-4" />
                     </div>
                     <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">About Us</h3>
                     <p className="text-gray-700 dark:text-gray-200 text-sm leading-relaxed">
                        We are dedicated to providing exceptional travel experiences.
                        Our passion is to create unforgettable memories for our customers
                        through carefully curated packages and personalized service.
                     </p>

                     {/* Affiliate Program Button */}
                     <div className="mt-4">
                        <button
                           onClick={() => setShowAffiliationForm(true)}
                           className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 text-white px-4 py-2 rounded-md hover:from-purple-600 hover:to-pink-600 dark:hover:from-purple-700 dark:hover:to-pink-700 transition-all font-semibold text-sm shadow-lg"
                        >
                           <Handshake size={18} />
                           <span>Join Affiliate Program</span>
                        </button>
                     </div>

                     <div className="flex space-x-4 mt-4">
                        {SOCIAL_LINKS.filter(link => link.icon !== 'MessageCircle').map((social) => {
                           const iconMap = { Facebook, Twitter, Instagram, Linkedin };
                           const Icon = iconMap[social.icon];
                           return Icon ? (
                              <a
                                 key={social.name}
                                 href={social.link}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="text-gray-700 dark:text-white hover:text-gray-900 dark:hover:text-gray-300 transition-colors"
                                 aria-label={social.name}
                              >
                                 <Icon size={20} />
                              </a>
                           ) : null;
                        })}
                     </div>
                  </div>

                  {/* Column 2: Quick Links */}
                  <div className="space-y-4">
                     <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Quick Links</h3>
                     <ul className="space-y-2">
                        <li>
                           <Link to="/" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              Home
                           </Link>
                        </li>
                        <li>
                           <Link to="/about-us" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              About Us
                           </Link>
                        </li>
                        <li>
                           <Link to="/services" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              Services
                           </Link>
                        </li>
                        <li>
                           <Link to="/packages" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              Packages
                           </Link>
                        </li>
                        <li>
                           <Link to="/gallery" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              Gallery
                           </Link>
                        </li>
                        <li>
                           <Link to="/contact-us" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors text-sm">
                              Contact Us
                           </Link>
                        </li>
                     </ul>
                  </div>

                  {/* Column 3: Services */}
                  <div className="space-y-4">
                     <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Our Services</h3>
                     <ul className="space-y-2">
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Adventure Tours</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Honeymoon Packages</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Family Vacations</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Corporate Travel</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Luxury Experiences</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Budget-Friendly Trips</li>
                        <li className="text-gray-700 dark:text-gray-200 text-sm">Custom Itineraries</li>
                     </ul>
                  </div>

                  {/* Column 4: Contact Information */}
                  <div className="space-y-4">
                     <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Contact Us</h3>
                     <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                           <MapPin size={20} className="mt-1 flex-shrink-0 text-gray-700 dark:text-white" />
                           <p className="text-gray-700 dark:text-gray-200 text-sm">
                              Bagdogra, Siliguri,<br />
                              Dist: Darjeeling, West Bengal.<br />
                              Zip code: 734014
                           </p>
                        </div>
                        <div className="flex items-center space-x-3">
                           <Phone size={20} className="flex-shrink-0 text-gray-700 dark:text-white" />
                           <div>
                              <p className="text-gray-700 dark:text-gray-200 text-sm">+91 62968 69329</p>
                              <p className="text-gray-700 dark:text-gray-200 text-sm">+91 96473 64358</p>
                           </div>
                        </div>
                        <div className="flex items-center space-x-3">
                           <Mail size={20} className="flex-shrink-0 text-gray-700 dark:text-white" />
                           <div>
                              <p className="text-gray-700 dark:text-gray-200 text-sm">Booking@1solutiontravel.com</p>
                              <p className="text-gray-700 dark:text-gray-200 text-sm">Support@1solutiontravel.com</p>
                              <p className="text-gray-700 dark:text-gray-200 text-sm">Hr@1solutiontravel.com</p>
                           </div>
                        </div>
                     </div>
                     <div className="mt-4">
                        <p className="text-sm text-gray-900 dark:text-gray-200 font-semibold mb-2">Business Hours:</p>
                        <p className="text-gray-700 dark:text-gray-200 text-sm font-semibold">24/7 Available</p>
                        <p className="text-gray-700 dark:text-gray-200 text-sm">Monday - Sunday: All Day, Every Day</p>
                     </div>
                  </div>
               </div>

               {/* Divider */}
               <div className="border-t border-gray-300 dark:border-gray-400 my-8"></div>

               {/* Bottom Footer */}
               <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  <div className="text-sm text-gray-700 dark:text-gray-200">
                     &copy; {currentYear} 1solutiontravel. All rights reserved.
                  </div>
                  <div className="flex space-x-6 text-sm">
                     <Link to="/privacy-policy" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors">
                        Privacy Policy
                     </Link>
                     <Link to="/terms-conditions" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors">
                        Terms & Conditions
                     </Link>
                     <Link to="/refund-policy" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors">
                        Refund Policy
                     </Link>
                     <Link to="/sitemap" className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors">
                        Sitemap
                     </Link>
                  </div>
               </div>

               {/* Additional Info */}
               <div className="mt-6 text-center">
                  <p className="text-xs text-gray-600 dark:text-gray-300"></p>
               </div>
            </div>
         </footer>
      </>
   );
};

export default Footer;
