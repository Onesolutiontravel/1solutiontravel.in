import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, Loader2, X, ChevronLeft, ChevronRight } from "lucide-react";
import {
   Dialog,
   DialogContent,
   DialogHeader,
   DialogTitle,
   DialogDescription,
} from "@/components/ui/dialog";
import { usePackages } from "@/hooks";

export default function SearchDialog({ open, onOpenChange }) {
   const [searchQuery, setSearchQuery] = useState("");
   const [debouncedSearch, setDebouncedSearch] = useState("");
   const [page, setPage] = useState(1);
   const inputRef = useRef(null);
   const navigate = useNavigate();

   const resetSearchState = useCallback(() => {
      setSearchQuery("");
      setDebouncedSearch("");
      setPage(1);
   }, []);

   const handleDialogOpenChange = useCallback(
      (nextOpen) => {
         if (!nextOpen) {
            resetSearchState();
         }
         onOpenChange(nextOpen);
      },
      [onOpenChange, resetSearchState]
   );

   // Auto-focus input when dialog opens (via Radix onOpenAutoFocus)
   const handleOpenAutoFocus = useCallback((e) => {
      e.preventDefault(); // prevent Radix default focus
      resetSearchState();
      inputRef.current?.focus();
   }, [resetSearchState]);

   // Debounce search query (400ms)
   useEffect(() => {
      const timer = setTimeout(() => {
         setDebouncedSearch(searchQuery);
         setPage(1); // Reset to page 1 on new search
      }, 400);
      return () => clearTimeout(timer);
   }, [searchQuery]);

   // Query params for package search
   // Use limit=8 to share React Query cache with IndiaTourPackages (same queryKey)
   // Display is capped to 6 results via .slice(0, 6) below
   const queryParams = useMemo(() => {
      const params = {
         limit: 8,
         page,
         sortBy: "createdAt",
         sortOrder: "desc",
      };
      if (debouncedSearch.trim()) {
         params.search = debouncedSearch.trim();
      }
      return params;
   }, [debouncedSearch, page]);

   // Only fetch when the dialog is open — prevents API calls while hidden
   const { data, isLoading, isFetching } = usePackages(queryParams, { enabled: open });
   const searchResults = (data?.data?.packages || []).slice(0, 6);
   const pagination = data?.data?.pagination || {
      currentPage: 1,
      totalPages: 1,
      totalPackages: 0,
      hasNextPage: false,
      hasPrevPage: false,
   };
   const totalResults =
      pagination?.totalPackages ??
      pagination?.deliveredCount ??
      searchResults.length;
   const hasExactTotal = Number.isInteger(pagination?.totalPackages);
   const isSearching = searchQuery !== debouncedSearch;

   // Navigate to a package detail
   const handlePackageClick = useCallback(
      (pkgId) => {
         onOpenChange(false);
         navigate(`/packages/${pkgId}`);
      },
      [navigate, onOpenChange]
   );

   // Navigate to packages page with filters
   const handleViewAll = useCallback(() => {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const qs = params.toString();
      onOpenChange(false);
      navigate(`/packages${qs ? `?${qs}` : ""}`);
   }, [searchQuery, navigate, onOpenChange]);

   // Keyboard shortcut: Escape handled by Dialog, Enter → view all
   const handleKeyDown = (e) => {
      if (e.key === "Enter") {
         e.preventDefault();
         handleViewAll();
      }
   };

   return (
      <Dialog open={open} onOpenChange={handleDialogOpenChange}>
         <DialogContent
            onOpenAutoFocus={handleOpenAutoFocus}
            className="sm:max-w-2xl md:max-w-3xl max-h-[90vh] p-0 gap-0 overflow-hidden rounded-2xl border-green-200 dark:border-green-800 bg-white dark:bg-neutral-950 shadow-2xl"
         >
            {/* ─── Header / Search Input ─── */}
            <DialogHeader className="p-0">
               <div className="flex items-center gap-3 border-b border-green-100 dark:border-green-900/40 bg-gradient-to-r from-green-50/50 to-emerald-50/30 dark:from-green-950/30 dark:to-emerald-950/20 px-5 py-4">
                  <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                  <input
                     ref={inputRef}
                     type="text"
                     placeholder="Search destinations, packages..."
                     className="flex-1 bg-transparent border-none outline-none text-base sm:text-lg font-medium text-foreground placeholder:text-muted-foreground font-body"
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     onKeyDown={handleKeyDown}
                  />
                  {searchQuery && (
                     <button
                        onClick={() => setSearchQuery("")}
                        className="p-1 rounded-full hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-muted-foreground hover:text-foreground"
                        aria-label="Clear search"
                     >
                        {/* <X className="w-4 h-4" /> */}
                     </button>
                  )}
               </div>
               {/* Visually hidden title & description for accessibility */}
               <DialogTitle className="sr-only">Search Packages</DialogTitle>
               <DialogDescription className="sr-only">
                  Search for travel packages by destination
               </DialogDescription>
            </DialogHeader>

            {/* ─── Results Area ─── */}
            <div className="flex-1 overflow-y-auto min-h-[280px] max-h-[55vh]">
               {isLoading || isSearching ? (
                  <div className="flex flex-col items-center justify-center py-16 text-muted-foreground gap-3">
                     <Loader2 className="w-7 h-7 animate-spin text-green-600 dark:text-green-500" />
                     <span className="text-sm">Searching packages...</span>
                  </div>
               ) : searchResults.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center px-6">
                     <MapPin className="w-10 h-10 text-muted-foreground/40 mb-3" />
                     <p className="text-foreground font-medium mb-1">
                        No packages found
                     </p>
                     <p className="text-sm text-muted-foreground max-w-sm">
                        {debouncedSearch
                           ? `No results matching "${debouncedSearch}". Try a different search term.`
                           : "No packages available. Try searching for a destination."}
                     </p>
                  </div>
               ) : (
                  <div className="p-3 grid gap-1">
                     {/* Result count */}
                     <div className="px-3 pb-2 flex items-center justify-between">
                        <p className="text-xs text-muted-foreground">
                           {hasExactTotal ? totalResults : searchResults.length}{" "}
                           {(hasExactTotal ? totalResults : searchResults.length) === 1 ? "package" : "packages"}
                           {hasExactTotal ? " found" : " shown"}
                           {debouncedSearch && (
                              <span>
                                 {" "}for &ldquo;{debouncedSearch}&rdquo;
                              </span>
                           )}
                        </p>
                        {isFetching && !isLoading && (
                           <Loader2 className="w-3.5 h-3.5 animate-spin text-green-600 dark:text-green-500" />
                        )}
                     </div>

                     {/* Package cards */}
                     {searchResults.map((pkg) => (
                        <button
                           key={pkg._id}
                           onClick={() => handlePackageClick(pkg._id)}
                           className="flex items-center gap-4 p-3 rounded-xl hover:bg-green-50 dark:hover:bg-green-950/30 transition-colors cursor-pointer group text-left w-full"
                        >
                           <img
                              src={
                                 pkg.images?.[0] ||
                                 "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=200&auto=format&fit=crop"
                              }
                              alt={pkg.title || "Package"}
                              className="w-16 h-16 sm:w-20 sm:h-16 rounded-lg object-cover flex-shrink-0"
                              loading="lazy"
                           />
                           <div className="flex-1 min-w-0">
                              <h4 className="text-foreground font-medium group-hover:text-primary transition-colors truncate text-sm sm:text-base">
                                 {pkg.title || "Untitled Package"}
                              </h4>
                              <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mt-0.5 flex-wrap">
                                 {pkg.category && (
                                    <>
                                       <span className="truncate">{pkg.category}</span>
                                       {pkg.duration && <span className="text-border">•</span>}
                                    </>
                                 )}
                                 {pkg.duration && (
                                    <span>
                                       {pkg.duration} {pkg.duration === "1" ? "Day" : "Days"}
                                    </span>
                                 )}
                              </div>
                              {pkg.highlights && pkg.highlights.length > 0 && (
                                 <div className="flex items-center gap-1 mt-1">
                                    <MapPin className="w-3 h-3 flex-shrink-0 text-green-600 dark:text-green-500" />
                                    <span className="text-[10px] text-muted-foreground truncate">
                                       {pkg.highlights[0]}
                                    </span>
                                 </div>
                              )}
                           </div>
                           <div className="text-right flex-shrink-0">
                              <span className="text-primary font-bold text-sm sm:text-base">
                                 {pkg.startingPrice != null && pkg.startingPrice > 0
                                    ? `₹${pkg.startingPrice.toLocaleString("en-IN")}`
                                    : "Contact"}
                              </span>
                              {pkg.startingPrice != null && pkg.startingPrice > 0 && (
                                 <p className="text-[10px] text-muted-foreground">per person</p>
                              )}
                           </div>
                        </button>
                     ))}
                  </div>
               )}
            </div>

            {/* ─── Footer: Pagination + View All ─── */}
            <div className="border-t border-green-100 dark:border-green-900/40 px-5 py-3 flex items-center justify-between bg-gradient-to-r from-green-50/50 to-emerald-50/30 dark:from-green-950/30 dark:to-emerald-950/20">
               {/* Pagination */}
               {pagination.totalPages > 1 ? (
                  <div className="flex items-center gap-2">
                     <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={!pagination.hasPrevPage}
                        className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        aria-label="Previous page"
                     >
                        <ChevronLeft className="w-4 h-4" />
                     </button>
                     <span className="text-xs text-muted-foreground tabular-nums">
                        Page {pagination.currentPage} of {pagination.totalPages}
                     </span>
                     <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={!pagination.hasNextPage}
                        className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                        aria-label="Next page"
                     >
                        <ChevronRight className="w-4 h-4" />
                     </button>
                  </div>
               ) : (
                  <div />
               )}

               {/* View All button */}
               <button
                  onClick={handleViewAll}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
               >
                  View all packages
                  <ChevronRight className="w-4 h-4" />
               </button>
            </div>
         </DialogContent>
      </Dialog>
   );
}
