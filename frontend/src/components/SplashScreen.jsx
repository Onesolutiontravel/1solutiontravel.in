import React, { useState, useEffect } from 'react';
import './SplashScreen.css';

/**
 * SplashScreen Component
 * Simple splash screen with company logo on white background
 * Ensures all assets load before displaying the main site
 */
const SplashScreen = ({ minDuration = 1200, onComplete }) => {
   const [isLoaded, setIsLoaded] = useState(false);

   // Immediate scroll blocking - runs synchronously on mount
   useEffect(() => {
      // Save current scroll position
      const scrollY = window.scrollY;

      // Store original styles
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const originalWidth = document.body.style.width;
      const originalTop = document.body.style.top;

      // Block scrolling IMMEDIATELY
      document.documentElement.classList.add('splash-active');
      document.body.classList.add('splash-active');
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.top = `-${scrollY}px`;

      // Prevent scroll events
      const preventScroll = (e) => {
         e.preventDefault();
         e.stopPropagation();
         return false;
      };

      // Add event listeners to prevent scrolling
      window.addEventListener('scroll', preventScroll, { passive: false });
      window.addEventListener('wheel', preventScroll, { passive: false });
      window.addEventListener('touchmove', preventScroll, { passive: false });
      document.addEventListener('touchmove', preventScroll, { passive: false });

      // Cleanup function
      const cleanup = () => {
         document.documentElement.classList.remove('splash-active');
         document.body.classList.remove('splash-active');
         document.body.style.overflow = originalOverflow;
         document.body.style.position = originalPosition;
         document.body.style.width = originalWidth;
         document.body.style.top = originalTop;

         // Restore scroll position
         window.scrollTo(0, scrollY);

         // Remove event listeners
         window.removeEventListener('scroll', preventScroll);
         window.removeEventListener('wheel', preventScroll);
         window.removeEventListener('touchmove', preventScroll);
         document.removeEventListener('touchmove', preventScroll);
      };

      // Store cleanup function globally so we can call it immediately when loaded
      window.__splashCleanup = cleanup;

      return cleanup;
   }, []);

   // Watch for isLoaded changes and clean up IMMEDIATELY
   useEffect(() => {
      if (isLoaded && window.__splashCleanup) {
         // Call cleanup immediately when splash is done
         window.__splashCleanup();
         delete window.__splashCleanup;

         // Notify parent
         if (onComplete) {
            onComplete();
         }
      }
   }, [isLoaded, onComplete]);

   useEffect(() => {
      const startTime = Date.now();
      let resourcesLoaded = false;
      let minTimeElapsed = false;

      // Function to check if both conditions are met
      const checkAndHide = () => {
         if (resourcesLoaded && minTimeElapsed) {
            setIsLoaded(true);
         }
      };

      // Ensure minimum display duration
      const minDurationTimer = setTimeout(() => {
         minTimeElapsed = true;
         checkAndHide();
      }, minDuration);

      // Wait for critical resources to load
      const loadResources = async () => {
         try {
            // Wait for DOM to be fully loaded
            if (document.readyState === 'loading') {
               await new Promise(resolve => {
                  document.addEventListener('DOMContentLoaded', resolve);
               });
            }

            // Preload critical images
            const criticalImages = [
               '/logo.png',
               // Add other critical images here if needed
            ];

            const imagePromises = criticalImages.map(src => {
               return new Promise((resolve, reject) => {
                  const img = new Image();
                  img.onload = resolve;
                  img.onerror = resolve; // Resolve even on error to prevent blocking
                  img.src = src;
               });
            });

            await Promise.all(imagePromises);

            // For Safari/WebKit: Additional check for fonts and stylesheets
            if (document.fonts && document.fonts.ready) {
               await document.fonts.ready;
            }

            // Wait for window load event (all resources including images, scripts, styles)
            if (document.readyState !== 'complete') {
               await new Promise(resolve => {
                  window.addEventListener('load', resolve);
               });
            }

            // Small buffer for Safari to ensure rendering is complete
            await new Promise(resolve => setTimeout(resolve, 100));

            resourcesLoaded = true;
            checkAndHide();
         } catch (error) {
            console.error('Error loading resources:', error);
            // Still proceed even if there's an error
            resourcesLoaded = true;
            checkAndHide();
         }
      };

      loadResources();

      // Cleanup
      return () => {
         clearTimeout(minDurationTimer);
      };
   }, [minDuration]);

   // Don't render anything if loaded
   if (isLoaded) {
      return null;
   }

   return (
      <div
         className="splash-screen"
         style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            zIndex: 999999,
            overflow: 'hidden',
         }}
      >
         <img
            src="/logo.png"
            alt="Company Logo"
            className="splash-logo"
            loading="eager"
            decoding="sync"
         />
      </div>
   );
};

export default SplashScreen;
