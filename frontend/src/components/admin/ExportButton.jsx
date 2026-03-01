import React, { useState, useCallback, useMemo } from 'react';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
   DropdownMenu,
   DropdownMenuContent,
   DropdownMenuItem,
   DropdownMenuTrigger,
   DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Download, FileSpreadsheet, FileText, Loader2 } from 'lucide-react';

/**
 * ExportButton - A reusable, scalable component for exporting data to Excel/CSV
 * 
 * @param {Object} props
 * @param {Array} props.data - Array of objects to export
 * @param {Array} props.columns - Column configuration array
 *   Each column: { header: string, key: string, width?: number, accessor?: (row) => value }
 * @param {string} props.filename - Base filename (without extension, date will be appended)
 * @param {string} props.sheetName - Excel sheet name (default: 'Data')
 * @param {boolean} props.disabled - Disable the button
 * @param {string} props.variant - Button variant (default: 'outline')
 * @param {string} props.size - Button size (default: 'sm')
 * @param {boolean} props.showLabel - Show "Export" label (default: true)
 * @param {string} props.emptyMessage - Custom message when no data (default: 'No data to export')
 * @param {string} props.successMessage - Custom success message template (use {format} for file format)
 * @param {Object} props.headerStyle - Custom header styles for Excel
 * @param {Function} props.onExportStart - Callback when export starts
 * @param {Function} props.onExportComplete - Callback when export completes
 * @param {Function} props.onExportError - Callback when export fails
 */
