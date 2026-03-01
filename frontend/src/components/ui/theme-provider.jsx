import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext({
   theme: "system",
   setTheme: () => null,
});

export function ThemeProvider({ children, storageKey = "vite-ui-theme" }) {
   const [theme, setTheme] = useState(() => {
      if (typeof window !== "undefined") {
         const stored = localStorage.getItem(storageKey);
         if (stored === "dark" || stored === "light") return stored;
         // No saved preference — detect from system
         return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
      }
      return "light";
   });

   useEffect(() => {
      const root = window.document.documentElement;
      root.classList.remove("light", "dark");
      root.classList.add(theme);
      localStorage.setItem(storageKey, theme);
   }, [theme, storageKey]);

   const value = {
      theme,
      setTheme,
   };

   return (
      <ThemeContext.Provider value={value}>
         {children}
      </ThemeContext.Provider>
   );
}

export const useTheme = () => {
   const context = useContext(ThemeContext);
   if (context === undefined) {
      throw new Error("useTheme must be used within a ThemeProvider");
   }
   return context;
};
