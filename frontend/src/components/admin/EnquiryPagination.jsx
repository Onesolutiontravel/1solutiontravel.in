import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EnquiryPagination = ({
   currentPage,
   totalPages,
   totalEnquiries,
   limit,
   onPageChange,
}) => {
   const startItem = (currentPage - 1) * limit + 1;
   const endItem = Math.min(currentPage * limit, totalEnquiries);

   // Generate page numbers to display
   const getPageNumbers = () => {
      const pages = [];
      const showPages = 5; // Number of page buttons to show

      if (totalPages <= showPages) {
         // Show all pages if total is less than showPages
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         // Always show first page
         pages.push(1);

         // Calculate range around current page
         let start = Math.max(2, currentPage - 1);
         let end = Math.min(totalPages - 1, currentPage + 1);

         // Adjust range if near boundaries
         if (currentPage <= 3) {
            end = 4;
         }
         if (currentPage >= totalPages - 2) {
            start = totalPages - 3;
         }

         // Add ellipsis if needed
         if (start > 2) {
            pages.push('...');
         }

         // Add middle pages
         for (let i = start; i <= end; i++) {
            pages.push(i);
         }

         // Add ellipsis if needed
         if (end < totalPages - 1) {
            pages.push('...');
         }

         // Always show last page
         pages.push(totalPages);
      }

      return pages;
   };

   return (
      <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            {/* Results info */}
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
               Showing <span className="font-medium text-gray-900 dark:text-white">{startItem}</span> to{' '}
               <span className="font-medium text-gray-900 dark:text-white">{endItem}</span> of{' '}
               <span className="font-medium text-gray-900 dark:text-white">{totalEnquiries}</span> enquiries
            </div>

            {/* Pagination controls */}
            <div className="flex items-center justify-center gap-1 sm:gap-2">
               {/* Previous button */}
               <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="h-8 w-8 p-0"
               >
                  <ChevronLeft className="h-4 w-4" />
               </Button>

               {/* Page numbers */}
               <div className="flex items-center gap-1">
                  {getPageNumbers().map((page, index) => (
                     <React.Fragment key={index}>
                        {page === '...' ? (
                           <span className="px-2 text-gray-400 dark:text-gray-600">...</span>
                        ) : (
                           <Button
                              variant={currentPage === page ? 'default' : 'outline'}
                              size="sm"
                              onClick={() => onPageChange(page)}
                              className="h-8 w-8 p-0 text-xs sm:text-sm"
                           >
                              {page}
                           </Button>
                        )}
                     </React.Fragment>
                  ))}
               </div>

               {/* Next button */}
               <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="h-8 w-8 p-0"
               >
                  <ChevronRight className="h-4 w-4" />
               </Button>
            </div>
         </div>
      </div>
   );
};

export default EnquiryPagination;
