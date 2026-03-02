import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_META } from '@/utils/seo';

/**
 * SEOHead — Reusable component for per-page SEO meta tags.
 *
 * Uses react-helmet-async to inject <title>, <meta>, Open Graph, Twitter Card,
 * canonical URL, robots directives, and JSON-LD structured data into <head>.
 *
 * @param {object} props
 * @param {string} props.title - Page title (required)
 * @param {string} [props.description] - Meta description (max 160 chars recommended)
 * @param {string} [props.canonical] - Canonical URL (defaults to siteUrl + current pathname)
 * @param {string} [props.ogType='website'] - Open Graph type
 * @param {string} [props.ogImage] - OG image URL (defaults to site logo)
 * @param {boolean} [props.noindex=false] - If true, adds noindex,nofollow robots meta
 * @param {boolean} [props.useTitleTemplate=true] - If true, appends " | 1solutiontravel" to title
 * @param {object|object[]} [props.jsonLd] - Structured data object(s) to inject as JSON-LD
 */
const SEOHead = ({
   title,
   description,
   canonical,
   ogType = 'website',
   ogImage,
   noindex = false,
   useTitleTemplate = true,
   jsonLd,
}) => {
   const fullTitle = useTitleTemplate
      ? SITE_META.titleTemplate.replace('%s', title)
      : title;

   const metaDescription = description || SITE_META.defaultDescription;
   const metaImage = ogImage || SITE_META.defaultImage;
   const canonicalUrl = canonical || undefined; // Let each page set it, or omit for default behavior

   // Normalize JSON-LD to array
   const jsonLdItems = jsonLd
      ? Array.isArray(jsonLd)
         ? jsonLd
         : [jsonLd]
      : [];

   return (
      <Helmet>
         {/* Primary Meta Tags */}
         <title>{fullTitle}</title>
         <meta name="description" content={metaDescription} />
         {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

         {/* Robots */}
         {noindex && <meta name="robots" content="noindex, nofollow" />}

         {/* Open Graph / Facebook */}
         <meta property="og:type" content={ogType} />
         <meta property="og:title" content={fullTitle} />
         <meta property="og:description" content={metaDescription} />
         <meta property="og:image" content={metaImage} />
         {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
         <meta property="og:site_name" content={SITE_META.siteName} />
         <meta property="og:locale" content={SITE_META.locale} />

         {/* Twitter Card */}
         <meta name="twitter:card" content="summary_large_image" />
         <meta name="twitter:title" content={fullTitle} />
         <meta name="twitter:description" content={metaDescription} />
         <meta name="twitter:image" content={metaImage} />
         <meta name="twitter:site" content={SITE_META.twitterHandle} />

         {/* JSON-LD Structured Data */}
         {jsonLdItems.map((data, index) => (
            <script key={`jsonld-${index}`} type="application/ld+json">
               {JSON.stringify(data)}
            </script>
         ))}
      </Helmet>
   );
};

export default SEOHead;
