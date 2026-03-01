import React from 'react';

const GALLERY_CATEGORIES = [
   'All',
   'Adventure',
   'Cultural',
   'Beach',
   'Mountain',
   'Wildlife',
   'Heritage',
   'Spiritual',
   'Nature',
];

const GalleryFilters = ({
   searchTerm,
   setSearchTerm,
   category,
   setCategory,
   batch,
   setBatch,
   isActive,
   setIsActive,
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
                        placeholder="Search by title, location, description..."
                        value={searchTerm}
                        onChange={handleInputChange(setSearchTerm)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                     />
                  </div>
               </div>

               {/* Category */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Category
                  </label>
                  <select
                     value={category}
                     onChange={handleSelectChange(setCategory)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                  >
                     {GALLERY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat === 'All' ? '' : cat}>
                           {cat}
                        </option>
                     ))}
                  </select>
               </div>
            </div>

            {/* Batch, Status, Sort Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
               {/* Batch */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Batch
                  </label>
                  <input
                     type="text"
                     placeholder="Filter by batch"
                     value={batch}
                     onChange={handleInputChange(setBatch)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                  />
               </div>

               {/* Status */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Status
                  </label>
                  <select
                     value={isActive}
                     onChange={handleSelectChange(setIsActive)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                  >
                     <option value="all">All Status</option>
                     <option value="true">Active</option>
                     <option value="false">Inactive</option>
                  </select>
               </div>

               {/* Sort By */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Sort By
                  </label>
                  <select
                     value={sortBy}
                     onChange={handleSelectChange(setSortBy)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                  >
                     <option value="createdAt">Date Created</option>
                     <option value="title">Title</option>
                     <option value="location">Location</option>
                     <option value="category">Category</option>
                     <option value="date">Date</option>
                  </select>
               </div>

               {/* Sort Order */}
               <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Order
                  </label>
                  <select
                     value={sortOrder}
                     onChange={handleSelectChange(setSortOrder)}
                     className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white text-sm"
                  >
                     <option value="desc">Newest First</option>
                     <option value="asc">Oldest First</option>
                  </select>
               </div>
            </div>

            {/* Reset Button */}
            <div className="flex justify-end">
               <button
                  onClick={onResetFilters}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
               >
                  <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default GalleryFilters;
