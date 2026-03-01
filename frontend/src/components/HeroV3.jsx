import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PlanTripForm from "./PlanTripForm";
import SearchDropdown from "./SearchDropdown";
import GradientText from "./GradientText";

// Hero images — high-quality Cloudinary assets
const HERO_IMAGES = [
   "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636733/DARJILING_05_hbcsrc.jpg",
   "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770637066/SIKIM__7_at99ou.jpg",
   "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636562/ARUNACHAL_PRADESH_03_op9ggu.jpg",
   "https://res.cloudinary.com/ddb2hk8fh/image/upload/q_auto:eco,f_auto,w_1200/v1770636993/SIKIM__9_zhv5qn.jpg",
];

// Background video — aerial mountain landscape
const HERO_VIDEO_URL = "https://res.cloudinary.com/ddb2hk8fh/video/upload/v1771515735/website_carousal_q4saoa.mp4";

export function HeroV3() {
   const [planTripOpen, setPlanTripOpen] = useState(false);
   const [currentImageIndex, setCurrentImageIndex] = useState(0);
   const heroRef = useRef(null);
   const navigate = useNavigate();

   // Mouse parallax for interactive bg (desktop only)
   const mouseX = useMotionValue(0.5);
   const mouseY = useMotionValue(0.5);
   const springConfig = { damping: 30, stiffness: 120 };
   const smoothX = useSpring(mouseX, springConfig);
   const smoothY = useSpring(mouseY, springConfig);

   // Blob transforms driven by mouse
   const blob1X = useTransform(smoothX, [0, 1], ["-10%", "10%"]);
   const blob1Y = useTransform(smoothY, [0, 1], ["-10%", "10%"]);
   const blob2X = useTransform(smoothX, [0, 1], ["8%", "-8%"]);
   const blob2Y = useTransform(smoothY, [0, 1], ["6%", "-6%"]);
   const blob3X = useTransform(smoothX, [0, 1], ["-5%", "5%"]);
   const blob3Y = useTransform(smoothY, [0, 1], ["8%", "-8%"]);

   const [isMobile, setIsMobile] = useState(false);
   useEffect(() => {
      const check = () => setIsMobile(window.innerWidth < 1024);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
   }, []);

   const lastMouseMove = useRef(0);
   const handleMouseMove = useCallback(
      (e) => {
         if (isMobile) return;
         const now = Date.now();
         if (now - lastMouseMove.current < 40) return;
         lastMouseMove.current = now;
         const rect = heroRef.current?.getBoundingClientRect();
         if (!rect) return;
         mouseX.set((e.clientX - rect.left) / rect.width);
         mouseY.set((e.clientY - rect.top) / rect.height);
      },
      [isMobile, mouseX, mouseY]
   );

   // Reduced motion preference
   const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
   useEffect(() => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mq.matches);
      const handler = (e) => setPrefersReducedMotion(e.matches);
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
   }, []);

   // Rotate hero image every 6s
   useEffect(() => {
      const interval = setInterval(() => {
         setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
      }, 6000);
      return () => clearInterval(interval);
   }, []);

   // Animation helpers
   const fadeUp = prefersReducedMotion
      ? {}
      : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } };

   const fadeIn = prefersReducedMotion
      ? {}
      : { initial: { opacity: 0 }, animate: { opacity: 1 } };

   return (
      <section
         ref={heroRef}
         onMouseMove={!isMobile ? handleMouseMove : undefined}
         className="relative min-h-[85vh] sm:min-h-[80vh] lg:min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100/50 dark:from-black dark:via-neutral-950 dark:to-green-950/30 overflow-x-clip"
      >
         {/* ─── BACKGROUND VIDEO ─── */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            <video
               autoPlay
               muted
               loop
               playsInline
               preload="metadata"
               className="absolute inset-0 w-full h-full object-cover opacity-[0.45] dark:opacity-[0.18]"
            >
               <source src={HERO_VIDEO_URL} type="video/mp4" />
            </video>
            {/* Video overlay with green tint to blend with theme */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-100/30 via-white/25 to-emerald-50/20 dark:from-green-950/40 dark:via-black/30 dark:to-emerald-950/25" />
         </div>

         {/* ─── INTERACTIVE ANIMATED BACKGROUND WITH GREEN THEME ─── */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
            {/* Gradient blob 1 — top-left, green tones */}
            <motion.div
               style={{ x: blob1X, y: blob1Y }}
               className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-green-400/30 via-emerald-300/25 to-transparent blur-3xl dark:from-green-600/25 dark:via-emerald-700/20"
            />
            {/* Gradient blob 2 — bottom-right, cool green */}
            <motion.div
               style={{ x: blob2X, y: blob2Y }}
               className="absolute -bottom-[15%] -right-[10%] w-[55%] h-[55%] rounded-full bg-gradient-to-tl from-teal-400/28 via-green-300/22 to-transparent blur-3xl dark:from-teal-600/22 dark:via-green-800/18"
            />
            {/* Gradient blob 3 — center accent, mint green */}
            <motion.div
               style={{ x: blob3X, y: blob3Y }}
               className="absolute top-[30%] left-[40%] w-[35%] h-[35%] rounded-full bg-gradient-to-r from-emerald-400/25 via-green-200/20 to-transparent blur-3xl dark:from-emerald-600/20 dark:via-green-700/15"
            />
            {/* Subtle dot pattern overlay with green tint */}
            <div
               className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] text-green-600 dark:text-green-500"
               style={{
                  backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
               }}
            />
         </div>

         {/* ─── MAIN LAYOUT: Two distinct zones ─── */}
         <div className="relative z-10 flex flex-col justify-center min-h-[85vh] sm:min-h-[80vh] lg:min-h-screen pt-20 sm:pt-24 lg:pt-16 gap-6 lg:gap-8 xl:gap-10">

            {/* ══ ZONE 1: Upper Hero — Left text + Right image, both centered on Y ══ */}
            <div className="flex items-center">
               <div className="w-full container mx-auto px-4 md:px-8 lg:px-12 xl:px-16">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">

                     {/* ─ Left Column: Headline, Subtitle, CTAs ─ */}
                     <motion.div
                        {...fadeUp}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="lg:w-1/2 flex flex-col items-center lg:items-start space-y-5 lg:space-y-6 xl:space-y-8 text-center lg:text-left"
                     >
                        {/* Headline */}
                        <h1 className="text-[2.5rem] leading-[1.1] sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-display font-bold text-foreground">
                           North East
                           <br />
                           <GradientText
                              colors={["#5227FF", "#FF9FFC", "#B19EEF", "#5227FF"]}
                              animationSpeed={8}
                              showBorder={false}
                              className="inline-block"
                           >
                              Expedition
                           </GradientText>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-sm sm:text-base md:text-lg lg:text-base xl:text-lg 2xl:text-xl text-muted-foreground font-body max-w-lg leading-relaxed">
                           Journey endlessly across the lush greens and fresh air of the
                           North‑East of India. Discover breathtaking landscapes, rich
                           cultures, and unforgettable adventures.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 md:gap-4 w-full sm:w-auto">
                           {/* Primary: Plan Your Trip */}
                           <button
                              onClick={() => setPlanTripOpen(true)}
                              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs sm:text-sm md:text-base font-medium px-4 py-2.5 sm:px-5 sm:py-3 md:px-7 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-0 shadow-lg"
                           >
                              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              Plan Your Trip
                           </button>

                           {/* Secondary: Call To Contact */}
                           <a
                              href="tel:+916296869329"
                              className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-border bg-background hover:bg-secondary text-foreground text-xs sm:text-sm md:text-base font-medium px-4 py-2.5 sm:px-5 sm:py-3 md:px-7 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-0"
                           >
                              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              Call To Contact
                           </a>
                        </div>
                     </motion.div>

                     {/* ─ Right Column: Hero Image (Desktop only) ─ */}
                     <motion.div
                        {...fadeIn}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="hidden lg:flex flex-1 items-center justify-center mt-8 lg:mt-0"
                     >
                        <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                           {HERO_IMAGES.map((src, i) => (
                              <img
                                 key={src}
                                 src={src}
                                 alt="North East India destination"
                                 className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === currentImageIndex ? "opacity-100" : "opacity-0"}`}
                                 loading={i === 0 ? "eager" : "lazy"}
                                 fetchPriority={i === 0 ? "high" : undefined}
                              />
                           ))}
                           <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none" />
                           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                              {HERO_IMAGES.map((_, i) => (
                                 <button
                                    key={i}
                                    onClick={() => setCurrentImageIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all duration-300 ${i === currentImageIndex ? "bg-white w-6" : "bg-white/50 hover:bg-white/75"}`}
                                    aria-label={`Show image ${i + 1}`}
                                 />
                              ))}
                           </div>
                        </div>
                     </motion.div>

                  </div>
               </div>
            </div>

            {/* ══ ZONE 2: Lower Search Bar — anchored at bottom ══ */}
            <motion.div
               {...fadeUp}
               transition={{ duration: 0.6, delay: 0.4 }}
               className="relative z-[60] w-full container mx-auto px-4 md:px-8 lg:px-12 xl:px-16 pb-8 lg:pb-12"
            >
               <SearchDropdown />
            </motion.div>

         </div>

         {/* Plan Trip Form Dialog */}
         <PlanTripForm open={planTripOpen} onOpenChange={setPlanTripOpen} />
      </section>
   );
}
