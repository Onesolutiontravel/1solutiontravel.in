import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Loader2, X, ChevronRight } from "lucide-react";
import { usePackages } from "@/hooks";
import { PACKAGE_CATEGORIES } from "@/constants/mockPackages";
import {
   Select,
   SelectContent,
   SelectItem,
   SelectTrigger,
   SelectValue,
} from "@/components/ui/select";

/**
 * Optimize Cloudinary image URLs for dropdown thumbnails
 * Injects quality and format transformations for faster loading
 */
const optimizeCloudinaryImage = (url, width = 300) => {
   if (!url || typeof url !== "string") return url;

   // Check if it's a Cloudinary URL
   if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
      // Insert transformation parameters after /upload/
      return url.replace(
         "/upload/",
         `/upload/q_auto:eco,f_auto,w_${width}/`
      );
   }

   return url;
};

/**
 * Inline search dropdown for the Hero section.
 * Replaces the old SearchDialog (modal) with a dropdown that appears
 * directly below the search bar, overlapping content beneath it.
 */
export default function SearchDropdown() {
   const [open, setOpen] = useState(false);
   const [searchQuery, setSearchQuery] = useState("");
   const [debouncedSearch, setDebouncedSearch] = useState("");
   const [selectedCategory, setSelectedCategory] = useState("All");
   const inputRef = useRef(null);
   const containerRef = useRef(null);
   const navigate = useNavigate();

   const resetSearchState = useCallback(() => {
      setSearchQuery("");
      setDebouncedSearch("");
   }, []);

   const closeDropdown = useCallback(() => {
      setOpen(false);
      resetSearchState();
   }, [resetSearchState]);

   // Handle category change and navigation
   const handleCategoryChange = (category) => {
      setSelectedCategory(category);
      if (category && category !== "All") {
         navigate(`/packages?category=${category}`);
      } else {
         navigate("/packages");
      }
   };

   // ── Close dropdown on outside click ──
   useEffect(() => {
      if (!open) return;
      const handleClickOutside = (e) => {
         if (containerRef.current && !containerRef.current.contains(e.target)) {
            closeDropdown();
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, [open, closeDropdown]);

   // ── Close on Escape key ──
   useEffect(() => {
      if (!open) return;
      const handleEsc = (e) => {
         if (e.key === "Escape") {
            closeDropdown();
            inputRef.current?.blur();
         }
      };
      document.addEventListener("keydown", handleEsc);
      return () => document.removeEventListener("keydown", handleEsc);
   }, [open, closeDropdown]);

   // ── Debounce search (400ms) ──
   useEffect(() => {
      const timer = setTimeout(() => {
         setDebouncedSearch(searchQuery);
      }, 400);
      return () => clearTimeout(timer);
   }, [searchQuery]);

   // ── Query params — limit=8 to share cache with IndiaTourPackages ──
   const queryParams = useMemo(() => {
      const params = {
         limit: 8,
         page: 1,
         sortBy: "createdAt",
         sortOrder: "desc",
      };
      if (debouncedSearch.trim()) {
         params.search = debouncedSearch.trim();
      }
      return params;
   }, [debouncedSearch]);

   // Only fetch when dropdown is open
   const { data, isLoading, isFetching } = usePackages(queryParams, { enabled: open });
   const searchResults = (data?.data?.packages || []).slice(0, 6);
   const totalPackages =
      data?.data?.pagination?.totalPackages ??
      data?.data?.pagination?.deliveredCount ??
      searchResults.length;
   const hasExactTotal = Number.isInteger(data?.data?.pagination?.totalPackages);
   const isSearching = searchQuery !== debouncedSearch;

   // ── Navigate to package detail ──
   const handlePackageClick = useCallback(
      (pkgId) => {
         closeDropdown();
         navigate(`/packages/${pkgId}`);
      },
      [navigate, closeDropdown]
   );

   // ── Navigate to packages page with search ──
   const handleViewAll = useCallback(() => {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const qs = params.toString();
      closeDropdown();
      navigate(`/packages${qs ? `?${qs}` : ""}`);
   }, [searchQuery, navigate, closeDropdown]);

   // ── Enter → view all ──
   const handleKeyDown = (e) => {
      if (e.key === "Enter") {
         e.preventDefault();
         handleViewAll();
      }
   };

   // ── Open dropdown on focus / click ──
   const handleInputFocus = () => setOpen(true);

   return (
      <div ref={containerRef} className="relative w-full">
         {/* ═══════ DESKTOP SEARCH BAR ═══════ */}
         <div
            className="hidden lg:flex w-full rounded-full shadow-2xl bg-gradient-to-r from-green-950/40 via-black/35 to-green-950/40 backdrop-blur-xl backdrop-saturate-150 border border-green-700/40 items-center transition-all duration-300 group"
            style={open ? { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderBottomColor: 'transparent' } : undefined}
         >
            <div className="flex flex-[2] items-center space-x-3 px-7 py-5">
               <MapPin className="w-6 h-6 text-white/80 flex-shrink-0" />
               <input
                  ref={inputRef}
                  type="text"
                  placeholder="Where do you want to go?"
                  className="flex-1 bg-transparent border-none outline-none text-lg font-semibold text-white/90 placeholder:text-white/50 font-body"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleInputFocus}
                  onKeyDown={handleKeyDown}
               />
               {searchQuery && (
                  <button
                     onClick={() => setSearchQuery("")}
                     className="p-1 rounded-full hover:bg-green-900/40 transition-colors text-white/60 hover:text-white/90"
                     aria-label="Clear search"
                  >
                     <X className="w-4 h-4" />
                  </button>
               )}
            </div>

            <div className="flex items-center">
               <div className="w-px h-10 bg-green-700/40" />
            </div>

            <div className="flex flex-1 items-center px-7 py-5 gap-4">
               <div className="flex-1">
                  <label className="block text-sm text-white/60 leading-none font-light mb-2">
                     Category
                  </label>
                  <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                     <SelectTrigger className="h-9 border-0 bg-transparent focus:ring-0 focus:ring-offset-0 p-0 text-lg font-semibold text-white/90 [&>span]:text-white/90 [&_svg]:text-white/60">
                        <SelectValue />
                     </SelectTrigger>
                     <SelectContent className="rounded-xl border-green-700/40 bg-neutral-900/98 backdrop-blur-xl shadow-2xl">
                        {PACKAGE_CATEGORIES.map((category) => (
                           <SelectItem
                              key={category}
                              value={category}
                              className="rounded-lg cursor-pointer text-white/80 hover:bg-green-950/60 focus:bg-green-950/60 transition-colors"
                           >
                              {category}
                           </SelectItem>
                        ))}
                     </SelectContent>
                  </Select>
               </div>
               <button
                  type="button"
                  onClick={handleViewAll}
                  className="h-14 w-14 rounded-full bg-green-600 hover:bg-green-500 backdrop-blur-sm border border-green-500/50 flex items-center justify-center text-white transition-all shadow-lg flex-shrink-0"
                  aria-label="Search packages"
               >
                  <Search className="h-5 w-5" />
               </button>
            </div>
         </div>

         {/* ═══════ MOBILE SEARCH BAR ═══════ */}
         <div className="flex lg:hidden w-full bg-gradient-to-r from-green-950/40 via-black/35 to-green-950/40 backdrop-blur-xl backdrop-saturate-150 border border-green-700/40 rounded-xl items-center p-1.5 shadow-xl transition-all duration-300">
            <div className="p-2 text-white/80">
               <Search className="w-5 h-5" />
            </div>
            <input
               type="text"
               placeholder="Where do you want to go?"
               className="flex-1 bg-transparent border-none outline-none text-sm text-white/90 placeholder:text-white/50 font-body py-2"
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               onFocus={handleInputFocus}
               onKeyDown={handleKeyDown}
            />
            {searchQuery && (
               <button
                  onClick={() => setSearchQuery("")}
                  className="p-1.5 rounded-full hover:bg-green-900/40 transition-colors text-white/60"
                  aria-label="Clear search"
               >
                  <X className="w-3.5 h-3.5" />
               </button>
            )}
            <button
               type="button"
               onClick={handleViewAll}
               className="h-10 w-10 rounded-lg bg-green-600 hover:bg-green-500 backdrop-blur-sm border border-green-500/50 flex items-center justify-center text-white flex-shrink-0"
               aria-label="Search packages"
            >
               <Search className="h-4 w-4" />
            </button>
         </div>

         {/* ═══════ DROPDOWN RESULTS ═══════ */}
         {open && (
            <div className="absolute left-0 right-0 top-full z-[9999] mt-0 lg:mt-0 rounded-b-2xl lg:rounded-b-3xl overflow-hidden shadow-2xl shadow-black/40 border border-t-0 border-green-700/40 bg-gradient-to-br from-neutral-950/98 via-neutral-950/96 to-green-950/90 backdrop-blur-2xl backdrop-saturate-150 animate-in fade-in slide-in-from-top-2 duration-200">
               {/* ─── Results Body ─── */}
               <div className="max-h-[50vh] overflow-y-auto overscroll-contain">
                  {isLoading || isSearching ? (
                     <div className="flex items-center justify-center gap-3 py-10 text-white/50">
                        <Loader2 className="w-5 h-5 animate-spin text-green-400" />
                        <span className="text-sm">Searching packages...</span>
                     </div>
                  ) : searchResults.length === 0 ? (
                     <div className="flex flex-col items-center justify-center py-10 text-center px-6">
                        <MapPin className="w-8 h-8 text-white/25 mb-2" />
                        <p className="text-white/90 font-medium text-sm mb-0.5">
                           No packages found
                        </p>
                        <p className="text-xs text-white/50 max-w-xs">
                           {debouncedSearch
                              ? `No results for "${debouncedSearch}". Try a different term.`
                              : "No packages available right now."}
                        </p>
                     </div>
                  ) : (
                     <div className="p-2 sm:p-3">
                        {/* Result count */}
                        <div className="px-3 pb-2 flex items-center justify-between">
                           <p className="text-xs text-white/50">
                              {hasExactTotal ? totalPackages : searchResults.length}{" "}
                              {(hasExactTotal ? totalPackages : searchResults.length) === 1 ? "package" : "packages"}
                              {hasExactTotal ? " found" : " shown"}
                              {debouncedSearch && (
                                 <span>
                                    {" "}for &ldquo;{debouncedSearch}&rdquo;
                                 </span>
                              )}
                           </p>
                           {isFetching && !isLoading && (
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-green-400" />
                           )}
                        </div>

                        {/* Package rows */}
                        {searchResults.map((pkg) => (
                           <button
                              key={pkg._id}
                              onClick={() => handlePackageClick(pkg._id)}
                              className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl hover:bg-gradient-to-r hover:from-green-950/50 hover:via-green-950/30 hover:to-green-950/50 hover:backdrop-blur-sm transition-all duration-200 cursor-pointer group text-left w-full hover:shadow-md"
                           >
                              <img
                                 src={
                                    optimizeCloudinaryImage(
                                       pkg.images?.[0] ||
                                       "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=200&auto=format&fit=crop",
                                       300
                                    )
                                 }
                                 alt={pkg.title || "Package"}
                                 className="w-14 h-14 sm:w-16 sm:h-14 rounded-lg object-cover flex-shrink-0 shadow-sm"
                                 loading="lazy"
                              />
                              <div className="flex-1 min-w-0">
                                 <h4 className="text-white/90 font-medium group-hover:text-green-400 transition-colors truncate text-sm">
                                    {pkg.title || "Untitled Package"}
                                 </h4>
                                 <div className="flex items-center gap-1.5 text-xs text-white/50 mt-0.5 flex-wrap">
                                    {pkg.category && (
                                       <>
                                          <span className="truncate">{pkg.category}</span>
                                          {pkg.duration && <span className="text-white/25">•</span>}
                                       </>
                                    )}
                                    {pkg.duration && (
                                       <span>
                                          {pkg.duration} {pkg.duration === "1" ? "Day" : "Days"}
                                       </span>
                                    )}
                                 </div>
                                 {pkg.highlights && pkg.highlights.length > 0 && (
                                    <div className="flex items-center gap-1 mt-0.5">
                                       <MapPin className="w-3 h-3 flex-shrink-0 text-green-400" />
                                       <span className="text-[10px] text-white/50 truncate">
                                          {pkg.highlights[0]}
                                       </span>
                                    </div>
                                 )}
                              </div>
                              <div className="text-right flex-shrink-0">
                                 <span className="text-green-400 font-bold text-sm">
                                    {pkg.startingPrice != null && pkg.startingPrice > 0
                                       ? `₹${pkg.startingPrice.toLocaleString("en-IN")}`
                                       : "Contact"}
                                 </span>
                                 {pkg.startingPrice != null && pkg.startingPrice > 0 && (
                                    <p className="text-[10px] text-white/40">per person</p>
                                 )}
                              </div>
                           </button>
                        ))}
                     </div>
                  )}
               </div>

               {/* ─── Footer: View All ─── */}
               <div className="border-t border-green-900/50 px-4 sm:px-5 py-2.5 flex items-center justify-end bg-gradient-to-r from-green-950/40 via-neutral-950/30 to-green-950/40 backdrop-blur-sm">
                  <button
                     onClick={handleViewAll}
                     className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400 hover:text-green-300 transition-colors"
                  >
                     View all packages
                     <ChevronRight className="w-4 h-4" />
                  </button>
               </div>
            </div>
         )}
      </div>
   );
}
