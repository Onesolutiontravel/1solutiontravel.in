import React from 'react';
import { Search, X, Calendar as CalendarIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

/**
 * PackageRequestFilters Component
 * Filter controls for package request list
 */
const PackageRequestFilters = ({
   searchTerm,
   setSearchTerm,
   status,
   setStatus,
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
   const handleSearchChange = (e) => {
      setSearchTerm(e.target.value);
      onPageReset();
   };

   const handleStatusChange = (value) => {
      setStatus(value === 'all' ? '' : value);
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

   const hasActiveFilters = searchTerm || status || startDate || endDate;

   return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-3 sm:p-4 space-y-3 sm:space-y-4">
         {/* Search and Status Row */}
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {/* Search */}
            <div className="relative">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
               <Input
                  type="text"
                  placeholder="Search by name, email, phone, or reference..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  className="pl-9 text-sm"
               />
            </div>

            {/* Status Filter */}
            <Select value={status || 'all'} onValueChange={handleStatusChange}>
               <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Filter by status" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
               </SelectContent>
            </Select>

            {/* Sort By */}
            <Select value={sortBy} onValueChange={handleSortByChange}>
               <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Sort by" />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="createdAt">Date Created</SelectItem>
                  <SelectItem value="travelDate">Travel Date</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="totalTravelers">Total Travelers</SelectItem>
               </SelectContent>
            </Select>
         </div>

         {/* Date Range and Sort Order Row */}
         <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Start Date */}
            <Popover>
               <PopoverTrigger asChild>
                  <Button
                     variant="outline"
                     className={cn(
                        'w-full justify-start text-left font-normal text-sm',
                        !startDate && 'text-muted-foreground'
                     )}
                  >
                     <CalendarIcon className="mr-2 h-4 w-4" />
                     {startDate ? format(startDate, 'PPP') : 'Start date'}
                  </Button>
               </PopoverTrigger>
               <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                     mode="single"
                     selected={startDate}
                     onSelect={handleStartDateChange}
                     initialFocus
                  />
               </PopoverContent>
            </Popover>

            {/* End Date */}
            <Popover>
               <PopoverTrigger asChild>
                  <Button
                     variant="outline"
                     className={cn(
                        'w-full justify-start text-left font-normal text-sm',
                        !endDate && 'text-muted-foreground'
                     )}
                  >
                     <CalendarIcon className="mr-2 h-4 w-4" />
                     {endDate ? format(endDate, 'PPP') : 'End date'}
                  </Button>
               </PopoverTrigger>
               <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                     mode="single"
                     selected={endDate}
                     onSelect={handleEndDateChange}
                     initialFocus
                     disabled={(date) => startDate && date < startDate}
                  />
               </PopoverContent>
            </Popover>

            {/* Sort Order */}
            <Select value={sortOrder} onValueChange={handleSortOrderChange}>
               <SelectTrigger className="text-sm">
                  <SelectValue />
               </SelectTrigger>
               <SelectContent>
                  <SelectItem value="asc">Ascending</SelectItem>
                  <SelectItem value="desc">Descending</SelectItem>
               </SelectContent>
            </Select>
         </div>

         {/* Reset Filters Button */}
         {hasActiveFilters && (
            <div className="flex justify-end">
               <Button
                  variant="ghost"
                  size="sm"
                  onClick={onResetFilters}
                  className="text-xs sm:text-sm"
               >
                  <X className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
                  Reset Filters
               </Button>
            </div>
         )}
      </div>
   );
};

export default PackageRequestFilters;
