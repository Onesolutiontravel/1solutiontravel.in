import React from 'react';
import { DatePicker } from '@/components/ui/date-picker';

/**
 * CarBookingFilters Component
 * Renders all filter controls for car booking management
 */
const CarBookingFilters = ({
   searchTerm,
   setSearchTerm,
   pickupLocation,
   setPickupLocation,
   dropoffLocation,
   setDropoffLocation,
   carType,
   setCarType,
   startDate,
   setStartDate,
   endDate,
   setEndDate,
   passengerMin,
   setPassengerMin,
   passengerMax,
   setPassengerMax,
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

   const handlePickupLocationChange = (value) => {
      setPickupLocation(value);
      onPageReset();
   };

   const handleDropoffLocationChange = (value) => {
      setDropoffLocation(value);
      onPageReset();
   };

   const handleCarTypeChange = (value) => {
      setCarType(value);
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

   const handlePassengerMinChange = (value) => {
      setPassengerMin(value);
      onPageReset();
   };

   const handlePassengerMaxChange = (value) => {
      setPassengerMax(value);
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

   const hasActiveFilters = searchTerm || pickupLocation || dropoffLocation || carType || startDate || endDate || passengerMin || passengerMax;

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
         <div className="space-y-3 sm:space-y-4">
            {/* Search and Car Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
               {/* Search */}
               <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Search
                  </label>
                  <div className="relative">
                     <svg
                        className="absolute left-2.5 sm:left-3 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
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
                        placeholder="Search bookings..."
                        value={searchTerm}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        className="w-full pl-8 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     />
                  </div>
               </div>

               {/* Car Type Filter */}
               <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Car Type
                  </label>
                  <select
                     value={carType}
                     onChange={(e) => handleCarTypeChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="">All Types</option>
                     <option value="Economy">Economy</option>
                     <option value="Compact">Compact</option>
                     <option value="Sedan">Sedan</option>
                     <option value="SUV">SUV</option>
                     <option value="Luxury">Luxury</option>
                     <option value="Van">Van</option>
                     <option value="Premium">Premium</option>
                  </select>
               </div>
            </div>

            {/* Location Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
               {/* Pickup Location */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Pickup Location
                  </label>
                  <input
                     type="text"
                     placeholder="Enter pickup location"
                     value={pickupLocation}
                     onChange={(e) => handlePickupLocationChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>

               {/* Dropoff Location */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Dropoff Location
                  </label>
                  <input
                     type="text"
                     placeholder="Enter dropoff location"
                     value={dropoffLocation}
                     onChange={(e) => handleDropoffLocationChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>
            </div>

            {/* Date Range and Passenger Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
               {/* Pickup Start Date */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Pickup From
                  </label>
                  <DatePicker
                     date={startDate}
                     onSelect={handleStartDateChange}
                     placeholder="Start date"
                  />
               </div>

               {/* Pickup End Date */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Pickup To
                  </label>
                  <DatePicker
                     date={endDate}
                     onSelect={handleEndDateChange}
                     placeholder="End date"
                  />
               </div>

               {/* Min Passengers */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Min Passengers
                  </label>
                  <input
                     type="number"
                     min="0"
                     placeholder="Min"
                     value={passengerMin}
                     onChange={(e) => handlePassengerMinChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>

               {/* Max Passengers */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Max Passengers
                  </label>
                  <input
                     type="number"
                     min="0"
                     placeholder="Max"
                     value={passengerMax}
                     onChange={(e) => handlePassengerMaxChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>
            </div>

            {/* Sort Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
               {/* Sort By */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Sort By
                  </label>
                  <select
                     value={sortBy}
                     onChange={(e) => handleSortByChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="createdAt">Booking Date</option>
                     <option value="pickupDateTime">Pickup Date</option>
                     <option value="pickupLocation">Pickup Location</option>
                     <option value="dropoffLocation">Dropoff Location</option>
                     <option value="bookingReference">Reference</option>
                  </select>
               </div>

               {/* Sort Order */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Order
                  </label>
                  <select
                     value={sortOrder}
                     onChange={(e) => handleSortOrderChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="asc">Ascending</option>
                     <option value="desc">Descending</option>
                  </select>
               </div>
            </div>

            {/* Actions Row */}
            <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
               <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  {hasActiveFilters && (
                     <span>Active filters applied</span>
                  )}
               </div>
               <button
                  onClick={onResetFilters}
                  className="inline-flex items-center px-3 py-1.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
               >
                  <svg className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

export default CarBookingFilters;
