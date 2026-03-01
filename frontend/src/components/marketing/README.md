# Marketing Dialog System Documentation

## 📋 Overview

A scalable, reusable dialog system for marketing campaigns. Automatically shows promotional dialogs to users based on configurable conditions, with smart dismissal tracking using localStorage.

---

## 🗂️ File Structure

```
frontend/src/components/marketing/
├── MarketingDialog.jsx      # Main dialog component (UI logic)
├── campaigns.js             # Campaign configurations (DATA)
├── index.js                 # Exports for easy imports
└── README.md               # This documentation
```

---

## 🚀 Quick Start

### 1. Create a New Campaign

Open `campaigns.js` and add a new campaign object:

```javascript
export const marketingCampaigns = {
   // Add your new campaign here
   myNewCampaign: {
      id: 'unique_campaign_id_2026',           // REQUIRED: Unique identifier
      title: 'Campaign Title',                  // REQUIRED: Dialog title
      description: 'Campaign description...',   // Campaign message
      cta: {
         label: 'CLICK HERE',                   // Button text
         onClick: (navigate) => {               // Button action
            navigate('/your-route');            // Use navigate() for internal routes
            // OR window.open('url', '_blank')  // Use window.open() for external links
         },
      },
      
      // Optional configurations
      image: '/images/campaign.jpg',            // Image URL (left side)
      imageAlt: 'Image description',            // Image alt text
      icon: '🎉',                               // Icon (for no-image layout)
      tagline: 'Limited Time Offer',            // Tagline text
      additionalInfo: 'Terms and conditions',   // Small text below button
      dismissDuration: 24,                      // Hours before showing again (default: 24)
      showDelay: 2000,                          // Delay before showing (ms, default: 1000)
   },
```javascript
export const getActiveCampaign = () => {
   const userType = localStorage.getItem('userType');
   const isLoggedIn = localStorage.getItem('authToken');

   if (!isLoggedIn) {
      return marketingCampaigns.registrationPrompt;
   }

   // Add your logic here to determine which campaign to show
   // For example, check date ranges, user preferences, etc.

   return null; // No campaign to show
};
```

---

## 📊 Campaign Configuration Options

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | ✅ | Unique campaign identifier (used for tracking dismissals) |
| `title` | string | ✅ | Dialog title/heading |
| `description` | string | ❌ | Campaign description text |
| `cta.label` | string | ❌ | Call-to-action button text |
| `cta.onClick` | function | ❌ | Button click handler - receives `navigate` as parameter |
| `image` | string | ❌ | Image URL (displays on left side) |
| `imageAlt` | string | ❌ | Alt text for the image |
| `icon` | string | ❌ | Icon/emoji (shows when no image) |
| `tagline` | string | ❌ | Additional tagline text (shows when no image) |
| `additionalInfo` | string | ❌ | Small text below CTA button |
| `dismissDuration` | number | ❌ | Hours before showing again (default: 24) |
| `showDelay` | number | ❌ | Milliseconds delay before showing (default: 1000) |
| `isProcessing` | boolean | ❌ | Show loading spinner overlay |

---

## 🎯 Navigation Examples

### Internal Route (Without Page Reload)
```javascript
cta: {
   label: 'REGISTER NOW',
   onClick: (navigate) => {
      navigate('/register');
   },
}
```

### External Link (New Tab)
```javascript
cta: {
   label: 'LEARN MORE',
   onClick: (navigate) => {
      window.open('https://example.com', '_blank');
   },
}
```

### Route with Query Parameters
```javascript
cta: {
   label: 'SUBSCRIBE',
   onClick: (navigate) => {
      navigate('/contact-us?newsletter=true');
   },
}
```

---

## 🔧 Advanced Campaign Logic

### Show Based on Date Range
```javascript
export const getActiveCampaign = () => {
   const now = new Date();
   const startDate = new Date('2026-01-01');
   const endDate = new Date('2026-01-31');

   if (now >= startDate && now <= endDate) {
      return marketingCampaigns.januarySale;
   }

   return null;
};
```

### Show Based on User Status
```javascript
export const getActiveCampaign = () => {
   const userType = localStorage.getItem('userType');
   const isLoggedIn = localStorage.getItem('authToken');

   if (!isLoggedIn) {
      return marketingCampaigns.registrationPrompt;
   }

   if (userType === 'premium') {
      return marketingCampaigns.exclusiveOffer;
   }

   return marketingCampaigns.upgradePremium;
};
```

### Show Based on Page/Route
```javascript
export const getActiveCampaign = () => {
   const currentPath = window.location.pathname;

   if (currentPath === '/packages') {
      return marketingCampaigns.packageDiscount;
   }

   if (currentPath === '/') {
      return marketingCampaigns.welcomeOffer;
   }

   return null;
};
```

### Random Campaign Selection
```javascript
export const getActiveCampaign = () => {
   const campaigns = [
      marketingCampaigns.specialOffer,
      marketingCampaigns.earlyBird,
      marketingCampaigns.newsletter,
   ];

   const randomIndex = Math.floor(Math.random() * campaigns.length);
   return campaigns[randomIndex];
};
```

---

## 🛠️ Common Modifications

### Change Dialog Size
Edit `MarketingDialog.jsx` line 72:
```jsx
<DialogContent className="sm:max-w-5xl h-[600px] ...">
```
Change `sm:max-w-5xl` (width) and `h-[600px]` (height) to your desired values.

### Change Dialog Animation Delay
Modify the `showDelay` property in your campaign:
```javascript
showDelay: 3000, // Wait 3 seconds before showing
```

### Disable Dialog on Specific Pages
In `App.jsx`, conditionally render the MarketingDialog:
```jsx
{activeCampaign && window.location.pathname !== '/checkout' && (
   <MarketingDialog campaign={activeCampaign} />
)}
```

### Clear Dismissal History (Testing)
Open browser console and run:
```javascript
// Clear specific campaign
localStorage.removeItem('marketing_dialog_registration_prompt_2026_01');

