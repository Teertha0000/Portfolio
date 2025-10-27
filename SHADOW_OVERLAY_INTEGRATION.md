# 🎨 Shadow Overlay Background Integration Guide

I've installed `framer-motion` and created the `ShadowOverlay` component. Here are **3 integration options**:

---

## Option 1: Full-Page Background (Recommended)

Add as a fixed background behind everything.

### Implementation:

**Edit `src/layouts/Layout.astro`:**

```astro
---
import { BackgroundEffect } from '../components/BackgroundEffect';

export interface Props {
  title: string;
}

const { title } = Astro.props;
---

<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="Teertha Debnath - A developer obsessed with creating beautiful, accessible, and performant web experiences" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="generator" content={Astro.generator} />
    <title>{title}</title>
  </head>
  <body class="bg-black text-white antialiased selection:bg-white/10">
    <!-- Animated background -->
    <BackgroundEffect variant="subtle" client:load />
    
    <slot />
  </body>
</html>

<style is:global>
  @import '../styles/global.css';
</style>
```

**Variants available:**
- `subtle` - Gentle gray animation (recommended)
- `hero` - Blue-tinted, more visible
- `vibrant` - Purple, highly animated

---

## Option 2: Hero Section Only

Add behind just the hero text reveal.

**Edit `src/components/Hero.astro`:**

Add at the top of the hero section:

```astro
---
import { ShadowOverlay } from './ShadowOverlay';
// ... rest of imports
---

<section class="hero" style="position: relative; overflow: hidden;">
  <!-- Animated background behind hero -->
  <div class="absolute inset-0 -z-10">
    <ShadowOverlay 
      client:load
      color="rgba(100, 100, 255, 0.25)"
      animation={{ scale: 50, speed: 20 }}
      noise={{ opacity: 0.3, scale: 1 }}
      sizing="fill"
      showText={false}
    />
  </div>
  
  <!-- Rest of hero content -->
  ...
</section>
```

---

## Option 3: Behind Individual Cards

Add to specific cards like About or Contact.

**Example for About Card (`src/components/AboutCard.astro`):**

```astro
<div class="card card-1" id="about" style="z-index: 10; transform: translateY(100vh); position: relative;">
  <!-- Background overlay -->
  <div class="absolute inset-0 rounded-[28px] overflow-hidden -z-10">
    <ShadowOverlay 
      client:load
      color="rgba(200, 200, 200, 0.15)"
      animation={{ scale: 30, speed: 15 }}
      noise={{ opacity: 0.2, scale: 0.8 }}
      sizing="fill"
      showText={false}
    />
  </div>
  
  <!-- Card content -->
  <div class="rounded-[28px] bg-white/95 backdrop-blur-lg text-neutral-900 overflow-hidden" ...>
    ...
  </div>
</div>
```

---

## 🎛️ Customization Options

### Color
```tsx
color="rgba(R, G, B, Alpha)"
```
- `rgba(100, 100, 255, 0.3)` - Blue tint
- `rgba(255, 100, 150, 0.3)` - Pink tint
- `rgba(128, 128, 128, 0.2)` - Neutral gray

### Animation
```tsx
animation={{ 
  scale: 1-100,  // Displacement intensity (30-50 recommended)
  speed: 1-100   // Animation speed (15-30 recommended)
}}
```

### Noise Overlay
```tsx
noise={{ 
  opacity: 0-1,  // Visibility (0.2-0.4 recommended)
  scale: 0.5-2   // Grain size (0.8-1.2 recommended)
}}
```

### Sizing
```tsx
sizing="fill"     // Cover entire area (recommended)
sizing="stretch"  // Stretch to fit exactly
```

---

## 🚀 Quick Start

1. **Choose your option** (I recommend Option 1)
2. **Copy the code** into the relevant file
3. **Save and let the dev server reload**
4. **Tweak the parameters** to your liking

---

## 🎨 Preset Configurations

### Subtle & Professional
```tsx
<BackgroundEffect variant="subtle" />
// or
color="rgba(128, 128, 128, 0.15)"
animation={{ scale: 25, speed: 12 }}
noise={{ opacity: 0.2, scale: 0.8 }}
```

### Vibrant & Eye-catching
```tsx
<BackgroundEffect variant="vibrant" />
// or
color="rgba(150, 100, 255, 0.4)"
animation={{ scale: 60, speed: 35 }}
noise={{ opacity: 0.4, scale: 1.2 }}
```

### Hero-Focused
```tsx
<BackgroundEffect variant="hero" />
// or
color="rgba(100, 100, 255, 0.3)"
animation={{ scale: 45, speed: 22 }}
noise={{ opacity: 0.3, scale: 1 }}
```

---

## 📝 Notes

- The component is **performance-optimized** with SVG filters
- Uses **framer-motion** for smooth animations
- **Pointer-events disabled** so it doesn't interfere with interactions
- **Fixed positioning** with `-z-10` keeps it behind content
- Works on **all screen sizes**

---

## 🐛 Troubleshooting

**If you don't see the effect:**
1. Check that `client:load` directive is present
2. Verify dev server reloaded after changes
3. Try increasing the `color` alpha value
4. Increase `animation.scale` for more visibility

**Performance concerns:**
- Use lower `scale` values (20-40)
- Reduce `noise.opacity` (0.1-0.2)
- Use `variant="subtle"` preset

---

Pick an option and let me know which one you want, or I can implement Option 1 (full-page background) for you right now! 🎨
