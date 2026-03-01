import React from 'react';
import { Edit, Calendar, Users, Package as PackageIcon } from 'lucide-react';
import { format } from 'date-fns';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent } from '@/components/ui/card';
import { ExportButton } from '@/components/admin';

/**
 * PackageRequestTable Component
 * Displays package requests using ShadCN table - Fully responsive and scalable
 */
const PackageRequestTable = ({
   packageRequests,
   onView,
   onEdit,
   onDelete,
   selectedIds,
   onSelectChange,
   onSelectAll,
   isAllSelected,
}) => {
   const getStatusBadge = (status) => {
      const variants = {
         pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
         contacted: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         confirmed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
         cancelled: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
         completed: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      };

      return (
         <Badge className={`${variants[status] || variants.pending} border-0 text-xs font-medium`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
         </Badge>
      );
   };

   // Export columns configuration
   const exportColumns = [
      { header: 'Booking Reference', key: 'bookingReference', width: 20 },
      { header: 'Customer Name', key: 'name', width: 25 },
      { header: 'Email', key: 'email', width: 30 },
      { header: 'Phone', key: 'phone', width: 15 },
      { header: 'Package', key: 'packageTitle', width: 25, accessor: (row) => row.packageTitle || 'N/A' },
      { header: 'Travel Date', key: 'travelDate', width: 15 },
      { header: 'Adults', key: 'adults', width: 10, accessor: (row) => row.passengers?.adults || 0 },
      { header: 'Children', key: 'children', width: 10, accessor: (row) => row.passengers?.children || 0 },
      { header: 'Seniors', key: 'seniors', width: 10, accessor: (row) => row.passengers?.seniors || 0 },
      { header: 'Total Travelers', key: 'totalTravelers', width: 15, accessor: (row) => row.totalTravelers || 0 },
      { header: 'Status', key: 'status', width: 12 },
      { header: 'Estimated Price', key: 'totalEstimatedPrice', width: 15, accessor: (row) => row.totalEstimatedPrice || 'N/A' },
      { header: 'Admin Notes', key: 'adminNotes', width: 30, accessor: (row) => row.adminNotes || 'N/A' },
      { header: 'Created At', key: 'createdAt', width: 18 },
   ];

   return (
      <div className="w-full">
         {/* Header with Export */}
         <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">
               {packageRequests.length} {packageRequests.length === 1 ? 'request' : 'requests'} found
            </div>
            <ExportButton
               data={packageRequests}
               columns={exportColumns}
               filename="package-requests"
               sheetName="Package Requests"
               successMessage="Package requests exported as {format} successfully"
            />
         </div>

         {/* Desktop Table - Hidden on mobile */}
         <div className="hidden md:block rounded-md border">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-12">
                        <Checkbox
                           checked={isAllSelected}
                           onCheckedChange={onSelectAll}
                           aria-label="Select all"
                        />
                     </TableHead>
                     <TableHead className="w-[140px]">Booking Ref</TableHead>
                     <TableHead className="w-[200px]">Customer</TableHead>
                     <TableHead className="w-[180px]">Package</TableHead>
                     <TableHead className="w-[120px]">Travel Date</TableHead>
                     <TableHead className="w-[120px]">Travelers</TableHead>
                     <TableHead className="w-[100px]">Status</TableHead>
                     <TableHead className="w-[100px]">Created</TableHead>
                     <TableHead className="w-[100px] text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {packageRequests.map((request) => (
                     <TableRow key={request._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(request._id)}
                              onCheckedChange={() => onSelectChange(request._id)}
                              aria-label={`Select ${request.name}`}
                           />
                        </TableCell>
                        <TableCell>
                           <div className="font-mono text-xs font-medium">
                              {request.bookingReference}
                           </div>
                        </TableCell>
                        <TableCell>
                           <div className="flex flex-col gap-0.5">
                              <span className="font-medium text-sm">{request.name}</span>
                              <span className="text-xs text-muted-foreground">{request.email}</span>
                              <span className="text-xs text-muted-foreground">{request.phone}</span>
                           </div>
                        </TableCell>
                        <TableCell>
                           <div className="flex items-start gap-2">
                              <PackageIcon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                              <span className="text-sm line-clamp-2">{request.packageTitle || 'N/A'}</span>
                           </div>
                        </TableCell>
                        <TableCell>
                           <div className="flex items-center gap-1.5 text-sm">
                              <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                              {format(new Date(request.travelDate), 'MMM dd, yyyy')}
                           </div>
                        </TableCell>
                        <TableCell>
                           <div className="flex items-center gap-1.5 text-sm">
                              <Users className="h-3.5 w-3.5 text-muted-foreground" />
                              <span className="font-medium">{request.totalTravelers}</span>
                              <span className="text-xs text-muted-foreground">
                                 ({request.passengers.adults}A, {request.passengers.children}C, {request.passengers.seniors}S)
                              </span>
                           </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                        <TableCell>
                           <span className="text-sm text-muted-foreground">
                              {format(new Date(request.createdAt), 'MMM dd, yyyy')}
                           </span>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onEdit(request)}
                              className="h-8 px-3"
                           >
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                           </Button>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Cards - Visible on mobile only */}
         <div className="md:hidden space-y-3">
            {packageRequests.map((request) => (
               <Card key={request._id}>
                  <CardContent className="p-4 space-y-3">
                     {/* Header with checkbox and status */}
                     <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1 min-w-0">
                           <Checkbox
                              checked={selectedIds.includes(request._id)}
                              onCheckedChange={() => onSelectChange(request._id)}
                              aria-label={`Select ${request.name}`}
                              className="mt-0.5"
                           />
                           <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-sm text-gray-900 dark:text-white truncate">
                                 {request.name}
                              </h3>
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                 {request.email}
                              </p>
                           </div>
                        </div>
                        {getStatusBadge(request.status)}
                     </div>

                     {/* Booking Reference */}
                     <div className="bg-gray-50 dark:bg-gray-800 rounded px-2 py-1.5">
                        <p className="text-xs font-mono text-gray-600 dark:text-gray-400">
                           {request.bookingReference}
                        </p>
                     </div>

                     {/* Details Grid */}
                     <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                           <PackageIcon className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                           <span className="text-gray-900 dark:text-white line-clamp-2">
                              {request.packageTitle || 'N/A'}
                           </span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                           <Calendar className="h-4 w-4 flex-shrink-0" />
                           <span>{format(new Date(request.travelDate), 'MMM dd, yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                           <Users className="h-4 w-4 flex-shrink-0" />
                           <span>
                              {request.totalTravelers} travelers (A:{request.passengers.adults}, C:{request.passengers.children}, S:{request.passengers.seniors})
                           </span>
                        </div>
                     </div>

                     {/* Actions */}
                     <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                        <Button
                           variant="outline"
                           size="sm"
                           onClick={() => onEdit(request)}
                           className="w-full text-xs"
                        >
                           <Edit className="h-3.5 w-3.5 mr-1.5" />
                           Edit Request
                        </Button>
                     </div>
                  </CardContent>
               </Card>
            ))}
         </div>
      </div>
   );
};

export default PackageRequestTable;
