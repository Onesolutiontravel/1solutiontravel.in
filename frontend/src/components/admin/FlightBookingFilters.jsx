import React from 'react';
import { DatePicker } from '@/components/ui/date-picker';

/**
 * FlightBookingFilters Component
 * Renders all filter controls for flight booking management
 */
const FlightBookingFilters = ({
   searchTerm,
   setSearchTerm,
   from,
   setFrom,
   to,
   setTo,
   tripType,
   setTripType,
   flightClass,
   setFlightClass,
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

   const handleFromChange = (value) => {
      setFrom(value);
      onPageReset();
   };

   const handleToChange = (value) => {
      setTo(value);
      onPageReset();
   };

   const handleTripTypeChange = (value) => {
      setTripType(value);
      onPageReset();
   };

   const handleFlightClassChange = (value) => {
      setFlightClass(value);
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

   const hasActiveFilters = searchTerm || from || to || tripType || flightClass || startDate || endDate || passengerMin || passengerMax;

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-3 sm:p-4 border border-gray-200 dark:border-gray-700">
         <div className="space-y-3 sm:space-y-4">
            {/* Search and Basic Filters */}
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

               {/* Trip Type Filter */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Trip Type
                  </label>
                  <select
                     value={tripType}
                     onChange={(e) => handleTripTypeChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="">All Types</option>
                     <option value="oneway">One Way</option>
                     <option value="roundtrip">Round Trip</option>
                     <option value="multicity">Multi City</option>
                  </select>
               </div>

               {/* Class Filter */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Class
                  </label>
                  <select
                     value={flightClass}
                     onChange={(e) => handleFlightClassChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                     <option value="">All Classes</option>
                     <option value="Economy">Economy</option>
                     <option value="Premium Economy">Premium Economy</option>
                     <option value="Business">Business</option>
                     <option value="First Class">First Class</option>
                  </select>
               </div>
            </div>

            {/* Route Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
               {/* From */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     From
                  </label>
                  <input
                     type="text"
                     placeholder="Origin city or airport"
                     value={from}
                     onChange={(e) => handleFromChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>

               {/* To */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     To
                  </label>
                  <input
                     type="text"
                     placeholder="Destination city or airport"
                     value={to}
                     onChange={(e) => handleToChange(e.target.value)}
                     className="w-full px-2 sm:px-3 py-1.5 sm:py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
               </div>
            </div>

            {/* Date Range and Passenger Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
               {/* Departure Start Date */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Departure From
                  </label>
                  <DatePicker
                     date={startDate}
                     onSelect={handleStartDateChange}
                     placeholder="Start date"
                  />
               </div>

               {/* Departure End Date */}
               <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                     Departure To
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
                     <option value="departureDate">Departure Date</option>
                     <option value="from">Origin</option>
                     <option value="to">Destination</option>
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

export default FlightBookingFilters;
