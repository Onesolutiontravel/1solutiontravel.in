import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const PhoneSubmissionPagination = ({
   currentPage,
   totalPages,
   totalSubmissions,
   limit,
   onPageChange,
}) => {
   const startItem = (currentPage - 1) * limit + 1;
   const endItem = Math.min(currentPage * limit, totalSubmissions);

   return (
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
         <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
            Showing <span className="font-medium text-gray-900 dark:text-white">{startItem}</span> to{' '}
            <span className="font-medium text-gray-900 dark:text-white">{endItem}</span> of{' '}
            <span className="font-medium text-gray-900 dark:text-white">{totalSubmissions}</span> submissions
         </div>

         <div className="flex items-center gap-2">
            <Button
               variant="outline"
               size="sm"
               onClick={() => onPageChange(currentPage - 1)}
               disabled={currentPage === 1}
               className="flex items-center gap-1"
            >
               <ChevronLeft className="h-4 w-4" />
               <span className="hidden sm:inline">Previous</span>
            </Button>

            <div className="flex items-center gap-1">
               {/* Show first page */}
               {currentPage > 3 && (
                  <>
                     <Button
                        variant={currentPage === 1 ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(1)}
                        className="min-w-[2.5rem]"
                     >
                        1
                     </Button>
                     {currentPage > 4 && (
                        <span className="px-2 text-gray-500">...</span>
                     )}
                  </>
               )}

               {/* Show pages around current page */}
               {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(page => {
                     return page === currentPage ||
                        page === currentPage - 1 ||
                        page === currentPage + 1 ||
                        (page <= 2 && currentPage <= 3) ||
                        (page >= totalPages - 1 && currentPage >= totalPages - 2);
                  })
                  .map(page => (
                     <Button
                        key={page}
                        variant={currentPage === page ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(page)}
                        className="min-w-[2.5rem]"
                     >
                        {page}
                     </Button>
                  ))}

               {/* Show last page */}
               {currentPage < totalPages - 2 && (
                  <>
                     {currentPage < totalPages - 3 && (
                        <span className="px-2 text-gray-500">...</span>
                     )}
                     <Button
                        variant={currentPage === totalPages ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onPageChange(totalPages)}
                        className="min-w-[2.5rem]"
                     >
                        {totalPages}
                     </Button>
                  </>
               )}
            </div>

            <Button
               variant="outline"
               size="sm"
               onClick={() => onPageChange(currentPage + 1)}
               disabled={currentPage === totalPages}
               className="flex items-center gap-1"
            >
               <span className="hidden sm:inline">Next</span>
               <ChevronRight className="h-4 w-4" />
            </Button>
         </div>
      </div>
   );
};

export default PhoneSubmissionPagination;