const ExportButton = ({
   data = [],
   columns = [],
   filename = 'export',
   sheetName = 'Data',
   disabled = false,
   variant = 'outline',
   size = 'sm',
   showLabel = true,
   emptyMessage = 'No data to export',
   successMessage = 'Data exported as {format} successfully',
   headerStyle = {
      fontColor: 'FFFFFFFF',
      bgColor: 'FF4F46E5',
      bold: true,
   },
   onExportStart,
   onExportComplete,
   onExportError,
}) => {
   const [isExporting, setIsExporting] = useState(false);
   const [exportType, setExportType] = useState(null);

   // Memoize the formatted filename with date
   const getFilename = useCallback((extension) => {
      const dateStr = format(new Date(), 'yyyy-MM-dd');
      return `${filename}-${dateStr}.${extension}`;
   }, [filename]);

   // Format cell value for export
   const formatCellValue = useCallback((value, column, row) => {
      // If column has custom accessor, use it
      if (column.accessor && typeof column.accessor === 'function') {
         return column.accessor(row);
      }

      // Handle nested keys (e.g., 'user.name')
      if (column.key.includes('.')) {
         const keys = column.key.split('.');
         let result = row;
         for (const key of keys) {
            result = result?.[key];
         }
         return result ?? 'N/A';
      }

      // Format dates if value looks like a date
      if (value && typeof value === 'string' && !isNaN(Date.parse(value))) {
         try {
            const date = new Date(value);
            // Only format if it's a valid date
            if (!isNaN(date.getTime())) {
               return format(date, 'MMM dd, yyyy HH:mm');
            }
         } catch {
            // Return original value if date parsing fails
         }
      }

      return value ?? 'N/A';
   }, []);

   // CSV Export Handler
   const handleExportCSV = useCallback(async () => {
      if (data.length === 0) {
         toast.warning(emptyMessage);
         return;
      }

      setIsExporting(true);
      setExportType('csv');
      onExportStart?.('csv');

      try {
         // Build CSV header
         const headers = columns.map(col => `"${col.header}"`).join(',');

         // Build CSV rows
         const rows = data.map(row =>
            columns.map(col => {
               const value = formatCellValue(row[col.key], col, row);
               // Escape quotes and wrap in quotes
               const escaped = String(value).replace(/"/g, '""');
               return `"${escaped}"`;
            }).join(',')
         );

         const csv = [headers, ...rows].join('\n');

         // Create and download file
         const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' }); // BOM for Excel compatibility
         const url = window.URL.createObjectURL(blob);
         const link = document.createElement('a');
         link.href = url;
         link.download = getFilename('csv');
         document.body.appendChild(link);
         link.click();
         document.body.removeChild(link);
         window.URL.revokeObjectURL(url);

         toast.success(successMessage.replace('{format}', 'CSV'));
         onExportComplete?.('csv');
      } catch (error) {
         console.error('CSV Export error:', error);
         toast.error('Failed to export as CSV');
         onExportError?.(error, 'csv');
      } finally {
         setIsExporting(false);
         setExportType(null);
      }
   }, [data, columns, emptyMessage, formatCellValue, getFilename, successMessage, onExportStart, onExportComplete, onExportError]);

   // Excel XLSX Export Handler
   const handleExportXLSX = useCallback(async () => {
      if (data.length === 0) {
         toast.warning(emptyMessage);
         return;
      }

      setIsExporting(true);
      setExportType('xlsx');
      onExportStart?.('xlsx');

      try {
         // Dynamically import ExcelJS for code splitting
         const ExcelJS = (await import('exceljs')).default;

         const workbook = new ExcelJS.Workbook();
         workbook.creator = 'Admin Panel';
         workbook.created = new Date();

         const worksheet = workbook.addWorksheet(sheetName);

         // Configure columns with headers and widths
         worksheet.columns = columns.map(col => ({
            header: col.header,
            key: col.key,
            width: col.width || 18,
         }));

         // Style header row
         const headerRow = worksheet.getRow(1);
         headerRow.font = {
            bold: headerStyle.bold !== false,
            color: { argb: headerStyle.fontColor || 'FFFFFFFF' }
         };
         headerRow.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: headerStyle.bgColor || 'FF4F46E5' }
         };
         headerRow.alignment = { horizontal: 'center', vertical: 'center' };
         headerRow.height = 25;

         // Add data rows
         data.forEach((row, index) => {
            const rowData = {};
            columns.forEach(col => {
               rowData[col.key] = formatCellValue(row[col.key], col, row);
            });
            const excelRow = worksheet.addRow(rowData);

            // Alternate row colors for better readability
            if (index % 2 === 1) {
               excelRow.fill = {
                  type: 'pattern',
                  pattern: 'solid',
                  fgColor: { argb: 'FFF9FAFB' }
               };
            }
         });

         // Add borders to all cells
         worksheet.eachRow((row, rowNumber) => {
            row.eachCell((cell) => {
               cell.border = {
                  top: { style: 'thin', color: { argb: 'FFE5E7EB' } },
                  left: { style: 'thin', color: { argb: 'FFE5E7EB' } },
                  bottom: { style: 'thin', color: { argb: 'FFE5E7EB' } },
                  right: { style: 'thin', color: { argb: 'FFE5E7EB' } },
               };
            });
         });

         // Auto-filter for header row
         worksheet.autoFilter = {
            from: { row: 1, column: 1 },
            to: { row: 1, column: columns.length }
         };

         // Freeze header row
         worksheet.views = [{ state: 'frozen', ySplit: 1 }];

         // Generate and download
         const buffer = await workbook.xlsx.writeBuffer();
         const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
         });
         const url = window.URL.createObjectURL(blob);
         const link = document.createElement('a');
         link.href = url;
         link.download = getFilename('xlsx');
         document.body.appendChild(link);
         link.click();
         document.body.removeChild(link);
         window.URL.revokeObjectURL(url);

         toast.success(successMessage.replace('{format}', 'Excel'));
         onExportComplete?.('xlsx');
      } catch (error) {
         console.error('Excel Export error:', error);
         toast.error('Failed to export as Excel');
         onExportError?.(error, 'xlsx');
      } finally {
         setIsExporting(false);
         setExportType(null);
      }
   }, [data, columns, sheetName, emptyMessage, headerStyle, formatCellValue, getFilename, successMessage, onExportStart, onExportComplete, onExportError]);

   // Memoize disabled state
   const isButtonDisabled = useMemo(() => {
      return disabled || data.length === 0 || isExporting;
   }, [disabled, data.length, isExporting]);

   return (
      <DropdownMenu>
         <DropdownMenuTrigger asChild>
            <Button
               variant={variant}
               size={size}
               disabled={isButtonDisabled}
               className="relative"
            >
               {isExporting ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
               ) : (
                  <Download className="h-4 w-4 mr-2" />
               )}
               {showLabel && (
                  <span className="hidden sm:inline">
                     {isExporting ? 'Exporting...' : 'Export'}
                  </span>
               )}
            </Button>
         </DropdownMenuTrigger>
         <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem
               onClick={handleExportXLSX}
               disabled={isExporting}
               className="cursor-pointer"
            >
               {exportType === 'xlsx' ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
               ) : (
                  <FileSpreadsheet className="h-4 w-4 mr-2 text-green-600" />
               )}
               <span>Download as Excel</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
               onClick={handleExportCSV}
               disabled={isExporting}
               className="cursor-pointer"
            >
               {exportType === 'csv' ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
               ) : (
                  <FileText className="h-4 w-4 mr-2 text-blue-600" />
               )}
               <span>Download as CSV</span>
            </DropdownMenuItem>
         </DropdownMenuContent>
      </DropdownMenu>
   );
};

export default ExportButton;
