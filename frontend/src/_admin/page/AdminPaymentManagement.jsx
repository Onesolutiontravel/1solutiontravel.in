import React, { useState, useEffect } from 'react';
import { useAdminGetPaymentSettings, useAdminUpdatePaymentSettings } from '@/hooks';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CloudinaryImageUpload } from '@/components/admin';
import {
   CheckCircle2,
   XCircle,
   Eye,
   Save,
   AlertTriangle,
   QrCode,
   Clock,
   User,
   ExternalLink,
   Loader2,
} from 'lucide-react';
import { format } from 'date-fns';

/**
 * AdminPaymentManagement Component
 * Main page for managing QR code payment settings in admin panel
 */
const AdminPaymentManagement = () => {
   // State management
   const [formData, setFormData] = useState({
      qrCodeUrl: null,
      isEnabled: false,
      upiId: '',
      instructions: '',
      reason: '',
   });
   const [uploadedImages, setUploadedImages] = useState([]);
   const [hasChanges, setHasChanges] = useState(false);

   // Fetch payment settings
   const {
      data: settingsData,
      isLoading: settingsLoading,
      isError: settingsError,
      refetch: refetchSettings,
   } = useAdminGetPaymentSettings({
      onError: (error) => {
         console.error('Error fetching payment settings:', error);
         toast.error('Failed to fetch payment settings');
      },
   });

   // Update payment settings mutation
   const { mutate: updateSettings, isPending: isUpdating } = useAdminUpdatePaymentSettings({
      onSuccess: (data) => {
         toast.success(data?.message || 'Payment settings updated successfully');
         setHasChanges(false);
         setFormData(prev => ({ ...prev, reason: '' })); // Clear reason after successful update
         refetchSettings();
      },
      onError: (error) => {
         console.error('Update error:', error);
         const errorMessage = error?.response?.data?.message || 'Failed to update payment settings';
         toast.error(errorMessage);
      },
   });

   // Initialize form with fetched data
   useEffect(() => {
      if (settingsData?.data) {
         const settings = settingsData.data;
         setFormData({
            qrCodeUrl: settings.qrCodeUrl || null,
            isEnabled: settings.isEnabled || false,
            upiId: settings.upiId || '',
            instructions: settings.instructions || '',
            reason: '',
         });
         setUploadedImages(settings.qrCodeUrl ? [settings.qrCodeUrl] : []);
      }
   }, [settingsData]);

   // Handle form field changes
   const handleChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
      setHasChanges(true);
   };

   // Handle QR code image upload
   const handleImageUpload = (images) => {
      setUploadedImages(images);
      setFormData(prev => ({ ...prev, qrCodeUrl: images[0] || null }));
      setHasChanges(true);
   };

   // Validate form before submission
   const validateForm = () => {
      if (formData.isEnabled && !uploadedImages[0]) {
         toast.error('QR code image is required when payment system is enabled');
         return false;
      }

      // UPI ID basic validation (optional)
      if (formData.upiId && formData.upiId.trim()) {
         const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z]+$/;
         if (!upiPattern.test(formData.upiId.trim())) {
            toast.warning('UPI ID format may be invalid. Typical format: username@bank');
         }
      }

      return true;
   };

   // Handle form submission
   const handleSubmit = (e) => {
      e.preventDefault();

      if (!validateForm()) return;

      const updateData = {
         qrCodeUrl: uploadedImages[0] || null,
         isEnabled: formData.isEnabled,
         upiId: formData.upiId?.trim() || null,
         instructions: formData.instructions?.trim() || null,
         reason: formData.reason?.trim() || 'Settings updated',
      };

      updateSettings(updateData);
   };

   // Handle toggle system
   const handleToggleSystem = (enabled) => {
      if (enabled && !uploadedImages[0]) {
         toast.error('Please upload QR code image before enabling the system');
         return;
      }
      handleChange('isEnabled', enabled);
   };

   // Open public payment page in new tab
   const handleViewPublicPage = () => {
      window.open('/payment', '_blank');
   };

   const paymentSettings = settingsData?.data;
   const changeHistory = paymentSettings?.changeHistory || [];

   return (
      <div className="space-y-6">
         {/* Page Header */}
         <div>
            <h2 className="text-2xl font-bold tracking-tight">Payment Management</h2>
            <p className="text-sm text-muted-foreground mt-1">
               Manage QR code payment settings and track changes
            </p>
         </div>

         {/* Loading State */}
         {settingsLoading && (
            <Card>
               <CardContent className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <span className="ml-3 text-muted-foreground">Loading settings...</span>
               </CardContent>
            </Card>
         )}

         {/* Error State */}
         {settingsError && (
            <Alert variant="destructive">
               <AlertTriangle className="h-4 w-4" />
               <AlertDescription>
                  Failed to load payment settings. Please try again.
               </AlertDescription>
            </Alert>
         )}

         {/* Main Content */}
         {!settingsLoading && !settingsError && (
            <>
               {/* Current Status Card */}
               <Card>
                  <CardHeader>
                     <div className="flex items-center justify-between">
                        <div>
                           <CardTitle className="flex items-center gap-2">
                              <QrCode className="h-5 w-5" />
                              Current Status
                           </CardTitle>
                           <CardDescription className="mt-1">
                              Quick overview of payment system status
                           </CardDescription>
                        </div>
                        <Badge
                           variant={formData.isEnabled ? 'default' : 'secondary'}
                           className="text-xs px-3 py-1"
                        >
                           {formData.isEnabled ? (
                              <>
                                 <CheckCircle2 className="h-3 w-3 mr-1" />
                                 Active
                              </>
                           ) : (
                              <>
                                 <XCircle className="h-3 w-3 mr-1" />
                                 Disabled
                              </>
                           )}
                        </Badge>
                     </div>
                  </CardHeader>
                  <CardContent>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* QR Code Preview */}
                        <div>
                           <Label className="text-sm font-medium mb-2 block">QR Code Preview</Label>
                           {uploadedImages[0] ? (
                              <div className="relative aspect-square max-w-[250px] rounded-lg overflow-hidden border-2 border-gray-200 dark:border-gray-700 bg-white">
                                 <img
                                    src={uploadedImages[0]}
                                    alt="Payment QR Code"
                                    className="w-full h-full object-contain p-2"
                                 />
                              </div>
                           ) : (
                              <div className="aspect-square max-w-[250px] rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                                 <div className="text-center p-4">
                                    <QrCode className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                                    <p className="text-sm text-muted-foreground">No QR code uploaded</p>
                                 </div>
                              </div>
                           )}
                        </div>

                        {/* Payment Details */}
                        <div className="space-y-4">
                           <div>
                              <Label className="text-sm font-medium text-muted-foreground">System Status</Label>
                              <p className="text-base font-medium mt-1">
                                 {formData.isEnabled ? (
                                    <span className="text-green-600 dark:text-green-400">Enabled</span>
                                 ) : (
                                    <span className="text-gray-600 dark:text-gray-400">Disabled</span>
                                 )}
                              </p>
                           </div>

                           {formData.upiId && (
                              <div>
                                 <Label className="text-sm font-medium text-muted-foreground">UPI ID</Label>
                                 <p className="text-base font-medium mt-1 font-mono">{formData.upiId}</p>
                              </div>
                           )}

                           {formData.instructions && (
                              <div>
                                 <Label className="text-sm font-medium text-muted-foreground">Instructions</Label>
                                 <p className="text-sm mt-1 text-muted-foreground line-clamp-3">
                                    {formData.instructions}
                                 </p>
                              </div>
                           )}

                           {/* Quick Actions */}
                           <div className="pt-2 flex gap-2">
                              <Button
                                 variant="outline"
                                 size="sm"
                                 onClick={handleViewPublicPage}
                                 disabled={!formData.isEnabled || !uploadedImages[0]}
                              >
                                 <Eye className="h-4 w-4 mr-1" />
                                 View Public Page
                                 <ExternalLink className="h-3 w-3 ml-1" />
                              </Button>
                           </div>
                        </div>
                     </div>
                  </CardContent>
               </Card>

               {/* Unsaved Changes Warning */}
               {hasChanges && (
                  <Alert>
                     <AlertTriangle className="h-4 w-4" />
                     <AlertDescription>
                        You have unsaved changes. Please save to apply your updates.
                     </AlertDescription>
                  </Alert>
               )}

               {/* Settings Form Card */}
               <Card>
                  <CardHeader>
                     <CardTitle>Payment Settings</CardTitle>
                     <CardDescription>
                        Configure QR code payment system settings
                     </CardDescription>
                  </CardHeader>
                  <CardContent>
                     <form onSubmit={handleSubmit} className="space-y-6">
                        {/* System Enable/Disable Toggle */}
                        <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/50">
                           <div className="space-y-0.5">
                              <Label htmlFor="isEnabled" className="text-base font-medium">
                                 Enable Payment System
                              </Label>
                              <p className="text-sm text-muted-foreground">
                                 Allow customers to view QR code on payment page
                              </p>
                           </div>
                           <Switch
                              id="isEnabled"
                              checked={formData.isEnabled}
                              onCheckedChange={handleToggleSystem}
                              disabled={isUpdating}
                           />
                        </div>

                        <Separator />

                        {/* QR Code Upload */}
                        <div className="space-y-2">
                           <Label className="text-base font-medium">
                              QR Code Image <span className="text-red-500">*</span>
                           </Label>
                           <p className="text-sm text-muted-foreground mb-3">
                              Upload a payment QR code image for customers to scan
                           </p>
                           <CloudinaryImageUpload
                              existingImages={uploadedImages}
                              onUploadComplete={handleImageUpload}
                              maxImages={1}
                              disabled={isUpdating}
                           />
                           {formData.isEnabled && !uploadedImages[0] && (
                              <p className="text-sm text-red-600 dark:text-red-400">
                                 ⚠ QR code is required when system is enabled
                              </p>
                           )}
                        </div>

                        <Separator />

                        {/* UPI ID */}
                        <div className="space-y-2">
                           <Label htmlFor="upiId" className="text-base font-medium">
                              UPI ID (Optional)
                           </Label>
                           <p className="text-sm text-muted-foreground mb-2">
                              Display UPI ID on payment page for manual entry
                           </p>
                           <Input
                              id="upiId"
                              type="text"
                              placeholder="username@bank"
                              value={formData.upiId}
                              onChange={(e) => handleChange('upiId', e.target.value)}
                              disabled={isUpdating}
                              className="font-mono"
                           />
                        </div>

                        {/* Payment Instructions */}
                        <div className="space-y-2">
                           <Label htmlFor="instructions" className="text-base font-medium">
                              Payment Instructions (Optional)
                           </Label>
                           <p className="text-sm text-muted-foreground mb-2">
                              Additional instructions or notes for customers (max 1000 characters)
                           </p>
                           <Textarea
                              id="instructions"
                              placeholder="Enter payment instructions here..."
                              value={formData.instructions}
                              onChange={(e) => handleChange('instructions', e.target.value)}
                              disabled={isUpdating}
                              rows={4}
                              maxLength={1000}
                              className="resize-none"
                           />
                           <p className="text-xs text-muted-foreground text-right">
                              {formData.instructions?.length || 0} / 1000
                           </p>
                        </div>

                        {/* Reason for Change */}
                        {hasChanges && (
                           <div className="space-y-2">
                              <Label htmlFor="reason" className="text-base font-medium">
                                 Reason for Change (Optional)
                              </Label>
                              <p className="text-sm text-muted-foreground mb-2">
                                 Document why you're making this change (max 500 characters)
                              </p>
                              <Input
                                 id="reason"
                                 type="text"
                                 placeholder="e.g., Updated bank account, Changed QR design..."
                                 value={formData.reason}
                                 onChange={(e) => handleChange('reason', e.target.value)}
                                 disabled={isUpdating}
                                 maxLength={500}
                              />
                           </div>
                        )}

                        {/* Submit Button */}
                        <div className="flex justify-end gap-3 pt-4">
                           <Button
                              type="button"
                              variant="outline"
                              onClick={() => {
                                 refetchSettings();
                                 setHasChanges(false);
                              }}
                              disabled={isUpdating || !hasChanges}
                           >
                              Cancel
                           </Button>
                           <Button
                              type="submit"
                              disabled={isUpdating || !hasChanges}
                           >
                              {isUpdating ? (
                                 <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Saving...
                                 </>
                              ) : (
                                 <>
                                    <Save className="h-4 w-4 mr-2" />
                                    Save Changes
                                 </>
                              )}
                           </Button>
                        </div>
                     </form>
                  </CardContent>
               </Card>

               {/* Change History Card */}
               {changeHistory.length > 0 && (
                  <Card>
                     <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                           <Clock className="h-5 w-5" />
                           Change History
                        </CardTitle>
                        <CardDescription>
                           Last {Math.min(changeHistory.length, 10)} QR code updates
                        </CardDescription>
                     </CardHeader>
                     <CardContent>
                        <div className="space-y-4">
                           {changeHistory.map((entry, index) => (
                              <div
                                 key={index}
                                 className="flex gap-4 p-4 rounded-lg border bg-muted/30 hover:bg-muted/50 transition-colors"
                              >
                                 {/* Previous QR Code Preview */}
                                 {entry.previousQrCodeUrl && (
                                    <div className="flex-shrink-0">
                                       <img
                                          src={entry.previousQrCodeUrl}
                                          alt="Previous QR"
                                          className="w-16 h-16 object-contain rounded border bg-white p-1"
                                       />
                                    </div>
                                 )}

                                 {/* Change Details */}
                                 <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2 mb-1">
                                       <div className="flex items-center gap-2">
                                          <User className="h-4 w-4 text-muted-foreground" />
                                          <span className="text-sm font-medium">{entry.changedBy}</span>
                                       </div>
                                       <span className="text-xs text-muted-foreground whitespace-nowrap">
                                          {format(new Date(entry.changedAt), 'PPp')}
                                       </span>
                                    </div>
                                    {entry.reason && (
                                       <p className="text-sm text-muted-foreground mt-1">
                                          {entry.reason}
                                       </p>
                                    )}
                                 </div>
                              </div>
                           ))}
                        </div>
                     </CardContent>
                  </Card>
               )}

               {/* No History Message */}
               {changeHistory.length === 0 && (
                  <Card>
                     <CardContent className="py-12 text-center">
                        <Clock className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
                        <p className="text-muted-foreground">No change history yet</p>
                        <p className="text-sm text-muted-foreground/70 mt-1">
                           QR code updates will be tracked here
                        </p>
                     </CardContent>
                  </Card>
               )}
            </>
         )}
      </div>
   );
};

export default AdminPaymentManagement;
