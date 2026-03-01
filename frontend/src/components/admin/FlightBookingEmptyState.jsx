import React from 'react';
import { Plane } from 'lucide-react';

/**
 * FlightBookingEmptyState Component
 * Displays empty state for flight bookings
 */
const FlightBookingEmptyState = ({ hasFilters }) => {
   return (
      <div className="text-center py-12 px-4">
         <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 mb-4">
            <Plane className="h-8 w-8 text-gray-400 dark:text-gray-500" />
         </div>
         <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {hasFilters ? 'No bookings found' : 'No flight bookings yet'}
         </h3>
         <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
            {hasFilters
               ? 'No flight bookings match your current filters. Try adjusting your search criteria.'
               : 'Flight booking requests will appear here once customers submit them.'}
         </p>
      </div>
   );
};

export default FlightBookingEmptyState;
