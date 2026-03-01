import React from 'react';

/**
 * PackagePagination Component
 * Handles pagination controls for package list
 */
const PackagePagination = ({
   currentPage,
   totalPages,
   totalPackages,
   limit,
   onPageChange,
}) => {
   if (totalPages <= 1) return null;

   const generatePageNumbers = () => {
      const pages = [];
      const maxVisiblePages = 5;

      if (totalPages <= maxVisiblePages) {
         // Show all pages if total pages is less than max visible
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else if (currentPage <= 3) {
         // Show first 5 pages
         for (let i = 1; i <= maxVisiblePages; i++) {
            pages.push(i);
         }
      } else if (currentPage >= totalPages - 2) {
         // Show last 5 pages
         for (let i = totalPages - 4; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         // Show current page and 2 pages before and after
         for (let i = currentPage - 2; i <= currentPage + 2; i++) {
            pages.push(i);
         }
      }

      return pages;
   };

   const pageNumbers = generatePageNumbers();

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
         <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600 dark:text-gray-400">
               Showing{' '}
               <span className="font-medium text-gray-900 dark:text-white">
                  {(currentPage - 1) * limit + 1}
               </span>{' '}
               to{' '}
               <span className="font-medium text-gray-900 dark:text-white">
                  {Math.min(currentPage * limit, totalPackages)}
               </span>{' '}
               of{' '}
               <span className="font-medium text-gray-900 dark:text-white">
                  {totalPackages}
               </span>{' '}
               results
            </div>

            <div className="flex items-center gap-2">
               {/* Previous Button */}
               <button
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                  <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
               </button>

               {/* Page Numbers */}
               <div className="hidden sm:flex items-center gap-1">
                  {pageNumbers.map((pageNum) => (
                     <button
                        key={pageNum}
                        onClick={() => onPageChange(pageNum)}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${currentPage === pageNum
                              ? 'bg-blue-600 text-white'
                              : 'text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                           }`}
                     >
                        {pageNum}
                     </button>
                  ))}
               </div>

               {/* Next Button */}
               <button
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
               >
                  Next
                  <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
               </button>
            </div>
         </div>
      </div>
   );
};

export default PackagePagination;
