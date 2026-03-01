import React from 'react';
import { Button } from '@/components/ui/button';
import { Briefcase } from 'lucide-react';

const AffiliationEmptyState = ({ hasFilters, onResetFilters }) => {
   return (
      <div className="text-center py-12 px-4">
         <div className="flex justify-center mb-4">
            <div className="bg-gray-100 dark:bg-gray-700 rounded-full p-6">
               <Briefcase className="h-12 w-12 text-gray-400 dark:text-gray-500" />
            </div>
         </div>

         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {hasFilters ? 'No requests found' : 'No affiliation requests yet'}
         </h3>

         <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 max-w-md mx-auto">
            {hasFilters
               ? 'No affiliation requests match your current filters. Try adjusting your search criteria.'
               : 'There are no affiliation requests at the moment. New partnership and affiliation requests will appear here.'}
         </p>

         {hasFilters && (
            <Button variant="outline" onClick={onResetFilters}>
               Clear all filters
            </Button>
         )}
      </div>
   );
};

export default AffiliationEmptyState;
