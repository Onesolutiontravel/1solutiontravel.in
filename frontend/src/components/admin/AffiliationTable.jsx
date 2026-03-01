import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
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
import { format } from 'date-fns';

const AffiliationTable = ({
   requests,
   onViewDetails,
   onStatusUpdate,
   selectedIds,
   onSelectChange,
   onSelectAll,
   isAllSelected,
}) => {
   const getStatusColor = (status) => {
      const colors = {
         pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
         'under-review': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         approved: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         rejected: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
      };
      return colors[status] || 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
   };

   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
   };

   return (
      <>
         {/* Desktop Table */}
         <div className="hidden lg:block overflow-x-auto">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-12">
                        <Checkbox checked={isAllSelected} onCheckedChange={onSelectAll} />
                     </TableHead>
                     <TableHead>Company Name</TableHead>
                     <TableHead>Contact Person</TableHead>
                     <TableHead>Email</TableHead>
                     <TableHead>Phone</TableHead>
                     <TableHead>Business Type</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Created</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {requests.map((request) => (
                     <TableRow key={request._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(request._id)}
                              onCheckedChange={() => onSelectChange(request._id)}
                           />
                        </TableCell>
                        <TableCell className="font-medium">{request.companyName}</TableCell>
                        <TableCell>{request.contactPerson}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{request.email}</TableCell>
                        <TableCell className="font-mono text-sm">{request.phone}</TableCell>
                        <TableCell>{request.businessType}</TableCell>
                        <TableCell>
                           <Badge className={getStatusColor(request.status)}>
                              {request.status}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{formatDate(request.createdAt)}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-2">
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onViewDetails(request)}
                                 title="View Details"
                              >
                                 <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onStatusUpdate(request)}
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

         {/* Mobile Cards */}
         <div className="lg:hidden space-y-4">
            {requests.map((request) => (
               <div
                  key={request._id}
                  className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-3 border border-gray-200 dark:border-gray-600"
               >
                  {/* Header with checkbox and status */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-start gap-2">
                        <Checkbox
                           checked={selectedIds.includes(request._id)}
                           onCheckedChange={() => onSelectChange(request._id)}
                           className="mt-1"
                        />
                        <div className="min-w-0 flex-1">
                           <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                              {request.companyName}
                           </h3>
                           <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {request.contactPerson}
                           </p>
                        </div>
                     </div>
                     <Badge className={getStatusColor(request.status)}>
                        {request.status}
                     </Badge>
                  </div>

                  {/* Details Grid */}
                  <div className="space-y-2 text-sm">
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Email:</span>
                        <span className="text-gray-900 dark:text-white truncate ml-2 max-w-[60%]">
                           {request.email}
                        </span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Phone:</span>
                        <span className="text-gray-900 dark:text-white font-mono">
                           {request.phone}
                        </span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Business Type:</span>
                        <span className="text-gray-900 dark:text-white truncate ml-2 max-w-[60%]">
                           {request.businessType}
                        </span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Created:</span>
                        <span className="text-gray-900 dark:text-white">
                           {formatDate(request.createdAt)}
                        </span>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewDetails(request)}
                        className="flex-1"
                     >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onStatusUpdate(request)}
                        className="flex-1"
                     >
                        <Settings
                        className="h-4 w-4 mr-2"
                        />
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default AffiliationTable;
