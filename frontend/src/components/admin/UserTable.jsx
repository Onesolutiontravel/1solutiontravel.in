import React from 'react';
import { format } from 'date-fns';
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
import { Eye } from 'lucide-react';

const UserTable = ({ users, onViewDetails }) => {
   const formatDate = (date) => {
      if (!date) return 'N/A';
      try {
         return format(new Date(date), 'MMM dd, yyyy HH:mm');
      } catch {
         return 'Invalid Date';
      }
   };

   const getVerifiedColor = (isVerified) => {
      return isVerified
         ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
         : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400';
   };

   return (
      <>
         {/* Desktop Table View */}
         <div className="hidden lg:block overflow-x-auto">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead>Name</TableHead>
                     <TableHead>Email</TableHead>
                     <TableHead>Phone</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead>Registered</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {users.map((user) => (
                     <TableRow key={user._id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>
                           <span className="text-sm text-gray-900 dark:text-white">{user.email}</span>
                        </TableCell>
                        <TableCell>
                           <span className="text-sm text-gray-500 dark:text-gray-400">{user.phone}</span>
                        </TableCell>
                        <TableCell>
                           <Badge className={getVerifiedColor(user.isVerified)}>
                              {user.isVerified ? 'Verified' : 'Unverified'}
                           </Badge>
                        </TableCell>
                        <TableCell>{formatDate(user.createdAt)}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="sm" onClick={() => onViewDetails(user)}>
                              <Eye className="h-4 w-4" />
                           </Button>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Card View */}
         <div className="lg:hidden space-y-3 sm:space-y-4">
            {users.map((user) => (
               <div
                  key={user._id}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-3 sm:p-4 space-y-3"
               >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white truncate">
                           {user.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                           <Badge className={getVerifiedColor(user.isVerified)}>
                              {user.isVerified ? 'Verified' : 'Unverified'}
                           </Badge>
                        </div>
                     </div>
                  </div>

                  {/* Card Details */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Email:</span>
                        <p className="text-gray-900 dark:text-white font-medium truncate">{user.email}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Phone:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{user.phone}</p>
                     </div>
                     <div>
                        <span className="text-gray-500 dark:text-gray-400">Registered:</span>
                        <p className="text-gray-900 dark:text-white font-medium">{formatDate(user.createdAt)}</p>
                     </div>
                     {user.isVerified && user.verifiedAt && (
                        <div>
                           <span className="text-gray-500 dark:text-gray-400">Verified At:</span>
                           <p className="text-gray-900 dark:text-white font-medium">{formatDate(user.verifiedAt)}</p>
                        </div>
                     )}
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-xs sm:text-sm"
                        onClick={() => onViewDetails(user)}
                     >
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1.5" />
                        View Details
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default UserTable;
