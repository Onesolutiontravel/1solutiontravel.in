import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ui/theme-provider";

export function ThemeToggle() {
   const { theme, setTheme } = useTheme();

   const toggleTheme = () => {
      setTheme(theme === "dark" ? "light" : "dark");
   };

   return (
      <button
         onClick={toggleTheme}
         className="relative inline-flex items-center justify-center h-8 w-8 rounded-full transition-all duration-300 focus:outline-none hover:bg-gray-200 dark:hover:bg-neutral-800"
         aria-label="Toggle theme"
      >
         <Sun className="h-[1.3rem] w-[1.3rem] text-gray-800 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0" strokeWidth={2.5} />
         <Moon className="absolute h-[1.3rem] w-[1.3rem] text-gray-200 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100" strokeWidth={2.5} />
      </button>
   );
}
