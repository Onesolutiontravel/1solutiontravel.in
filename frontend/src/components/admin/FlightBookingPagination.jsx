import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

/**
 * FlightBookingPagination Component
 * Reusable pagination component for flight bookings
 */
const FlightBookingPagination = ({
   currentPage,
   totalPages,
   totalBookings,
   limit,
   onPageChange,
}) => {
   const startItem = (currentPage - 1) * limit + 1;
   const endItem = Math.min(currentPage * limit, totalBookings);

   const handleFirstPage = () => onPageChange(1);
   const handlePrevPage = () => onPageChange(Math.max(1, currentPage - 1));
   const handleNextPage = () => onPageChange(Math.min(totalPages, currentPage + 1));
   const handleLastPage = () => onPageChange(totalPages);

   // Generate page numbers to display
   const getPageNumbers = () => {
      const pages = [];
      const showPages = 5; // Number of page buttons to show

      if (totalPages <= showPages) {
         // Show all pages if total pages is less than showPages
         for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
         }
      } else {
         // Show ellipsis for large page counts
         if (currentPage <= 3) {
            // Near the start
            for (let i = 1; i <= 4; i++) pages.push(i);
            pages.push('...');
            pages.push(totalPages);
         } else if (currentPage >= totalPages - 2) {
            // Near the end
            pages.push(1);
            pages.push('...');
            for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
         } else {
            // In the middle
            pages.push(1);
            pages.push('...');
            for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
            pages.push('...');
            pages.push(totalPages);
         }
      }

      return pages;
   };

   if (totalPages <= 1) return null;

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4">
         <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            {/* Results Info */}
            <div className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 order-2 sm:order-1">
               Showing <span className="font-medium">{startItem}</span> to{' '}
               <span className="font-medium">{endItem}</span> of{' '}
               <span className="font-medium">{totalBookings}</span> bookings
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-1 sm:gap-2 order-1 sm:order-2">
               {/* First Page Button - Hidden on mobile */}
               <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 hidden xs:inline-flex"
                  onClick={handleFirstPage}
                  disabled={currentPage === 1}
                  title="First page"
               >
                  <ChevronsLeft className="h-4 w-4" />
               </Button>

               {/* Previous Page Button */}
               <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                  title="Previous page"
               >
                  <ChevronLeft className="h-4 w-4" />
               </Button>

               {/* Page Numbers - Responsive */}
               <div className="hidden sm:flex items-center gap-1">
                  {getPageNumbers().map((page, index) =>
                     page === '...' ? (
                        <span
                           key={`ellipsis-${index}`}
                           className="px-2 text-gray-500 dark:text-gray-400"
                        >
                           ...
                        </span>
                     ) : (
                        <Button
                           key={page}
                           variant={currentPage === page ? 'default' : 'outline'}
                           size="icon"
                           className="h-8 w-8"
                           onClick={() => onPageChange(page)}
                        >
                           {page}
                        </Button>
                     )
                  )}
               </div>

               {/* Mobile Page Indicator */}
               <div className="sm:hidden px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300">
                  {currentPage} / {totalPages}
               </div>

               {/* Next Page Button */}
               <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                  title="Next page"
               >
                  <ChevronRight className="h-4 w-4" />
               </Button>

               {/* Last Page Button - Hidden on mobile */}
               <Button
                  variant="outline"
                  size="icon"
                  className="h-8 w-8 hidden xs:inline-flex"
                  onClick={handleLastPage}
                  disabled={currentPage === totalPages}
                  title="Last page"
               >
                  <ChevronsRight className="h-4 w-4" />
               </Button>
            </div>
         </div>
      </div>
   );
};

export default FlightBookingPagination;
