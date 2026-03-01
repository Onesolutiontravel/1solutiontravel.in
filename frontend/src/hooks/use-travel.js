import { useState, useEffect } from 'react';
import { MOCK_PACKAGES } from '@/constants/mockPackages';

/**
 * Custom hook for searching travel packages
 * @param {string} query - Search query string
 * @returns {object} - Search results data
 */
export const usePackageSearch = (query) => {
   const [data, setData] = useState([]);
   const [isLoading, setIsLoading] = useState(false);

   useEffect(() => {
      if (!query || query.trim() === '') {
         setData([]);
         return;
      }

      setIsLoading(true);

      // Simulate API delay
      const timer = setTimeout(() => {
         const searchQuery = query.toLowerCase();
         const filteredPackages = MOCK_PACKAGES.filter((pkg) => {
            return (
               pkg.title.toLowerCase().includes(searchQuery) ||
               pkg.category.toLowerCase().includes(searchQuery) ||
               pkg.description.toLowerCase().includes(searchQuery) ||
               pkg.highlights?.some(h => h.toLowerCase().includes(searchQuery))
            );
         }).slice(0, 5); // Limit to 5 results

         // Format data to match expected structure
         const formattedData = filteredPackages.map(pkg => ({
            id: pkg.id,
            title: pkg.title,
            location: pkg.category,
            price: pkg.startingPrice,
            duration: pkg.duration,
            imageUrl: pkg.image
         }));

         setData(formattedData);
         setIsLoading(false);
      }, 300);

      return () => clearTimeout(timer);
   }, [query]);

   return { data, isLoading };
};
