# Design System Standards

## Typography & Font Sizes

### Heading Hierarchy

#### H1 - Page Titles (Hero Sections)
```jsx
className='text-3xl md:text-4xl lg:text-5xl font-bold'
```
- Mobile: `text-3xl` (30px)
- Tablet: `text-4xl` (36px) 
- Desktop: `text-5xl` (48px)
- **Usage**: Main page hero titles, primary headings

#### H2 - Section Titles
```jsx
className='text-2xl md:text-3xl lg:text-4xl font-bold'
```
- Mobile: `text-2xl` (24px)
- Tablet: `text-3xl` (30px)
- Desktop: `text-4xl` (36px)
- **Usage**: Major section headings, content area titles

#### H3 - Card/Component Titles
```jsx
className='text-xl md:text-2xl font-bold'
```
- Mobile: `text-xl` (20px)
- Tablet/Desktop: `text-2xl` (24px)
- **Usage**: Card titles, component headings

#### H4 - Subsection Titles
```jsx
className='text-lg font-semibold'
```
- All Screens: `text-lg` (18px)
- **Usage**: Smaller card titles, list headings

#### H5 - Minor Headings
```jsx
className='text-base font-semibold'
```
- All Screens: `text-base` (16px)
- **Usage**: Form labels, minor section titles

### Body Text

#### Large Body Text (Hero Descriptions)
```jsx
className='text-base md:text-lg lg:text-xl'
```
- Mobile: `text-base` (16px)
- Tablet: `text-lg` (18px)
- Desktop: `text-xl` (20px)
- **Usage**: Hero section descriptions, important callouts

#### Standard Body Text
```jsx
className='text-base'
```
- All Screens: `text-base` (16px)
- **Usage**: Main paragraph content, descriptions

#### Small Body Text
```jsx
className='text-sm'
```
- All Screens: `text-sm` (14px)
- **Usage**: Supporting text, feature lists, metadata

#### Extra Small Text
```jsx
className='text-xs'
```
- All Screens: `text-xs` (12px)
- **Usage**: Labels, tags, minor details

---

## Icon Sizes

### Large Icons (Main Service/Feature Icons)
```jsx
className='w-8 h-8'
```
- Size: 32px × 32px
- **Usage**: Main service cards, primary feature indicators

### Medium Icons (Section Icons)
```jsx
className='w-6 h-6' or 'w-7 h-7'
```
- Size: 24px × 24px or 28px × 28px
- **Usage**: Additional services, value proposition icons

### Small Icons (UI Elements)
```jsx
className='w-4 h-4' or 'w-5 h-5'
```
- Size: 16px × 16px or 20px × 20px
- **Usage**: Checkmarks, arrows, inline icons, buttons

### Icon Containers

#### Large Icon Container
```jsx
className='w-14 h-14 rounded-xl'
```
- Size: 56px × 56px
- Border Radius: 12px
- **Usage**: Main service cards

#### Medium Icon Container
```jsx
className='w-12 h-12 rounded-xl'
```
- Size: 48px × 48px
- Border Radius: 12px
- **Usage**: Feature cards, additional services

#### Small Icon Container
```jsx
className='w-10 h-10 rounded-full'
```
- Size: 40px × 40px
- Border Radius: Full circle
- **Usage**: Social media icons, compact UI elements

---

## Spacing & Padding

### Section Padding (Vertical)
```jsx
// Main sections
className='py-12 md:py-16'

// Feature/content sections
className='py-8 md:py-12'
```
- Mobile: `py-12` (48px) or `py-8` (32px)
- Desktop: `py-16` (64px) or `py-12` (48px)

### Card Padding
```jsx
// Large cards (main services)
className='p-6'

// Medium cards (features)
className='p-5'

// Small cards (compact info)
className='p-4' or 'p-3'
```
- Large: 24px
- Medium: 20px
- Small: 16px or 12px

### Container Padding (Horizontal)
```jsx
className='px-4'
```
- All Screens: 16px
- **Usage**: Page containers, content wrappers

---

## Border Radius

### Cards & Containers
```jsx
// Large cards
className='rounded-xl'  // 12px

// Medium cards
className='rounded-lg'  // 8px

// Buttons
className='rounded-lg'  // 8px

// Small elements
className='rounded-md'  // 6px
```

---

## Gaps & Spacing

### Grid Gaps
```jsx
// Large grids (main content)
className='gap-8'  // 32px

// Medium grids (cards)
className='gap-6'  // 24px

// Small grids (list items)
className='gap-3' or 'gap-4'  // 12px or 16px
```

### Flex Gaps
```jsx
// Button groups
className='gap-3' or 'gap-4'  // 12px or 16px

// Icon + Text
className='gap-2'  // 8px

// Feature lists
className='gap-1.5' or 'gap-2'  // 6px or 8px
```

### Margin/Space Between Sections
```jsx
// Between section title and content
className='mb-8 md:mb-12'  // 32px mobile, 48px desktop

// Between section title and subtitle
className='mb-3' or 'mb-4'  // 12px or 16px

// Between cards and elements
className='space-y-6'  // 24px vertical spacing
className='space-y-3'  // 12px vertical spacing
```

---

## Button Sizes

### Primary CTA Buttons
```jsx
className='px-6 py-3 text-base font-semibold'
```
- Padding: 24px horizontal, 12px vertical
- Text: 16px
- **Usage**: Main call-to-action buttons

### Large Buttons (Hero CTAs)
```jsx
className='px-8 py-4 text-base md:text-lg font-semibold'
```
- Padding: 32px horizontal, 16px vertical
- Text: 16px mobile, 18px desktop
- **Usage**: Hero section buttons (rare use)

