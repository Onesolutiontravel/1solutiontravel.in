import React, { useState, useEffect } from 'react';
import {
   Dialog,
   DialogContent,
   DialogDescription,
   DialogFooter,
   DialogHeader,
   DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { CalendarIcon, Loader2, User, Plane, Train, Bus, Car, Hotel } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAdminUpdatePackageRequest, useAdminUpdatePackageRequestStatus } from '@/hooks';
import { toast } from 'sonner';

/**
 * EditPackageRequestDialog Component
 * Dialog for editing package request details
 */
const EditPackageRequestDialog = ({ open, onClose, request, onSuccess }) => {
   const [activeTab, setActiveTab] = useState('basic');
   const [formData, setFormData] = useState({
      name: '',
      email: '',
      phone: '',
      travelDate: null,
      passengers: { adults: 1, children: 0, seniors: 0 },
      status: 'pending',
      totalEstimatedPrice: '',
      adminNotes: '',
   });

   // Update package request mutation
   const { mutate: updateRequest, isPending: isUpdating } = useAdminUpdatePackageRequest({
      onSuccess: (data) => {
         toast.success(data?.message || 'Package request updated successfully');
         onSuccess?.();
         onClose();
      },
      onError: (error) => {
         toast.error(error?.response?.data?.message || 'Failed to update package request');
      },
   });

   // Update status mutation
   const { mutate: updateStatus, isPending: isUpdatingStatus } = useAdminUpdatePackageRequestStatus({
      onSuccess: (data) => {
         toast.success(data?.message || 'Status updated successfully');
         onSuccess?.();
         onClose();
      },
      onError: (error) => {
         toast.error(error?.response?.data?.message || 'Failed to update status');
      },
   });

   // Initialize form data when request changes
   useEffect(() => {
      if (request) {
         setFormData({
            name: request.name || '',
            email: request.email || '',
            phone: request.phone || '',
            travelDate: request.travelDate ? new Date(request.travelDate) : null,
            passengers: {
               adults: request.passengers?.adults || 1,
               children: request.passengers?.children || 0,
               seniors: request.passengers?.seniors || 0,
            },
            status: request.status || 'pending',
            totalEstimatedPrice: request.totalEstimatedPrice || '',
            adminNotes: request.adminNotes || '',
         });
      }
   }, [request]);

   const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
   };

   const handlePassengerChange = (type, value) => {
      const numValue = parseInt(value) || 0;
      setFormData(prev => ({
         ...prev,
         passengers: {
            ...prev.passengers,
            [type]: numValue >= 0 ? numValue : 0,
         },
      }));
   };

   const handleSubmit = () => {
      // Validate required fields
      if (!formData.name || !formData.email || !formData.phone) {
         toast.error('Please fill in all required fields');
         return;
      }

      if (formData.passengers.adults < 1) {
         toast.error('At least 1 adult traveler is required');
         return;
      }

      // Update request
      updateRequest({
         requestId: request._id,
         updateData: {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            travelDate: formData.travelDate,
            passengers: formData.passengers,
            totalEstimatedPrice: formData.totalEstimatedPrice ? parseFloat(formData.totalEstimatedPrice) : null,
            adminNotes: formData.adminNotes,
         },
      });
   };

   const handleStatusUpdate = (newStatus) => {
      updateStatus({
         requestId: request._id,
         statusData: { status: newStatus },
      });
   };

   if (!request) return null;

   const isProcessing = isUpdating || isUpdatingStatus;

   return (
      <Dialog open={open} onOpenChange={onClose}>
         <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
               <DialogTitle>Edit Package Request</DialogTitle>
               <DialogDescription>
                  Booking Reference: <span className="font-mono font-semibold">{request.bookingReference}</span>
               </DialogDescription>
            </DialogHeader>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
               <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">
                     <User className="h-4 w-4 mr-2" />
                     Basic Info
                  </TabsTrigger>
                  <TabsTrigger value="bookings">
                     <Plane className="h-4 w-4 mr-2" />
                     Bookings
                  </TabsTrigger>
                  <TabsTrigger value="admin">
                     Admin Details
                  </TabsTrigger>
               </TabsList>

               {/* Basic Information Tab */}
               <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     {/* Customer Name */}
                     <div className="space-y-2">
                        <Label htmlFor="name">Customer Name *</Label>
                        <Input
                           id="name"
                           value={formData.name}
                           onChange={(e) => handleInputChange('name', e.target.value)}
                        />
                     </div>

                     {/* Email */}
                     <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                           id="email"
                           type="email"
                           value={formData.email}
                           onChange={(e) => handleInputChange('email', e.target.value)}
                        />
                     </div>

                     {/* Phone */}
                     <div className="space-y-2">
                        <Label htmlFor="phone">Phone *</Label>
                        <Input
                           id="phone"
                           value={formData.phone}
                           onChange={(e) => handleInputChange('phone', e.target.value)}
                        />
                     </div>

                     {/* Package */}
                     <div className="space-y-2">
                        <Label htmlFor="package">Package</Label>
                        <Input
                           id="package"
                           value={request.packageTitle || 'N/A'}
                           disabled
                           className="bg-muted"
                        />
                     </div>

                     {/* Travel Date */}
                     <div className="space-y-2">
                        <Label>Travel Date *</Label>
                        <Popover>
                           <PopoverTrigger asChild>
                              <Button
                                 variant="outline"
                                 className={cn(
                                    'w-full justify-start text-left font-normal',
                                    !formData.travelDate && 'text-muted-foreground'
                                 )}
                              >
                                 <CalendarIcon className="mr-2 h-4 w-4" />
                                 {formData.travelDate ? format(formData.travelDate, 'PPP') : 'Select date'}
                              </Button>
                           </PopoverTrigger>
                           <PopoverContent className="w-auto p-0 z-[100000]" align="start">
                              <Calendar
                                 mode="single"
                                 selected={formData.travelDate}
                                 onSelect={(date) => handleInputChange('travelDate', date)}
                                 disabled={(date) => date < new Date()}
                              />
                           </PopoverContent>
                        </Popover>
                     </div>

                     {/* Status */}
                     <div className="space-y-2">
                        <Label htmlFor="status">Status *</Label>
                        <Select value={formData.status} onValueChange={handleStatusUpdate}>
                           <SelectTrigger>
                              <SelectValue />
                           </SelectTrigger>
                           <SelectContent className="z-[100000]">
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="contacted">Contacted</SelectItem>
                              <SelectItem value="confirmed">Confirmed</SelectItem>
                              <SelectItem value="cancelled">Cancelled</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                           </SelectContent>
                        </Select>
                     </div>
                  </div>

                  <Separator />

                  {/* Passengers */}
                  <div className="space-y-3">
                     <Label className="text-base font-semibold">Travelers</Label>
                     <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                           <Label htmlFor="adults">Adults *</Label>
                           <Input
                              id="adults"
                              type="number"
                              min="1"
                              value={formData.passengers.adults}
                              onChange={(e) => handlePassengerChange('adults', e.target.value)}
                           />
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="children">Children</Label>
                           <Input
                              id="children"
                              type="number"
                              min="0"
                              value={formData.passengers.children}
                              onChange={(e) => handlePassengerChange('children', e.target.value)}
                           />
                        </div>
                        <div className="space-y-2">
                           <Label htmlFor="seniors">Seniors</Label>
                           <Input
                              id="seniors"
                              type="number"
                              min="0"
                              value={formData.passengers.seniors}
                              onChange={(e) => handlePassengerChange('seniors', e.target.value)}
                           />
                        </div>
                     </div>
                     <p className="text-sm text-muted-foreground">
                        Total Travelers: {formData.passengers.adults + formData.passengers.children + formData.passengers.seniors}
                     </p>
                  </div>
               </TabsContent>

               {/* Bookings Tab */}
               <TabsContent value="bookings" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     {/* Flight Booking */}
                     <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <Plane className="h-4 w-4 text-muted-foreground" />
                           <Label>Flight Booking</Label>
                        </div>
                        <Input
                           value={request.flightBookingId ? 'Linked' : 'Not Linked'}
                           disabled
                           className="bg-muted"
                        />
                     </div>

                     {/* Train Booking */}
                     <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <Train className="h-4 w-4 text-muted-foreground" />
                           <Label>Train Booking</Label>
                        </div>
                        <Input
                           value={request.trainBookingId ? 'Linked' : 'Not Linked'}
                           disabled
                           className="bg-muted"
                        />
                     </div>

                     {/* Bus Booking */}
                     <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <Bus className="h-4 w-4 text-muted-foreground" />
                           <Label>Bus Booking</Label>
                        </div>
                        <Input
                           value={request.busBookingId ? 'Linked' : 'Not Linked'}
                           disabled
                           className="bg-muted"
                        />
                     </div>

                     {/* Car Booking */}
                     <div className="space-y-2">
                        <div className="flex items-center gap-2">
                           <Car className="h-4 w-4 text-muted-foreground" />
                           <Label>Car Booking</Label>
                        </div>
                        <Input
                           value={request.carBookingId ? 'Linked' : 'Not Linked'}
                           disabled
                           className="bg-muted"
                        />
                     </div>

                     {/* Hotel Booking */}
                     <div className="space-y-2 col-span-2">
                        <div className="flex items-center gap-2">
                           <Hotel className="h-4 w-4 text-muted-foreground" />
                           <Label>Hotel Booking</Label>
                        </div>
                        <Input
                           value={request.hotelBookingId ? 'Linked' : 'Not Linked'}
                           disabled
                           className="bg-muted"
                        />
                     </div>
                  </div>

                  <div className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                     Note: Linked bookings can be viewed and edited from their respective booking management sections.
                  </div>
               </TabsContent>

               {/* Admin Details Tab */}
               <TabsContent value="admin" className="space-y-4">
                  {/* Total Estimated Price */}
                  <div className="space-y-2">
                     <Label htmlFor="price">Total Estimated Price (₹)</Label>
                     <Input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Enter estimated price"
                        value={formData.totalEstimatedPrice}
                        onChange={(e) => handleInputChange('totalEstimatedPrice', e.target.value)}
                     />
                  </div>

                  {/* Admin Notes */}
                  <div className="space-y-2">
                     <Label htmlFor="notes">Admin Notes</Label>
                     <Textarea
                        id="notes"
                        placeholder="Add internal notes about this request..."
                        rows={6}
                        value={formData.adminNotes}
                        onChange={(e) => handleInputChange('adminNotes', e.target.value)}
                     />
                  </div>

                  {/* Metadata */}
                  <Separator />
                  <div className="space-y-2 text-sm">
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Created:</span>
                        <span className="font-medium">{format(new Date(request.createdAt), 'PPpp')}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-muted-foreground">Last Updated:</span>
                        <span className="font-medium">{format(new Date(request.updatedAt), 'PPpp')}</span>
                     </div>
                  </div>
               </TabsContent>
            </Tabs>

            <DialogFooter>
               <Button variant="outline" onClick={onClose} disabled={isProcessing}>
                  Cancel
               </Button>
               <Button onClick={handleSubmit} disabled={isProcessing}>
                  {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Save Changes
               </Button>
            </DialogFooter>
         </DialogContent>
      </Dialog>
   );
};

export default EditPackageRequestDialog;
