import React from 'react';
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
import { Edit, Eye, Trash2, Image as ImageIcon } from 'lucide-react';

const GalleryTable = ({
   items,
   onEdit,
   onView,
   onDelete,
   selectedIds,
   onSelectChange,
   onSelectAll,
   isAllSelected,
}) => {
   return (
      <>
         {/* Desktop Table */}
         <div className="hidden md:block">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-[50px]">
                        <Checkbox
                           checked={isAllSelected}
                           onCheckedChange={onSelectAll}
                           aria-label="Select all"
                        />
                     </TableHead>
                     <TableHead className="w-[100px]">Image</TableHead>
                     <TableHead>Title</TableHead>
                     <TableHead className="hidden lg:table-cell">Location</TableHead>
                     <TableHead className="hidden xl:table-cell">Category</TableHead>
                     <TableHead className="hidden xl:table-cell">Date</TableHead>
                     <TableHead>Status</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {items.map((item) => (
                     <TableRow key={item._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(item._id)}
                              onCheckedChange={() => onSelectChange(item._id)}
                              aria-label={`Select ${item.title}`}
                           />
                        </TableCell>
                        <TableCell>
                           <img
                              src={item.image}
                              alt={item.title}
                              className="h-12 w-16 object-cover rounded-md"
                              loading="lazy"
                           />
                        </TableCell>
                        <TableCell>
                           <div className="flex flex-col max-w-[200px]">
                              <span className="font-medium text-xs sm:text-sm truncate">
                                 {item.title}
                              </span>
                              <span className="text-xs text-muted-foreground lg:hidden truncate">
                                 {item.location}
                              </span>
                           </div>
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-xs sm:text-sm">
                           {item.location}
                        </TableCell>
                        <TableCell className="hidden xl:table-cell">
                           <Badge variant="outline" className="text-xs">
                              {item.category}
                           </Badge>
                        </TableCell>
                        <TableCell className="hidden xl:table-cell text-xs sm:text-sm">
                           {item.date}
                        </TableCell>
                        <TableCell>
                           <Badge variant={item.isActive ? 'default' : 'secondary'} className="text-xs">
                              {item.isActive ? 'Active' : 'Inactive'}
                           </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-1">
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onView?.(item)}
                                 className="h-8 w-8 p-0"
                                 title="View"
                              >
                                 <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onEdit(item)}
                                 className="h-8 w-8 p-0"
                                 title="Edit"
                              >
                                 <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="sm"
                                 onClick={() => onDelete(item)}
                                 className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                                 title="Delete"
                              >
                                 <Trash2 className="h-4 w-4" />
                              </Button>
                           </div>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>

         {/* Mobile Cards */}
         <div className="md:hidden space-y-3">
            {items.map((item) => (
               <div
                  key={item._id}
                  className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 space-y-3 border border-gray-200 dark:border-gray-700"
               >
                  {/* Header with Checkbox and Actions */}
                  <div className="flex items-start justify-between gap-2">
                     <div className="flex items-center gap-3 min-w-0 flex-1">
                        <Checkbox
                           checked={selectedIds.includes(item._id)}
                           onCheckedChange={() => onSelectChange(item._id)}
                           aria-label={`Select ${item.title}`}
                        />
                        <div className="flex items-center gap-2 min-w-0">
                           <ImageIcon className="h-4 w-4 text-gray-600 dark:text-gray-400 flex-shrink-0" />
                           <span className="text-xs font-medium text-gray-600 dark:text-gray-400 truncate">
                              {item.category}
                           </span>
                        </div>
                     </div>
                     <Badge variant={item.isActive ? 'default' : 'secondary'} className="text-xs flex-shrink-0">
                        {item.isActive ? 'Active' : 'Inactive'}
                     </Badge>
                  </div>

                  {/* Image and Title */}
                  <div className="flex gap-3">
                     <img
                        src={item.image}
                        alt={item.title}
                        className="h-20 w-28 object-cover rounded-md flex-shrink-0"
                        loading="lazy"
                     />
                     <div className="flex-1 min-w-0 space-y-1">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white line-clamp-2">
                           {item.title}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                           {item.location}
                        </p>
                     </div>
                  </div>

                  {/* Date */}
                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                     <p className="text-xs text-gray-600 dark:text-gray-400">Date</p>
                     <p className="text-xs font-medium mt-0.5">{item.date}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onView?.(item)}
                        className="flex-1"
                     >
                        <Eye className="h-4 w-4 mr-1.5" />
                        View
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(item)}
                        className="flex-1"
                     >
                        <Edit className="h-4 w-4 mr-1.5" />
                        Edit
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(item)}
                        className="flex-1 text-destructive hover:text-destructive"
                     >
                        <Trash2 className="h-4 w-4 mr-1.5" />
                        Delete
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </>
   );
};

export default GalleryTable;
