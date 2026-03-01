import React from 'react';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

const PhoneSubmissionEmptyState = ({ hasFilters, onResetFilters }) => {
   return (
      <div className="text-center py-12 px-4">
         <div className="flex justify-center mb-4">
            <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-6">
               <Phone className="h-12 w-12 text-gray-400 dark:text-gray-500" />
            </div>
         </div>

         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {hasFilters ? 'No submissions found' : 'No phone submissions yet'}
         </h3>

         <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-md mx-auto">
            {hasFilters
               ? 'No phone submissions match your current filters. Try adjusting your search criteria.'
               : 'There are no phone submissions at the moment. New submissions from marketing campaigns will appear here.'}
         </p>

         {hasFilters && (
            <Button variant="outline" onClick={onResetFilters}>
               Clear all filters
            </Button>
         )}
      </div>
   );
};

export default PhoneSubmissionEmptyState;
