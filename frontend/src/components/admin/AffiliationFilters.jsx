import React from 'react';
import { Button } from '@/components/ui/button';
import { DatePicker } from '@/components/ui/date-picker';
import { X, Briefcase } from 'lucide-react';

const AffiliationFilters = ({
   searchTerm,
   setSearchTerm,
   statusFilter,
   setStatusFilter,
   businessTypeFilter,
   setBusinessTypeFilter,
   startDate,
   setStartDate,
   endDate,
   setEndDate,
   sortBy,
   setSortBy,
   sortOrder,
   setSortOrder,
   onResetFilters,
   onPageReset
}) => {
   const statusOptions = [
      { value: '', label: 'All Statuses' },
      { value: 'pending', label: 'Pending' },
      { value: 'under-review', label: 'Under Review' },
      { value: 'approved', label: 'Approved' },
      { value: 'rejected', label: 'Rejected' }
   ];

   const sortOptions = [
      { value: 'createdAt', label: 'Submission Date' },
      { value: 'companyName', label: 'Company Name' },
      { value: 'contactPerson', label: 'Contact Person' }
   ];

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

   const hasActiveFilters = searchTerm || statusFilter || businessTypeFilter || startDate || endDate;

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
               placeholder="Search by company or contact person..."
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
            {/* Status Filter */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Status
               </label>
               <select
                  value={statusFilter}
                  onChange={handleSelectChange(setStatusFilter)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               >
                  {statusOptions.map(option => (
                     <option key={option.value} value={option.value}>{option.label}</option>
                  ))}
               </select>
            </div>

            {/* Business Type Filter */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  Business Type
               </label>
               <input
                  type="text"
                  placeholder="Enter type"
                  value={businessTypeFilter}
                  onChange={handleInputChange(setBusinessTypeFilter)}
                  className="w-full px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
               />
            </div>

            {/* Start Date */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  From Date
               </label>
               <DatePicker
                  date={startDate}
                  onSelect={handleStartDateChange}
                  placeholder="Select start date"
               />
            </div>

            {/* End Date */}
            <div className="space-y-1.5">
               <label className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300">
                  To Date
               </label>
               <DatePicker
                  date={endDate}
                  onSelect={handleEndDateChange}
                  placeholder="Select end date"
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

export default AffiliationFilters;
