import React from 'react';
import { Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const UserEmptyState = ({ hasFilters, onResetFilters }) => {
   return (
      <div className="flex flex-col items-center justify-center py-12 px-4">
         <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
            <Users className="h-8 w-8 text-gray-400 dark:text-gray-600" />
         </div>
         <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">
            {hasFilters ? 'No users found' : 'No users yet'}
         </h3>
         <p className="text-sm text-gray-600 dark:text-gray-400 text-center max-w-sm mb-4">
            {hasFilters
               ? 'No users match your current filters. Try adjusting your search criteria.'
               : 'Registered users will appear here.'}
         </p>
         {hasFilters && (
            <Button variant="outline" onClick={onResetFilters}>
               Clear Filters
            </Button>
         )}
      </div>
   );
};

export default UserEmptyState;
