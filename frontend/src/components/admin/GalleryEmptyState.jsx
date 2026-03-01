import React from 'react';
import { ImageIcon } from 'lucide-react';

const GalleryEmptyState = ({ hasFilters, onCreateNew }) => {
   return (
      <div className="text-center py-12 px-4">
         <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
         <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
            {hasFilters ? 'No gallery items found' : 'No gallery items'}
         </h3>
         <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {hasFilters
               ? 'Try adjusting your search or filter criteria.'
               : 'Get started by creating a new gallery item.'}
         </p>
         {!hasFilters && (
            <div className="mt-6">
               <button
                  onClick={onCreateNew}
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
               >
                  <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                     />
                  </svg>
                  Add New Gallery Item
               </button>
            </div>
         )}
      </div>
   );
};

export default GalleryEmptyState;
