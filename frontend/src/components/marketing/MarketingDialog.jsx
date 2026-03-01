import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Lottie from 'lottie-react';
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

/**
 * MarketingDialog - A scalable dialog component for marketing campaigns
 * @param {Object} campaign - Campaign configuration object
 * @param {string} campaign.id - Unique identifier for the campaign
 * @param {string} campaign.title - Dialog title
 * @param {string} campaign.description - Dialog description/message
 * @param {Object} campaign.cta - Call-to-action button configuration
 * @param {React.Component} campaign.component - Optional custom React component to inject
 * @param {Object} campaign.componentProps - Props to pass to the custom component
 * @param {string} campaign.image - Optional image URL
 * @param {Object} campaign.lottie - Optional Lottie animation JSON data
 * @param {string} campaign.lottiePath - Optional path to Lottie JSON file
 * @param {number} campaign.dismissDuration - Duration in hours before showing again (default: 24)
 * @param {number} campaign.showDelay - Delay in milliseconds before showing dialog (default: 1000)
 */
const MarketingDialog = ({ campaign }) => {
   const navigate = useNavigate();
   const [isOpen, setIsOpen] = useState(false);
   const [isLoading, setIsLoading] = useState(true);
   const [lottieData, setLottieData] = useState(null);

   useEffect(() => {
      if (!campaign?.id) return;

      // Check if dialog was dismissed
      const dismissedData = localStorage.getItem(`marketing_dialog_${campaign.id}`);

      if (dismissedData) {
         try {
            const { dismissedAt } = JSON.parse(dismissedData);
            const dismissDuration = campaign.dismissDuration || 24; // hours
            const expiryTime = dismissDuration * 60 * 60 * 1000; // convert to milliseconds

            if (Date.now() - dismissedAt < expiryTime) {
               setIsLoading(false);
               return; // Don't show dialog
            }
         } catch (error) {
            console.error('Error parsing dismissed data:', error);
         }
      }

      // Show dialog after delay with smooth animation
      const showDelay = campaign.showDelay || 1000;
      const timer = setTimeout(() => {
         setIsLoading(false);
         setIsOpen(true);
      }, showDelay);

      return () => clearTimeout(timer);
   }, [campaign]);

   // Load Lottie animation if lottiePath is provided
   useEffect(() => {
      if (campaign?.lottiePath) {
         fetch(campaign.lottiePath)
            .then(response => response.json())
            .then(data => setLottieData(data))
            .catch(error => console.error('Error loading Lottie animation:', error));
      } else if (campaign?.lottie) {
         setLottieData(campaign.lottie);
      }
   }, [campaign]);

   const handleClose = () => {
      if (!campaign?.id) return;

      // Save dismissal to localStorage
      const dismissData = {
         dismissedAt: Date.now(),
         campaignId: campaign.id,
      };
      localStorage.setItem(`marketing_dialog_${campaign.id}`, JSON.stringify(dismissData));
      setIsOpen(false);
   };

   const handleCtaClick = () => {
      if (campaign.cta?.onClick) {
         campaign.cta.onClick(navigate);
      }
      handleClose();
   };

   if (isLoading || !campaign) return null;

   return (
      <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
         <DialogContent className="sm:max-w-5xl h-[600px] max-h-[90vh] p-0 overflow-hidden gap-0">
            {/* Close Button */}
            <button
               onClick={handleClose}
               className="absolute right-4 top-4 z-50 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
               aria-label="Close dialog"
            >
               <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 h-full w-full overflow-hidden">
               {/* Left Side - Image or Lottie Animation */}
               {(campaign.image || lottieData) && (
                  <div className="hidden md:block relative h-full overflow-hidden bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center">
                     {lottieData ? (
                        <div className="w-full h-full flex items-center justify-center p-8">
                           <Lottie
                              animationData={lottieData}
                              loop={true}
                              autoplay={true}
                              style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '500px' }}
                           />
                        </div>
                     ) : (
                        <img
                           src={campaign.image}
                           alt={campaign.imageAlt || 'Campaign image'}
                           className='w-full h-full object-cover'
                        />
                     )}
                  </div>
               )}

               {/* Right Side - Content */}
               <div className={`h-full flex flex-col overflow-hidden ${!campaign.image && !lottieData ? 'md:col-span-2' : ''}`}>
                  <div className="flex-1 overflow-y-auto overflow-x-hidden">
                     <div className="p-6 md:p-8">
                        <DialogHeader className="space-y-4 mb-6">
                           <DialogTitle className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                              {campaign.title}
                           </DialogTitle>

                           {campaign.description && (
                              <DialogDescription className="text-base text-muted-foreground leading-relaxed">
                                 {campaign.description}
                              </DialogDescription>
                           )}
                        </DialogHeader>

                        {/* 🎯 INJECTABLE COMPONENT - Render custom component if provided */}
                        {campaign.component && (
                           <div className="mb-6">
                              {React.createElement(campaign.component, {
                                 ...campaign.componentProps,
                                 onClose: handleClose,
                              })}
                           </div>
                        )}

                        {/* Call to Action Button */}
                        {campaign.cta && (
                           <div className="mb-4">
                              <Button
                                 onClick={handleCtaClick}
                                 className="w-full font-bold text-lg py-6"
                                 size="lg"
                              >
                                 {campaign.cta.label}
                              </Button>
                           </div>
                        )}

                        {/* Additional Info */}
                        {campaign.additionalInfo && (
                           <p className="text-sm text-muted-foreground">
                              {campaign.additionalInfo}
                           </p>
                        )}

                        {/* Icon and Tagline for no-image layout */}
                        {!campaign.image && !lottieData && (
                           <div className="mt-8 text-center space-y-4">
                              {campaign.icon && (
                                 <div className="text-6xl mb-4">
                                    {campaign.icon}
                                 </div>
                              )}
                              {campaign.tagline && (
                                 <p className="text-xl font-semibold text-foreground">
                                    {campaign.tagline}
                                 </p>
                              )}
                           </div>
                        )}
                     </div>
                  </div>
               </div>
            </div>

            {/* Loading Spinner Overlay (if needed) */}
            {campaign.isProcessing && (
               <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-50">
                  <div className="text-center space-y-4">
                     <div className="relative w-16 h-16 mx-auto">
                        <div className="absolute inset-0 border-4 border-muted rounded-full" />
                        <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                     </div>
                     <p className="text-foreground font-medium">Loading...</p>
                  </div>
               </div>
            )}
         </DialogContent>
      </Dialog>
   );
};

export default MarketingDialog;
