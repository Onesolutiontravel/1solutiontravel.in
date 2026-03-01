import React from 'react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Eye, Settings } from 'lucide-react';

const EnquiryTable = ({
   enquiries,
   onViewDetails,
   onStatusUpdate,
   selectedIds,
   onSelectChange,
   onSelectAll,
   isAllSelected,
}) => {
   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
   };

   const getStatusColor = (status) => {
      const colors = {
         pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
         'in-progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         contacted: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
         converted: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         closed: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
      };
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
   };

   return (
      <>
         {/* Desktop Table View */}
         <div className="hidden lg:block overflow-x-auto">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-12">
                        <Checkbox checked={isAllSelected} onCheckedChange={onSelectAll} />
                     </TableHead>
                     <TableHead>Name</TableHead>
                     <TableHead>Contact</TableHead>
                     <TableHead>Destination</TableHead>
                     <TableHead>Travel Date</TableHead>
                     <TableHead>Travelers</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Created</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {enquiries.map((enquiry) => (
                     <TableRow key={enquiry._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(enquiry._id)}
                              onCheckedChange={() => onSelectChange(enquiry._id)}
                           />
                        </TableCell>
                        <TableCell className="font-medium">{enquiry.name}</TableCell>
                        <TableCell>
                           <div className="text-sm">
                              <div className="text-gray-900 dark:text-white">{enquiry.email}</div>
                              <div className="text-gray-500 dark:text-gray-400">{enquiry.phone}</div>
                           </div>
                        </TableCell>
                        <TableCell>{enquiry.destination}</TableCell>
                        <TableCell>{formatDate(enquiry.travelDate)}</TableCell>
                        <TableCell>{enquiry.travelersCount}</TableCell>
                        <TableCell>
                           <Badge className={getStatusColor(enquiry.status)}>{enquiry.status}</Badge>
                        </TableCell>
                        <TableCell>{formatDate(enquiry.createdAt)}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm" onClick={() => onViewDetails(enquiry)}>
                                 <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onStatusUpdate(enquiry)}
                              >
                                 <Settings className="h-4 w-4" />
                              </Button>
                           </div>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Card View */}
         <div className="lg:hidden space-y-3 sm:space-y-4">
            {enquiries.map((enquiry) => (
               <div
                  key={enquiry._id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 sm:p-4 space-y-3"
               >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-start gap-2 flex-1 min-w-0">
                        <Checkbox
                           checked={selectedIds.includes(enquiry._id)}
                           onCheckedChange={() => onSelectChange(enquiry._id)}
                           className="mt-1 flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                           <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                              {enquiry.name}
                           </h3>
                           <div className="flex flex-wrap items-center gap-2 mt-1">
                              <Badge className={getStatusColor(enquiry.status)}>{enquiry.status}</Badge>
                           </div>
                        </div>
                     </div>
                  </div>

                  {/* Card Details */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Email:</span>
                        <p className="text-gray-900 dark:text-white font-medium truncate">{enquiry.email}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Phone:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{enquiry.phone}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Destination:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{enquiry.destination}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Travelers:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{enquiry.travelersCount}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Travel Date:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{formatDate(enquiry.travelDate)}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Created:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{formatDate(enquiry.createdAt)}</p>
                     </div>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs sm:text-sm"
                        onClick={() => onViewDetails(enquiry)}
                     >
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
                        View Details
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs sm:text-sm"
                        onClick={() => onStatusUpdate(enquiry)}
                     >
                        Update Status
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default EnquiryTable;
