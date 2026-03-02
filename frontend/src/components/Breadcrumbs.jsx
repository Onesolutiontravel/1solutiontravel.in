import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { BREADCRUMB_LABELS, SITE_META } from '@/utils/seo';

/**
 * Breadcrumbs — Auto-generates breadcrumb navigation from current route.
 *
 * Features:
 * - Semantic <nav> with aria-label for accessibility
 * - Structured data (schema.org) via microdata attributes
 * - Responsive design with Tailwind
 * - Hidden on Home page (/)
 * - Supports dynamic labels for parameterized routes (e.g. package title)
 *
 * @param {object} props
 * @param {string} [props.dynamicLabel] - Override label for the last breadcrumb segment
 * @param {string} [props.className] - Additional CSS classes
 */
const Breadcrumbs = ({ dynamicLabel, className = '' }) => {
   const location = useLocation();
   const pathname = location.pathname;

   // Don't show breadcrumbs on home page
   if (pathname === '/') return null;

   // Build breadcrumb items
   const segments = pathname.split('/').filter(Boolean);
   const items = [];

   let currentPath = '';
   segments.forEach((segment, index) => {
      currentPath += `/${segment}`;
      const isLast = index === segments.length - 1;

      const label =
         isLast && dynamicLabel
            ? dynamicLabel
            : BREADCRUMB_LABELS[currentPath] ||
            segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

      items.push({
         label,
         path: currentPath,
         isLast,
      });
   });

   return (
      <nav
         aria-label="Breadcrumb"
         className={`w-full px-4 pt-20 md:pt-24 pb-2 bg-white/10 dark:bg-gray-900/50 backdrop-blur-md border-b border-white/20 shadow-lg ${className}`}
         itemScope
         itemType="https://schema.org/BreadcrumbList"
      >
         <ol className="flex items-center flex-wrap gap-1 text-sm text-muted-foreground">
            {/* Home */}
            <li
               className="flex items-center"
               itemProp="itemListElement"
               itemScope
               itemType="https://schema.org/ListItem"
            >
               <Link
                  to="/"
                  className="flex items-center gap-1 hover:text-primary transition-colors"
                  itemProp="item"
               >
                  <Home className="w-3.5 h-3.5" />
                  <span itemProp="name">Home</span>
               </Link>
               <meta itemProp="position" content="1" />
            </li>

            {/* Path segments */}
            {items.map((item, index) => (
               <li
                  key={item.path}
                  className="flex items-center"
                  itemProp="itemListElement"
                  itemScope
                  itemType="https://schema.org/ListItem"
               >
                  <ChevronRight className="w-3.5 h-3.5 mx-1 text-muted-foreground/50" />
                  {item.isLast ? (
                     <span
                        className="font-medium text-foreground truncate max-w-[200px] sm:max-w-[300px]"
                        itemProp="name"
                     >
                        {item.label}
                     </span>
                  ) : (
                     <Link
                        to={item.path}
                        className="hover:text-primary transition-colors"
                        itemProp="item"
                     >
                        <span itemProp="name">{item.label}</span>
                     </Link>
                  )}
                  <meta itemProp="position" content={String(index + 2)} />
               </li>
            ))}
         </ol>
      </nav>
   );
};

export default Breadcrumbs;