// Clear all marketing dialogs
Object.keys(localStorage).forEach(key => {
   if (key.startsWith('marketing_dialog_')) {
      localStorage.removeItem(key);
   }
});
```

---

## 📱 Responsive Behavior

- **Desktop**: Image on left, content on right (2-column layout)
- **Mobile**: Content only (single column, image hidden)
- **No Image Layout**: Full-width content with centered icon and tagline

---

## 🔄 How It Works

1. **App Loads** → `getActiveCampaign()` checks conditions
2. **Campaign Selected** → Passed to `<MarketingDialog>` component
3. **Check Dismissal** → Checks localStorage for previous dismissal
4. **Show Dialog** → Displays after `showDelay` milliseconds
5. **User Dismisses** → Saves timestamp to localStorage
6. **Auto-Hide** → Won't show again for `dismissDuration` hours

---

## ✅ Best Practices

1. **Unique IDs**: Always use unique campaign IDs
2. **Short Titles**: Keep titles under 10 words
3. **Clear CTAs**: Use action-oriented button labels
4. **Reasonable Delays**: 1-3 seconds is optimal
5. **Don't Spam**: Set dismissDuration to at least 12 hours
6. **Test Thoroughly**: Clear localStorage and test on multiple devices
7. **Mobile First**: Ensure content looks good without images

---

## 🐛 Troubleshooting

### Dialog Not Showing?
- Check if `getActiveCampaign()` returns a campaign (not `null`)
- Verify campaign hasn't been dismissed recently
- Clear localStorage: `localStorage.clear()`
- Check browser console for errors

### Dialog Shows Every Time?
- Ensure campaign has a unique `id` property
- Check if localStorage is working (private/incognito mode may block it)

### Navigation Not Working?
- Use `navigate('/route')` for internal routes
- Use `window.open('url', '_blank')` for external links
- Ensure `onClick` receives the `navigate` parameter

### Image Not Displaying?
- Verify image path is correct (relative to `public/` folder)
- Check if image file exists
- Test with absolute URL first

---

## 📦 Scalability Features

✅ **Unlimited Campaigns**: Add as many campaigns as needed in `campaigns.js`  
✅ **Independent Tracking**: Each campaign tracked separately in localStorage  
✅ **Conditional Logic**: Show different campaigns to different users  
✅ **Easy Maintenance**: All data in one file (`campaigns.js`)  
✅ **Reusable Component**: One component handles all campaigns  
✅ **No Code Changes**: Add campaigns without touching the component  
✅ **Type Safety Ready**: Easy to add TypeScript types later  

---

## 🎨 Customization Examples

### Campaign with Loading State
```javascript
processingCampaign: {
   id: 'processing_demo',
   title: 'Processing Your Request',
   isProcessing: true, // Shows loading spinner
   showDelay: 0,
}
```

### No-Image Campaign with Icon
```javascript
textOnlyCampaign: {
   id: 'text_only_2026',
   title: 'Special Announcement',
   description: 'Check out our new features!',
   icon: '🎉',
   tagline: 'New Features Available',
   // No image property = full-width layout
}
```

---

## 📝 Quick Reference Checklist

When creating a new campaign:
- [ ] Added unique `id`
- [ ] Added `title` and `description`
- [ ] Configured `cta` button
- [ ] Set appropriate `dismissDuration`
- [ ] Set `showDelay` for UX
- [ ] Added campaign to `getActiveCampaign()` logic
- [ ] Tested on desktop and mobile
- [ ] Cleared localStorage and tested dismissal
- [ ] Verified navigation works correctly

---

## 🔗 Related Files

- `App.jsx` - Where MarketingDialog is rendered
- `LoginRoute.jsx` - Example of dialog-based routing
- `RegisterRoute.jsx` - Example of dialog-based routing

---

**Last Updated**: January 10, 2026  
**Maintained By**: Development Team  
**Questions?** Check the code comments in `campaigns.js` and `MarketingDialog.jsx`
- Check localStorage for existing dismissal
- Verify `getActiveCampaign()` returns a campaign
- Check browser console for errors

**Animation issues?**
- Ensure Tailwind CSS is properly configured
- Check `tailwind.config.js` for animation utilities

**Button not working?**
- Verify `onClick` handler is defined
- Check browser console for errors

## 🔄 Future Enhancements

- [ ] A/B testing support
- [ ] Analytics integration
- [ ] Multi-step campaigns
- [ ] Form integration
- [ ] Video backgrounds
- [ ] Countdown timers
- [ ] Exit-intent triggers
- [ ] Geolocation-based campaigns
