# Portfolio Configuration Guide

## 📋 Overview

The `site.config.ts` file is the central configuration for your portfolio. It contains:
- Social media links
- Theme settings for each page (About, Projects, Contact)
- Background image paths

## 📍 Location

```
src/config/site.config.ts
```

## 🎨 Theme Configuration

### Changing Page Themes

Each page can be set to either `dark` or `light` mode:

```typescript
pageThemes: {
  about: {
    mode: 'dark',  // Change to 'light' for light theme
    // ...
  },
  projects: {
    mode: 'dark',  // Change to 'light' for light theme
    // ...
  },
  contact: {
    mode: 'light', // Change to 'dark' for dark theme
    // ...
  }
}
```

### Theme Colors

Each theme mode has predefined colors that automatically adapt:

**Dark Mode:**
- Background: Semi-transparent black
- Text: White
- Muted Text: Light gray
- Borders: Subtle white
- Shadows: Deep black

**Light Mode:**
- Background: Semi-transparent white
- Text: Dark gray/black
- Muted Text: Medium gray
- Borders: Subtle black
- Shadows: Soft gray

## 🔗 Social Media Links

Update your social media links in the config:

```typescript
socialLinks: {
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  instagram: "https://instagram.com/yourusername",
  // Add or remove as needed
}
```

To use social links in a component:

```astro
---
import SocialLinks from '../components/SocialLinks.astro';
---

<SocialLinks className="my-4" iconSize={24} />
```

## 🖼️ Background Images

Background images are stored in:
```
public/BG/
  ├── about.png
  ├── projects.png
  └── contact.png
```

To change a background image:
1. Replace the image file in `public/BG/`
2. Keep the same filename OR update the path in config:

```typescript
backgroundImage: '/BG/your-new-image.png'
```

## 📱 Responsive Design

The backgrounds automatically:
- Scale to cover the full viewport
- Maintain aspect ratio
- Work with the pin-scroll animation
- Adapt brightness based on theme mode

## 🎯 Quick Changes

### Switch About page to Light Mode:
```typescript
pageThemes: {
  about: {
    mode: 'light', // Changed from 'dark'
```

### Change accent colors:
```typescript
colors: {
  dark: {
    accent: '#your-hex-color',
```

### Update social links:
```typescript
socialLinks: {
  github: "https://github.com/your-actual-username",
```

## 🚀 Advanced Customization

### Adding New Theme Properties

1. Add to the color definitions:
```typescript
colors: {
  dark: {
    // Existing colors...
    myNewColor: '#hexcode',
  }
}
```

2. Use in components:
```typescript
const theme = siteConfig.getThemeColors('about');
// Use theme.myNewColor
```

### Creating Custom Color Schemes

You can add more theme modes beyond dark/light:

```typescript
mode: 'custom', // Add your custom mode
colors: {
  custom: {
    // Define custom color scheme
  }
}
```

## 📝 Notes

- Changes to `site.config.ts` require a page refresh
- Background images should be optimized for web (< 2MB recommended)
- The pin-scroll animation works best with high-contrast backgrounds
- Theme colors are applied dynamically based on the `mode` setting
