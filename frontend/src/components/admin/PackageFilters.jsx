import React from 'react';
import { DatePicker } from '@/components/ui/date-picker';

/**
 * PackageFilters Component
 * Renders all filter controls for package management
 */
const PackageFilters = ({
   searchTerm,
   setSearchTerm,
   category,
   setCategory,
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
   const handleSearchChange = (value) => {
      setSearchTerm(value);
      onPageReset();
   };

   const handleCategoryChange = (value) => {
      setCategory(value);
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

   const handleSortByChange = (value) => {
      setSortBy(value);
      onPageReset();
   };

   const handleSortOrderChange = (value) => {
      setSortOrder(value);
      onPageReset();
   };

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-4 border border-gray-200 dark:border-gray-700">
         <div className="space-y-4">
            {/* Search and Category Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {/* Search */}
               <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Search
                  </label>
                  <div className="relative">
                     <svg
                        className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                     >
                        <path
                           strokeLinecap="round"
                           strokeLinejoin="round"
                           strokeWidth={2}
                           d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                     </svg>
                     <input
                        type="text"
                        placeholder="Search by title or description..."
                        value={searchTerm}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     />
                  </div>
               </div>

               {/* Category Filter */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Category
                  </label>
                  <select
                     value={category}
                     onChange={(e) => handleCategoryChange(e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="">All Categories</option>
                     <option value="Adventure">Adventure</option>
                     <option value="Beach">Beach</option>
                     <option value="Honeymoon">Honeymoon</option>
                     <option value="Family">Family</option>
                     <option value="Wildlife">Wildlife</option>
                     <option value="Cultural">Cultural</option>
                     <option value="Pilgrimage">Pilgrimage</option>
                     <option value="Hill Station">Hill Station</option>
                     <option value="International">International</option>
                     <option value="Domestic">Domestic</option>
                     <option value="Other">Other</option>
                  </select>
               </div>
            </div>

            {/* Date Range and Sort Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
               {/* Start Date */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Created From
                  </label>
                  <DatePicker
                     date={startDate}
                     onSelect={handleStartDateChange}
                     placeholder="Select start date"
                  />
               </div>

               {/* End Date */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Created To
                  </label>
                  <DatePicker
                     date={endDate}
                     onSelect={handleEndDateChange}
                     placeholder="Select end date"
                  />
               </div>

               {/* Sort By */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Sort By
                  </label>
                  <select
                     value={sortBy}
                     onChange={(e) => handleSortByChange(e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="sequence">Display Sequence</option>
                     <option value="createdAt">Date Created</option>
                     <option value="title">Name</option>
                     <option value="startingPrice">Price</option>
                     <option value="category">Category</option>
                  </select>
               </div>

               {/* Sort Order */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Order
                  </label>
                  <select
                     value={sortOrder}
                     onChange={(e) => handleSortOrderChange(e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="asc">Ascending</option>
                     <option value="desc">Descending</option>
                  </select>
               </div>
            </div>

            {/* Actions Row */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-gray-700">
               <div className="text-sm text-gray-600 dark:text-gray-400">
                  {(searchTerm || category || startDate || endDate) && (
                     <span>Active filters applied</span>
                  )}
               </div>
               <button
                  onClick={onResetFilters}
                  className="inline-flex items-center px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
               >
                  <svg className="h-4 w-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                     />
                  </svg>
                  Reset Filters
               </button>
            </div>
         </div>
      </div>
   );
};

export default PackageFilters;
