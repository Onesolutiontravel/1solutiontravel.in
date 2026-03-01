import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
   Table,
   TableBody,
   TableCell,
   TableHead,
   TableHeader,
   TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Eye, Settings } from 'lucide-react';

const TripRequestTable = ({
   requests,
   selectedIds,
   onSelectChange,
   onSelectAll,
   isAllSelected,
   onViewDetails,
   onStatusUpdate,
   formatDate,
   getStatusColor,
}) => {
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
                        <TableCell className="font-medium">{request.name}</TableCell>
                        <TableCell>
                           <div className="text-sm">
                              <div>{request.email}</div>
                              <div className="text-gray-500">{request.phone}</div>
                           </div>
                        </TableCell>
                        <TableCell>{request.destination}</TableCell>
                        <TableCell>
                           <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                        </TableCell>
                        <TableCell>{formatDate(request.createdAt)}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-2">
                              <Button variant="ghost" size="sm" onClick={() => onViewDetails(request)}>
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

         {/* Mobile Card View */}
         <div className="lg:hidden space-y-4 p-4">
            {requests.map((request) => (
               <div
                  key={request._id}
                  className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 space-y-3 border border-gray-200 dark:border-gray-700"
               >
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-start gap-3 flex-1 min-w-0">
                        <Checkbox
                           checked={selectedIds.includes(request._id)}
                           onCheckedChange={() => onSelectChange(request._id)}
                           className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                           <div className="font-medium text-gray-900 dark:text-white truncate">
                              {request.name}
                           </div>
                           <div className="text-sm text-gray-600 dark:text-gray-400 truncate">
                              {request.email}
                           </div>
                           <div className="text-sm text-gray-500 dark:text-gray-500">
                              {request.phone}
                           </div>
                        </div>
                     </div>
                     <Badge className={getStatusColor(request.status)}>{request.status}</Badge>
                  </div>

                  <div className="space-y-1 text-sm">
                     <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Destination:</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                           {request.destination}
                        </span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Created:</span>
                        <span className="text-gray-900 dark:text-white">
                           {formatDate(request.createdAt)}
                        </span>
                     </div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => onViewDetails(request)}
                     >
                        <Eye className="h-4 w-4 mr-2" />
                        View
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => onStatusUpdate(request)}
                     >
                        <Settings className="h-4 w-4 mr-2" />
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default TripRequestTable;
