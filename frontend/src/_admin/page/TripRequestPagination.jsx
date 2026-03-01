import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const TripRequestPagination = ({
   currentPage,
   totalPages,
   totalItems,
   limit,
   onPageChange,
}) => {
   if (totalPages <= 1) return null;

   const startItem = (currentPage - 1) * limit + 1;
   const endItem = Math.min(currentPage * limit, totalItems);

   // Generate page numbers with ellipsis
   const getPageNumbers = () => {
      const pages = [];
      const showEllipsisThreshold = 7;

      if (totalPages <= showEllipsisThreshold) {
         // Show all pages if total is small
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         // Always show first page
         pages.push(1);

         if (currentPage > 3) {
            pages.push('...');
         }

         // Show pages around current page
         const startPage = Math.max(2, currentPage - 1);
         const endPage = Math.min(totalPages - 1, currentPage + 1);

         for (let i = startPage; i <= endPage; i++) {
            pages.push(i);
         }

         if (currentPage < totalPages - 2) {
            pages.push('...');
         }

         // Always show last page
         pages.push(totalPages);
      }

      return pages;
   };

   const pageNumbers = getPageNumbers();

   return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
         <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing <span className="font-medium text-gray-900 dark:text-white">{startItem}</span> to{' '}
            <span className="font-medium text-gray-900 dark:text-white">{endItem}</span> of{' '}
            <span className="font-medium text-gray-900 dark:text-white">{totalItems}</span> results
         </div>

         <div className="flex items-center gap-2">
            <Button
               variant="outline"
               size="sm"
               onClick={() => onPageChange(currentPage - 1)}
               disabled={currentPage === 1}
            >
               <ChevronLeft className="h-4 w-4" />
               <span className="hidden sm:inline ml-2">Previous</span>
            </Button>

            <div className="hidden sm:flex items-center gap-1">
               {pageNumbers.map((pageNum, index) => {
                  if (pageNum === '...') {
                     return (
                        <span
                           key={`ellipsis-${index}`}
                           className="px-3 py-1 text-gray-500 dark:text-gray-400"
                        >
                           ...
                        </span>
                     );
                  }

                  return (
                     <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(pageNum)}
                        className="min-w-[2.5rem]"
                     >
                        {pageNum}
                     </Button>
                  );
               })}
            </div>

            <div className="sm:hidden text-sm text-gray-600 dark:text-gray-400">
               Page {currentPage} of {totalPages}
            </div>

            <Button
               variant="outline"
               size="sm"
               onClick={() => onPageChange(currentPage + 1)}
               disabled={currentPage === totalPages}
            >
               <span className="hidden sm:inline mr-2">Next</span>
               <ChevronRight className="h-4 w-4" />
            </Button>
         </div>
      </div>
   );
};

export default TripRequestPagination;
