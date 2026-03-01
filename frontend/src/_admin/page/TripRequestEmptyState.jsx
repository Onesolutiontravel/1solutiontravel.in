import React from 'react';
import { Button } from '@/components/ui/button';

const TripRequestEmptyState = ({ hasFilters, onResetFilters }) => {
   return (
      <div className="text-center py-12 px-4">
         <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
            <svg
               className="w-8 h-8 text-gray-400 dark:text-gray-600"
               fill="none"
               stroke="currentColor"
               viewBox="0 0 24 24"
            >
               <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
               />
            </svg>
         </div>
         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {hasFilters ? 'No trip requests found' : 'No trip requests yet'}
         </h3>
         <p className="text-gray-600 dark:text-gray-400 mb-4">
            {hasFilters
               ? 'Try adjusting your filters to find what you\'re looking for.'
               : 'Trip planning requests will appear here once customers submit them.'}
         </p>
         {hasFilters && (
            <Button variant="outline" onClick={onResetFilters}>
               Clear all filters
            </Button>
         )}
      </div>
   );
};

export default TripRequestEmptyState;
