import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * ScrollToTop Component
 * 
 * Automatically scrolls to the top of the page whenever the route changes.
 * This fixes the scroll position persistence issue in SPAs where client-side
 * navigation doesn't reset scroll position like traditional page reloads.
 * 
 * Usage: Place once in your app root, before or after Routes component.
 */
const ScrollToTop = () => {
   const { pathname } = useLocation();

   useEffect(() => {
      window.scrollTo(0, 0);
   }, [pathname]);

   return null;
};

export default ScrollToTop;
