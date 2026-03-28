import React from 'react';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { X, Hotel } from 'lucide-react';

const HotelBookingFilters = ({
   searchTerm,
   setSearchTerm,
   destination,
   setDestination,
   fromCity,
   setFromCity,
   hotelCategory,
   setHotelCategory,
   startDate,
   setStartDate,
   endDate,
   setEndDate,
   roomsMin,
   setRoomsMin,
   roomsMax,
   setRoomsMax,
   guestsMin,
   setGuestsMin,
   guestsMax,
   setGuestsMax,
   sortBy,
   setSortBy,
   sortOrder,
   setSortOrder,
   onResetFilters,
   onPageReset
}) => {
   const hotelCategories = [
      { value: '', label: 'All Categories' },
      { value: 'budget', label: 'Budget' },
      { value: 'threestar', label: '3 Star' },
      { value: 'fourstar', label: '4 Star' },
      { value: 'fivestar', label: '5 Star' },
      { value: 'luxury', label: 'Luxury' },
      { value: 'boutique', label: 'Boutique' }
   ];

   const sortOptions = [
      { value: 'createdAt', label: 'Booking Date' },
      { value: 'checkInDate', label: 'Check-In Date' },
      { value: 'rooms', label: 'Number of Rooms' }
   ];

   const handleInputChange = (setter) => (e) => {
      setter(e.target.value);
      onPageReset();
   };

   const handleSelectChange = (setter) => (e) => {
      setter(e.target.value);
      onPageReset();
   };

   const handleDateChange = (setter) => (date) => {
      setter(date);
      onPageReset();
   };

   const hasActiveFilters = searchTerm || destination || fromCity || hotelCategory || startDate || endDate || roomsMin || roomsMax || guestsMin || guestsMax;

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4 md:p-6 space-y-3 sm:space-y-4">
         {/* Header */}
         <div className="flex items-center justify-between gap-2">
            {hasActiveFilters && (
               <Button
                  variant="ghost"
                  size="sm"
                  onClick={onResetFilters}
                  className="text-xs sm:text-sm flex-shrink-0"
               >
                  <X className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Reset
               </Button>
            )}
         </div>

         {/* Search Bar */}
         <div className="relative">
            <input
               type="text"
               placeholder="Search by booking reference, name, or email..."
               value={searchTerm}
               onChange={handleInputChange(setSearchTerm)}
               className="w-full px-3 sm:px-4 py-2 pl-9 sm:pl-10 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
            <svg
               className="absolute left-2.5 sm:left-3 top-2.5 h-4 w-4 sm:h-5 sm:w-5 text-gray-400"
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
         </div>

         {/* Filters Grid */}
         <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {/* Destination */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Destination
               </label>
               <input
                  type="text"
                  placeholder="Hotel location"
                  value={destination}
                  onChange={handleInputChange(setDestination)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* From City */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  From City
               </label>
               <input
                  type="text"
                  placeholder="Origin city"
                  value={fromCity}
                  onChange={handleInputChange(setFromCity)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Hotel Category */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Category
               </label>
               <select
                  value={hotelCategory}
                  onChange={handleSelectChange(setHotelCategory)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               >
                  {hotelCategories.map(cat => (
                     <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
               </select>
            </div>

            {/* Check-In From Date */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Check-In From
               </label>
               <DatePicker
                  date={startDate}
                  setDate={handleDateChange(setStartDate)}
                  placeholder="Select start date"
               />
            </div>

            {/* Check-In To Date */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Check-In To
               </label>
               <DatePicker
                  date={endDate}
                  setDate={handleDateChange(setEndDate)}
                  placeholder="Select end date"
               />
            </div>

            {/* Min Rooms */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Min Rooms
               </label>
               <input
                  type="number"
                  min="1"
                  placeholder="Min"
                  value={roomsMin}
                  onChange={handleInputChange(setRoomsMin)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Max Rooms */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Max Rooms
               </label>
               <input
                  type="number"
                  min="1"
                  placeholder="Max"
                  value={roomsMax}
                  onChange={handleInputChange(setRoomsMax)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Min Guests */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Min Guests
               </label>
               <input
                  type="number"
                  min="1"
                  placeholder="Min"
                  value={guestsMin}
                  onChange={handleInputChange(setGuestsMin)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Max Guests */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Max Guests
               </label>
               <input
                  type="number"
                  min="1"
                  placeholder="Max"
                  value={guestsMax}
                  onChange={handleInputChange(setGuestsMax)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Sort By */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Sort By
               </label>
               <select
                  value={sortBy}
                  onChange={handleSelectChange(setSortBy)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               >
                  {sortOptions.map(option => (
                     <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
               </select>
            </div>

            {/* Sort Order */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Order
               </label>
               <select
                  value={sortOrder}
                  onChange={handleSelectChange(setSortOrder)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               >
                  <option value="desc">Newest First</option>
                  <option value="asc">Oldest First</option>
               </select>
            </div>
         </div>
      </div>
   );
};

export default HotelBookingFilters;
