import React from 'react';
import { Train } from 'lucide-react';

const TrainBookingEmptyState = ({ hasFilters }) => {
   return (
      <div className="text-center py-12 px-4">
         <Train className="mx-auto h-12 w-12 text-gray-400 mb-4" />
         <h3 className="text-base sm:text-lg font-medium text-gray-900 dark:text-white mb-2">
            No train bookings found
         </h3>
         <p className="text-sm text-gray-600 dark:text-gray-400">
            {hasFilters
               ? 'Try adjusting your filters to see more results.'
               : 'No train bookings have been made yet.'}
         </p>
      </div>
   );
};

export default TrainBookingEmptyState;
