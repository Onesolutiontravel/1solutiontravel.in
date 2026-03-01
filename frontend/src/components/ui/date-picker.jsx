import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import { format } from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
   Popover,
   PopoverContent,
   PopoverTrigger,
} from "@/components/ui/popover";

/**
 * DatePicker Component
 * Shadcn/ui based date picker with Calendar and Popover
 * Supports dark/light mode
 */
export function DatePicker({ date, onSelect, placeholder = "Pick a date", className }) {
   return (
      <Popover>
         <PopoverTrigger asChild>
            <Button
               variant={"outline"}
               className={cn(
                  "w-full justify-start text-left font-normal bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-600",
                  !date && "text-gray-500 dark:text-gray-400",
                  className
               )}
            >
               <CalendarIcon className="mr-2 h-4 w-4" />
               {date ? format(date, "PPP") : <span>{placeholder}</span>}
            </Button>
         </PopoverTrigger>
         <PopoverContent
            className="w-auto p-0 bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            align="start"
         >
            <Calendar
               mode="single"
               selected={date}
               onSelect={onSelect}
               initialFocus
               className="rounded-md border-0"
            />
         </PopoverContent>
      </Popover>
   );
}

export default DatePicker;
