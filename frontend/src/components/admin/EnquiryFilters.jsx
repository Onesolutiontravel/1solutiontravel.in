import React from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';

const EnquiryFilters = ({
   searchTerm,
   setSearchTerm,
   statusFilter,
   setStatusFilter,
   startDate,
   setStartDate,
   endDate,
   setEndDate,
   sortBy,
   setSortBy,
   sortOrder,
   setSortOrder,
   onResetFilters,
   onPageReset,
}) => {
   const handleInputChange = (setter) => (e) => {
      setter(e.target.value);
      onPageReset();
   };

   const handleSelectChange = (setter) => (e) => {
      setter(e.target.value);
      onPageReset();
   };

   const handleStartDateChange = (date) => {
      setStartDate(date);
      onPageReset();
   };

   const handleEndDateChange = (date) => {
      setEndDate(date);
      onPageReset();
   };

   const handleSortChange = (e) => {
      const [field, order] = e.target.value.split('-');
      setSortBy(field);
      setSortOrder(order);
      onPageReset();
   };

   return (
      <div className="w-full bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4 md:p-6">
         {/* Search Bar */}
         <div className="mb-4">
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
               <input
                  type="text"
                  placeholder="Search by name, email, phone, or destination..."
                  value={searchTerm}
                  onChange={handleInputChange(setSearchTerm)}
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               />
            </div>
         </div>

         {/* Filter Grid */}
         <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {/* Status Filter */}
            <div>
               <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Status
               </label>
               <select
                  value={statusFilter}
                  onChange={handleSelectChange(setStatusFilter)}
                  className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               >
                  <option value="">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="closed">Closed</option>
               </select>
            </div>

            {/* Start Date */}
            <div>
               <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Start Date
               </label>
               <DatePicker
                  date={startDate}
                  onSelect={handleStartDateChange}
                  placeholder="Pick start date"
               />
            </div>

            {/* End Date */}
            <div>
               <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  End Date
               </label>
               <DatePicker
                  date={endDate}
                  onSelect={handleEndDateChange}
                  placeholder="Pick end date"
               />
            </div>

            {/* Sort By */}
            <div>
               <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                  Sort By
               </label>
               <select
                  value={`${sortBy}-${sortOrder}`}
                  onChange={handleSortChange}
                  className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               >
                  <option value="createdAt-desc">Newest First</option>
                  <option value="createdAt-asc">Oldest First</option>
                  <option value="travelDate-desc">Travel Date (Latest)</option>
                  <option value="travelDate-asc">Travel Date (Earliest)</option>
                  <option value="name-asc">Name (A-Z)</option>
                  <option value="name-desc">Name (Z-A)</option>
               </select>
            </div>

            {/* Reset Button */}
            <div className="flex items-end">
               <Button
                  variant="outline"
                  onClick={onResetFilters}
                  className="w-full text-sm"
               >
                  Reset Filters
               </Button>
            </div>
         </div>
      </div>
   );
};

export default EnquiryFilters;
