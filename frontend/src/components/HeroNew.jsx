import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { Search, MapPin, Phone, ArrowRight, Loader2 } from "lucide-react";
import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { usePackages } from "@/hooks";
import PlanTripForm from "./PlanTripForm";

export function HeroNew() {
   const [searchQuery, setSearchQuery] = useState("");
   const [debouncedSearch, setDebouncedSearch] = useState("");
   const [isFocused, setIsFocused] = useState(false);
   const [planTripOpen, setPlanTripOpen] = useState(false);
   const containerRef = useRef(null);
   const navigate = useNavigate();

   // Debounce search query
   useEffect(() => {
      const timer = setTimeout(() => {
         setDebouncedSearch(searchQuery);
      }, 500); // 500ms delay

      return () => clearTimeout(timer);
   }, [searchQuery]);

   // Build query parameters
   const queryParams = useMemo(() => {
      return {
         limit: 5,
         sortBy: 'createdAt',
         sortOrder: 'desc',
         ...(debouncedSearch.trim() && { search: debouncedSearch.trim() }),
      };
   }, [debouncedSearch]);

   // Fetch packages using React Query
   const { data, isLoading, isFetching } = usePackages(queryParams);

   const searchResults = data?.data?.packages || [];
   const isSearching = searchQuery !== debouncedSearch;

   // Detect mobile and reduced motion preference
   const [isMobile, setIsMobile] = useState(false);
   const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

   useEffect(() => {
      // Check if mobile device
      const checkMobile = () => {
         setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
      };

      // Check reduced motion preference
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(motionQuery.matches);

      checkMobile();
      window.addEventListener('resize', checkMobile);

      return () => window.removeEventListener('resize', checkMobile);
   }, []);

   // Disable parallax on mobile or if user prefers reduced motion
   const enableParallax = !isMobile && !prefersReducedMotion;

   // Parallax Scroll Effects (only enabled on desktop)
   const { scrollY } = useScroll();
   const y1 = useTransform(scrollY, [0, 500], [0, enableParallax ? 200 : 0]);
   const y2 = useTransform(scrollY, [0, 500], [0, enableParallax ? 100 : 0]);
   const y3 = useTransform(scrollY, [0, 500], [0, 0]);

   // Mouse Parallax Effects (only on desktop)
   const mouseX = useMotionValue(0);
   const mouseY = useMotionValue(0);

   const springConfig = { damping: 25, stiffness: 150 };
   const springX = useSpring(mouseX, springConfig);
   const springY = useSpring(mouseY, springConfig);

   // Throttle mouse move events for performance
   const lastMouseMove = useRef(0);
   const handleMouseMove = (e) => {
      if (!enableParallax) return;

      const now = Date.now();
      if (now - lastMouseMove.current < 50) return; // Throttle to ~20fps
      lastMouseMove.current = now;

      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set(clientX / innerWidth - 0.5);
      mouseY.set(clientY / innerHeight - 0.5);
   };

   // Layers transform based on mouse (only on desktop)
   const layer1X = useTransform(springX, [-0.5, 0.5], enableParallax ? [-20, 20] : [0, 0]);
   const layer1Y = useTransform(springY, [-0.5, 0.5], enableParallax ? [-20, 20] : [0, 0]);

   const layer2X = useTransform(springX, [-0.5, 0.5], enableParallax ? [-40, 40] : [0, 0]);
   const layer2Y = useTransform(springY, [-0.5, 0.5], enableParallax ? [-40, 40] : [0, 0]);

   return (
      <div
         ref={containerRef}
         className="relative w-full h-[100vh] overflow-hidden bg-background"
         onMouseMove={enableParallax ? handleMouseMove : undefined}
         style={{
            willChange: enableParallax ? 'transform' : 'auto',
            transform: 'translateZ(0)', // Force GPU acceleration
         }}
      >
         {/* --- PARALLAX LAYERS --- */}

         {/* Layer 1: Background Sky & Peaks - Simplified for cleaner UI */}
         <motion.div
            style={{
               y: y1,
               x: layer1X,
               translateY: layer1Y,
               willChange: 'transform',
            }}
            className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
         >
            {/* Replaced heavy gradient with a high-quality mountain image background */}
            <div
               className="w-full h-full bg-cover bg-center bg-no-repeat transition-all duration-700"
               style={{
                  backgroundImage: `url('https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770637007/SIKIM__11_mzxuhh.jpg')`,
               }}
            />
            {/* Clean overlay for text visibility */}
            <div className="absolute inset-0 bg-black/40" />
         </motion.div>

         {/* Layer 2: Mid-ground Mountains & Mist - Removed for cleaner look/less distraction per user request "unnecessary gradient is damaging ux" - keeping it simple with one main high quality image but keeping parallax on the text/ui */}

         {/* --- CONTENT --- */}
         <div className="absolute inset-0 z-30 flex flex-col items-center justify-center px-4 pt-32 md:pt-24">

            {/* Headline */}
            <motion.div
               initial={enableParallax ? { opacity: 0, y: 30 } : { opacity: 1, y: 0 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
               className="text-center mb-8 md:mb-12 relative"
            >
               <button
                  onClick={() => navigate('/about-us')}
                  className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs md:text-sm font-medium tracking-wider uppercase mb-6 md:mb-8 text-white hover:bg-white/20 hover:border-white/30 transition-all group shadow-lg"
               >
                  <span>Know About Us</span>
                  <ArrowRight className="h-3 w-3 md:h-4 md:w-4 group-hover:translate-x-1 transition-transform" />
               </button>
               <h1 className="text-4xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-[1.1] tracking-tight drop-shadow-xl">
                  North East
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-blue-100 opacity-90">
                     Expedition
                  </span>
               </h1>
               <p className="max-w-xl mx-auto text-base md:text-xl text-white/90 font-light mt-4 md:mt-6 font-body px-4 drop-shadow-md">
                  journey endlessly across the lush greens and fresh air of the North - East of India
               </p>
            </motion.div>

            {/* Search Bar */}
            <motion.div
               initial={enableParallax ? { opacity: 0, scale: 0.95 } : { opacity: 1, scale: 1 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.6, delay: 0.4 }}
               className="relative w-full max-w-2xl z-40"
            >
               <div className="relative group transition-all duration-300">
                  <div className="relative bg-white/95 dark:bg-black/40 backdrop-blur-xl border border-white/20 rounded-xl md:rounded-2xl flex items-center p-1.5 pr-3 md:p-2 md:pr-4 transition-all duration-300 shadow-2xl">
                     <div className="p-1.5 md:p-3 text-gray-500 dark:text-gray-300">
                        {isSearching || isFetching ? (
                           <Loader2 className="w-4 h-4 md:w-6 md:h-6 animate-spin" />
                        ) : (
                           <Search className="w-4 h-4 md:w-6 md:h-6" />
                        )}
                     </div>
                     <input
                        type="text"
                        placeholder="Where do you want to go?"
                        className="w-full bg-transparent border-none outline-none text-sm md:text-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-300 py-1.5 md:py-2 font-body"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)}
                     />
                  </div>
               </div>

               {/* CTA Buttons */}
               <motion.div
                  initial={enableParallax ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-row justify-center items-center gap-3 md:gap-4 mt-5 md:mt-8"
               >
                  {/* Plan Your Trip Button */}
                  <button
                     onClick={() => setPlanTripOpen(true)}
                     className="group w-auto px-4 py-2.5 md:px-8 md:py-4 text-gray-900 dark:text-white rounded-lg md:rounded-xl text-xs md:text-lg font-semibold shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2 md:gap-3 bg-white/90 dark:bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white dark:hover:bg-white/20"
                  >
                     <MapPin className="w-3.5 h-3.5 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                     Plan Your Trip
                  </button>

                  {/* Call Now Button */}
                  <a
                     href="tel:+916296869329"
                     className="group w-auto px-4 py-2.5 md:px-8 md:py-4 bg-blue-600/90 hover:bg-blue-600 text-white rounded-lg md:rounded-xl text-xs md:text-lg font-semibold shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2 md:gap-3 backdrop-blur-sm"
                  >
                     <Phone className="w-3.5 h-3.5 md:w-5 md:h-5 group-hover:scale-110 transition-transform" />
                     Call To Contact
                  </a>
               </motion.div>

               {/* Search Dropdown */}
               {searchQuery && (isFocused || searchResults?.length > 0) && (
                  <motion.div
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="absolute top-full left-0 right-0 mt-4 bg-white/95 dark:bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden max-h-[60vh] overflow-y-auto"
                     style={{ transform: 'translateZ(0)' }} // Force GPU layer
                  >
                     {isLoading || isSearching ? (
                        <div className="p-6 md:p-8 text-center text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2">
                           <Loader2 className="w-5 h-5 animate-spin" />
                           <span>Searching packages...</span>
                        </div>
                     ) : searchResults?.length === 0 ? (
                        <div className="p-6 md:p-8 text-center text-gray-500 dark:text-gray-400">
                           <MapPin className="w-6 h-6 md:w-8 md:h-8 mx-auto mb-2 opacity-50" />
                           <p className="text-sm md:text-base">No destinations found matching "{searchQuery}"</p>
                        </div>
                     ) : (
                        <div className="p-2 grid gap-1">
                           {searchResults?.map((pkg) => (
                              <div
                                 key={pkg._id}
                                 onClick={() => navigate(`/packages/${pkg._id}`)}
                                 className="block cursor-pointer"
                              >
                                 <div className="flex items-center gap-3 md:gap-4 p-2 md:p-3 rounded-xl hover:bg-gray-100/50 dark:hover:bg-white/5 transition-colors group">
                                    <img
                                       src={pkg.images?.[0] || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=200&auto=format&fit=crop'}
                                       alt={pkg.title}
                                       className="w-12 h-12 md:w-16 md:h-16 rounded-lg object-cover"
                                       loading="lazy"
                                    />
                                    <div className="flex-1 min-w-0">
                                       <h4 className="text-gray-900 dark:text-white font-medium group-hover:text-primary transition-colors text-sm md:text-base truncate">{pkg.title}</h4>
                                       <div className="flex items-center gap-2 text-xs md:text-sm text-gray-600 dark:text-gray-400">
                                          <MapPin className="w-3 h-3 flex-shrink-0" />
                                          <span className="truncate">India</span>
                                       </div>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                       <span className="text-primary font-bold text-sm md:text-base">
                                          {pkg.startingPrice ? `₹${pkg.startingPrice.toLocaleString('en-IN')}` : 'Contact'}
                                       </span>
                                       <p className="text-xs text-gray-500 hidden md:block">{pkg.duration}</p>
                                    </div>
                                 </div>
                              </div>
                           ))}
                        </div>
                     )}
                  </motion.div>
               )}
            </motion.div>
         </div>

         {/* Plan Trip Form Dialog */}
         <PlanTripForm open={planTripOpen} onOpenChange={setPlanTripOpen} />
      </div>
   );
}
