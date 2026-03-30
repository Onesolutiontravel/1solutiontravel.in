import React from 'react';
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
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { ExportButton } from '@/components/admin';

/**
 * PackageTable Component
 * Displays packages using shadcn/ui table
 * Fully responsive and scalable for all devices
 */
const PackageTable = ({
   packages,
   onEdit,
   onView,
   onDelete,
   selectedIds = [],
   onSelectChange,
   onSelectAll,
   isAllSelected = false
}) => {
   // Export columns configuration
   const exportColumns = [
      { header: 'Package ID', key: 'packageId', width: 15, accessor: (row) => row._id?.slice(-6) || 'N/A' },
      { header: 'Sequence', key: 'sequence', width: 12, accessor: (row) => row.sequence ?? 'N/A' },
      { header: 'Title', key: 'title', width: 30, accessor: (row) => row.title || 'Untitled' },
      { header: 'Category', key: 'category', width: 20, accessor: (row) => row.category || 'Uncategorized' },
      { header: 'Duration', key: 'duration', width: 12, accessor: (row) => row.duration || 'N/A' },
      { header: 'Starting Price', key: 'startingPrice', width: 15, accessor: (row) => row.startingPrice ? `₹${row.startingPrice}` : 'N/A' },
      { header: 'Description', key: 'description', width: 40, accessor: (row) => row.description || 'N/A' },
      { header: 'Inclusions', key: 'inclusions', width: 30, accessor: (row) => row.inclusions?.join('; ') || 'N/A' },
      { header: 'Exclusions', key: 'exclusions', width: 30, accessor: (row) => row.exclusions?.join('; ') || 'N/A' },
      { header: 'Created At', key: 'createdAt', width: 18 },
   ];

   return (
      <div className="w-full">
         {/* Header with Download Button */}
         <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-muted-foreground">
               {packages.length} {packages.length === 1 ? 'package' : 'packages'} found
            </div>
            <ExportButton
               data={packages}
               columns={exportColumns}
               filename="packages"
               sheetName="Packages"
               successMessage="Packages exported as {format} successfully"
            />
         </div>
         {/* Desktop Table View - Hidden on mobile */}
         <div className="hidden md:block rounded-md border">
            <Table>
               <TableHeader>
                  <TableRow>
                     <TableHead className="w-12">
                        <Checkbox
                           checked={isAllSelected}
                           onCheckedChange={onSelectAll}
                           aria-label="Select all packages"
                        />
                     </TableHead>
                     <TableHead className="w-24">Sequence</TableHead>
                     <TableHead className="w-[250px]">Package</TableHead>
                     <TableHead>Category</TableHead>
                     <TableHead>Duration</TableHead>
                     <TableHead>Price</TableHead>
                     <TableHead className="hidden lg:table-cell">Created</TableHead>
                     <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
               </TableHeader>
               <TableBody>
                  {packages.map((pkg) => (
                     <TableRow key={pkg._id}>
                        <TableCell>
                           <Checkbox
                              checked={selectedIds.includes(pkg._id)}
                              onCheckedChange={() => onSelectChange?.(pkg._id)}
                              aria-label={`Select ${pkg.title}`}
                           />
                        </TableCell>
                        <TableCell>
                           <Badge variant="outline">#{pkg.sequence ?? 'N/A'}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                           <div className="flex items-center gap-3">
                              <div className="min-w-0">
                                 <div className="font-medium truncate">{pkg.title || 'Untitled'}</div>
                                 <div className="text-xs text-muted-foreground">ID: {pkg._id?.slice(-6)}</div>
                              </div>
                           </div>
                        </TableCell>
                        <TableCell>
                           <Badge variant="secondary">{pkg.category || 'Uncategorized'}</Badge>
                        </TableCell>
                        <TableCell>{pkg.duration || 'N/A'}</TableCell>
                        <TableCell className="font-medium">
                           {pkg.startingPrice ? `₹${pkg.startingPrice.toLocaleString()}` : 'N/A'}
                        </TableCell>
                        <TableCell className="hidden lg:table-cell text-muted-foreground">
                           {pkg.createdAt ? new Date(pkg.createdAt).toLocaleDateString('en-IN') : 'N/A'}
                        </TableCell>
                        <TableCell className="text-right">
                           <div className="flex items-center justify-end gap-1">
                              <Button
                                 variant="ghost"
                                 size="icon"
                                 className="h-8 w-8"
                                 onClick={() => onView?.(pkg)}
                                 title="View package"
                              >
                                 <Eye className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="icon"
                                 className="h-8 w-8"
                                 onClick={() => onEdit(pkg)}
                                 title="Edit package"
                              >
                                 <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                 variant="ghost"
                                 size="icon"
                                 className="h-8 w-8 text-destructive hover:text-destructive"
                                 onClick={() => onDelete?.(pkg)}
                                 title="Delete package"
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

         {/* Mobile Card View - Hidden on desktop */}
         <div className="md:hidden space-y-4">
            {packages.map((pkg) => (
               <div
                  key={pkg._id}
                  className="rounded-lg border bg-card p-4 shadow-sm hover:shadow-md transition-shadow"
               >
                  {/* Package Header */}
                  <div className="flex items-start gap-3 mb-3">
                     <Checkbox
                        checked={selectedIds.includes(pkg._id)}
                        onCheckedChange={() => onSelectChange?.(pkg._id)}
                        aria-label={`Select ${pkg.title}`}
                        className="mt-1"
                     />
                     <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base truncate">{pkg.title || 'Untitled'}</h3>
                        <p className="text-xs text-muted-foreground">ID: {pkg._id?.slice(-6)}</p>
                     </div>
                  </div>

                  {/* Package Details */}
                  <div className="space-y-2 mb-3">
                     <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Category</span>
                        <Badge variant="secondary" className="text-xs">{pkg.category || 'Uncategorized'}</Badge>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Sequence</span>
                        <span className="text-sm font-medium">#{pkg.sequence ?? 'N/A'}</span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Duration</span>
                        <span className="text-sm font-medium">{pkg.duration || 'N/A'}</span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Price</span>
                        <span className="text-sm font-semibold">
                           {pkg.startingPrice ? `₹${pkg.startingPrice.toLocaleString()}` : 'N/A'}
                        </span>
                     </div>
                     <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Created</span>
                        <span className="text-sm">
                           {pkg.createdAt ? new Date(pkg.createdAt).toLocaleDateString('en-IN') : 'N/A'}
                        </span>
                     </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 pt-3 border-t">
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => onView?.(pkg)}
                     >
                        <Eye className="h-4 w-4 mr-1.5" />
                        View
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        onClick={() => onEdit(pkg)}
                     >
                        <Pencil className="h-4 w-4 mr-1.5" />
                        Edit
                     </Button>
                     <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-destructive hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => onDelete?.(pkg)}
                     >
                        <Trash2 className="h-4 w-4 mr-1.5" />
                        Delete
                     </Button>
                  </div>
               </div>
            ))}
         </div>
      </div>
   );
};

export default PackageTable;
