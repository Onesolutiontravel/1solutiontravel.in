import React from 'react';

/**
 * EmptyState Component
 * Displays when no packages are found
 */
const EmptyState = ({ hasFilters, onCreateNew }) => {
   return (
      <div className="flex flex-col items-center justify-center py-12">
         <svg
            className="h-16 w-16 text-gray-400 dark:text-gray-600 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
         >
            <path
               strokeLinecap="round"
               strokeLinejoin="round"
               strokeWidth={2}
               d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
         </svg>
         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
            No packages found
         </h3>
         <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            {hasFilters
               ? 'Try adjusting your filters'
               : 'Get started by creating your first package'}
         </p>
         {!hasFilters && onCreateNew && (
            <button
               onClick={onCreateNew}
               className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
               <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                     strokeLinecap="round"
                     strokeLinejoin="round"
                     strokeWidth={2}
                     d="M12 4v16m8-8H4"
                  />
               </svg>
               Create Package
            </button>
         )}
      </div>
   );
};

export default EmptyState;
