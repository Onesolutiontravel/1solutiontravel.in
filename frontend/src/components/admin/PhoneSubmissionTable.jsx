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

const PhoneSubmissionTable = ({
   submissions,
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
         contacted: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
         completed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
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
                     <TableHead>Phone Number</TableHead>
                     <TableHead>Email</TableHead>
                     <TableHead>Campaign ID</TableHead>
                     <TableHead>Source</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Submitted</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {submissions.map((submission) => (
                     <TableRow key={submission._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(submission._id)}
                              onCheckedChange={() => onSelectChange(submission._id)}
                           />
                        </TableCell>
                        <TableCell className="font-medium font-mono">{submission.phone}</TableCell>
                        <TableCell className="text-sm">{submission.email || '—'}</TableCell>
                        <TableCell>{submission.campaignId || 'general'}</TableCell>
                        <TableCell>{submission.source || 'marketing_campaign'}</TableCell>
                        <TableCell>
                           <Badge className={getStatusColor(submission.status)}>
                              {submission.status}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-sm">{formatDate(submission.createdAt)}</TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-2">
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onViewDetails(submission)}
                                 title="View Details"
                              >
                                 <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onStatusUpdate(submission)}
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
            {submissions.map((submission) => (
               <div
                  key={submission._id}
                  className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-3 border border-gray-200 dark:border-gray-600"
               >
                  {/* Header with checkbox and status */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-start gap-2">
                        <Checkbox
                           checked={selectedIds.includes(submission._id)}
                           onCheckedChange={() => onSelectChange(submission._id)}
                           className="mt-1"
                        />
                        <div className="min-w-0 flex-1">
                           <h3 className="font-semibold font-mono text-gray-900 dark:text-white">
                              {submission.phone}
                           </h3>
                           <p className="text-sm text-gray-600 dark:text-gray-400">
                              {submission.campaignId || 'general'}
                           </p>
                        </div>
                     </div>
                     <Badge className={getStatusColor(submission.status)}>
                        {submission.status}
                     </Badge>
                  </div>

                  {/* Details Grid */}
                  <div className="space-y-2 text-sm">
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Email:</span>
                        <span className="text-gray-900 dark:text-white truncate ml-2 max-w-[60%]">
                           {submission.email || '—'}
                        </span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Source:</span>
                        <span className="text-gray-900 dark:text-white truncate ml-2 max-w-[60%]">
                           {submission.source || 'marketing_campaign'}
                        </span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Submitted:</span>
                        <span className="text-gray-900 dark:text-white">
                           {formatDate(submission.createdAt)}
                        </span>
                     </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onViewDetails(submission)}
                        className="flex-1"
                     >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onStatusUpdate(submission)}
                        className="flex-1"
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

export default PhoneSubmissionTable;