### Small Buttons
```jsx
className='px-4 py-2 text-sm font-semibold'
```
- Padding: 16px horizontal, 8px vertical
- Text: 14px
- **Usage**: Secondary actions, compact UIs

---

## Hero Sections

### Standard Hero Height
```jsx
className='h-[40vh] min-h-[350px] pt-16'
```
- Height: 40% viewport height
- Min Height: 350px
- Top Padding: 64px (navbar clearance)
- **Usage**: Contact, Services pages

### Large Hero Height
```jsx
className='h-[50vh] min-h-[400px] pt-16'
```
- Height: 50% viewport height
- Min Height: 400px
- Top Padding: 64px (navbar clearance)
- **Usage**: About page, primary landing areas

### Extra Large Hero Height
```jsx
className='h-[80vh] pt-16'
```
- Height: 80% viewport height
- Top Padding: 64px (navbar clearance)
- **Usage**: Home page hero with slider

---

## Color Usage with Gradients

### Gradient Text (Headings)
```jsx
className='bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'
```
- **Usage**: Major section headings for visual emphasis

### Background Gradients
```jsx
// Light mode
className='from-neutral-50 to-neutral-100'

// Dark mode
className='dark:from-black dark:to-neutral-950'

// Primary gradient backgrounds
className='from-primary/10 via-primary/5 to-background'
```

---

## Responsive Breakpoints

Following Tailwind CSS defaults:

- **sm**: 640px
- **md**: 768px
- **lg**: 1024px
- **xl**: 1280px
- **2xl**: 1536px

### Common Patterns
```jsx
// 1 column mobile, 2 columns tablet, 3 columns desktop
className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3'

// 1 column mobile, 2 columns desktop
className='grid grid-cols-1 lg:grid-cols-2'

// Hide on mobile, show on desktop
className='hidden md:block'

// Show on mobile, hide on desktop
className='md:hidden'
```

---

## Animation & Transitions

### Hover Effects
```jsx
// Scale on hover
className='hover:scale-105 transition-all duration-300'

// Translate up on hover
className='hover:-translate-y-2 transition-all duration-300'

// Icon movement on hover
className='group-hover:translate-x-1 transition-transform'
```

### Shadow Elevation
```jsx
// Default state
className='shadow-lg'

// Hover state
className='hover:shadow-2xl'
```

---

## Dark Mode Support

### Text Colors
```jsx
// Standard text
className='dark:text-white'

// Muted/secondary text
className='text-muted-foreground'  // automatically adjusts

// Headings
className='dark:text-white'  // explicit white in dark mode
```

### Background Colors
```jsx
// Cards
className='bg-white dark:bg-neutral-900'

// Page backgrounds
className='bg-white dark:bg-black'

// Gradient backgrounds
className='from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950'
```

### Border Colors
```jsx
className='border border-neutral-200 dark:border-neutral-800'
```

---

## Navbar Clearance

### Critical Rule
All page hero sections MUST include top padding to prevent content from hiding behind the fixed navbar:

```jsx
className='pt-16 md:pt-20'  // Minimum pt-16 (64px)
```

- Mobile: `pt-16` (64px minimum)
- Desktop: `pt-20` (80px) for extra breathing room

---

## Implementation Checklist

When creating new pages, ensure:

- [ ] Hero section has `pt-16` minimum for navbar clearance
- [ ] H1 uses `text-3xl md:text-4xl lg:text-5xl`
- [ ] H2 uses `text-2xl md:text-3xl lg:text-4xl`
- [ ] H3 uses `text-xl md:text-2xl`
- [ ] Main service icons are `w-8 h-8` in containers of `w-14 h-14`
- [ ] Additional service icons are `w-6 h-6` or `w-7 h-7` in containers of `w-12 h-12`
- [ ] Card padding is `p-6` for main cards, `p-5` for medium cards
- [ ] Section padding is `py-12 md:py-16` for main sections
- [ ] Buttons use `px-6 py-3 text-base`
- [ ] Grid gaps are `gap-8` for main layouts, `gap-6` for cards
- [ ] Border radius is `rounded-xl` for cards, `rounded-lg` for buttons
- [ ] Dark mode classes are included for all color-dependent elements
- [ ] Responsive text sizes are applied where appropriate

---

## Examples

### Service/Feature Card (Standard)
```jsx
<div className='group cursor-pointer rounded-xl bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-neutral-200 dark:border-neutral-800'>
  <div className='w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform'>
    <Icon className='w-8 h-8 text-primary' />
  </div>
  <h3 className='text-xl md:text-2xl font-bold mb-2 dark:text-white'>
    Card Title
  </h3>
  <p className='text-muted-foreground leading-relaxed mb-4 text-sm md:text-base'>
    Card description text goes here.
  </p>
</div>
```

### Section Header (Standard)
```jsx
<div className='text-center mb-8 md:mb-12'>
  <h2 className='text-2xl md:text-3xl lg:text-4xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
    Section Title
  </h2>
  <p className='text-muted-foreground text-base md:text-lg max-w-2xl mx-auto'>
    Section description text
  </p>
</div>
```

### Hero Section (Standard)
```jsx
<section className='relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden pt-16'>
  <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
  <div className='relative z-10 container mx-auto px-4 text-center text-white'>
    <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3'>
      Page Title
    </h1>
    <p className='text-base md:text-lg lg:text-xl max-w-2xl mx-auto'>
      Page description
    </p>
  </div>
</section>
```

---

## Notes

- All measurements follow Tailwind CSS spacing scale
- Maintain consistency across all pages
- Always test on mobile, tablet, and desktop viewports
- Ensure dark mode is properly implemented
- Use semantic HTML elements (h1, h2, h3, etc.)
- Keep accessibility in mind (proper heading hierarchy, ARIA labels)

**Last Updated**: January 11, 2026  
**Version**: 1.0
