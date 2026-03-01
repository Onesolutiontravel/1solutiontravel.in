# Gallery Components

This directory contains reusable components for the Gallery feature.

## Components

### GalleryImageModal
A modal component that displays gallery item details with support for multiple images.

**Features:**
- 🖼️ Image carousel with navigation arrows
- 📸 Thumbnail strip for quick navigation
- 📊 Image counter (1/3, 2/3, etc.)
- 📱 Responsive design (mobile and desktop)
- 📜 Scrollable content area
- 🏷️ Category badge
- 📝 Full metadata display (location, date, client name)
- 🔖 Tags display
- ✨ Smooth transitions and animations

**Props:**
- `image` (object): Gallery item object with images array, title, location, date, etc.
- `onClose` (function): Callback function when modal is closed

**Usage:**
```jsx
import { GalleryImageModal } from '@/components/gallery';

<GalleryImageModal 
  image={selectedImage} 
  onClose={() => setSelectedImage(null)} 
/>
```

### GalleryCategoryFilter
A category filter component with loading state support.

**Features:**
- 🏷️ Horizontal scrollable category buttons
- ⚡ Loading skeleton state
- 🎨 Active state styling
- 📱 Mobile-friendly horizontal scroll
- 🔄 Sticky positioning option

**Props:**
- `categories` (array): Array of category strings
- `selectedCategory` (string): Currently selected category
- `onCategoryChange` (function): Callback when category is changed
- `loading` (boolean): Shows loading skeleton when true

**Usage:**
```jsx
import { GalleryCategoryFilter } from '@/components/gallery';

<GalleryCategoryFilter
  categories={categories}
  selectedCategory={selectedCategory}
  onCategoryChange={handleCategoryChange}
  loading={loadingCategories}
/>
```

## File Structure
```
components/gallery/
├── index.js                    # Centralized exports
├── GalleryImageModal.jsx       # Image modal with carousel
├── GalleryCategoryFilter.jsx   # Category filter buttons
└── README.md                   # This file
```

## Best Practices
1. Always provide proper error handling for image loading
2. Ensure images array is not empty before rendering modal
3. Use debouncing for search/filter operations
4. Implement proper loading states
5. Make components responsive and accessible
