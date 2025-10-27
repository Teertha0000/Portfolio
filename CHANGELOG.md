# Changelog - Portfolio Updates

## 2025-10-17 - Major Feature Update

### ✅ Social Icons Enhancement
- **Simplified hover effect**: Removed blur and glow, kept simple 1.15x scale
- **Maintained clickability**: All icons link to social profiles
- **Configuration file**: Created `src/config/socials.ts` for easy URL updates

### ✅ About Page Complete Redesign
**Old Design:**
- Two-column grid with text content and quote
- Static layout with reveal-up animations

**New Design:**
- **Left side**: Clean heading and paragraph
- **Right side**: Interactive orbital timeline component
- **Fully React-powered** with client-side hydration

### ✅ Radial Orbital Timeline Component
**Features:**
- Auto-rotating orbital animation (pauses on interaction)
- 5 timeline nodes representing project phases
- Click to expand node details
- Connected nodes pulse when related node is active
- Energy level indicators (0-100%)
- Smooth node-to-node navigation
- Adapted for white background with neutral color scheme

**Technical:**
- Built with React + TypeScript
- shadcn/ui components (Badge, Button, Card)
- Lucide React icons
- Fully accessible and keyboard-navigable

### ✅ React Integration in Astro
- Added `@astrojs/react` integration
- React 18 + React DOM installed
- TypeScript configured with path aliases
- Hybrid rendering (Astro + React islands)

### ✅ shadcn/ui Setup
**Components Created:**
- `src/components/ui/badge.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/radial-orbital-timeline.tsx`

**Utilities:**
- `src/lib/utils.ts` - cn() utility for class merging
- Tailwind config extended with shadcn theme
- CSS custom properties for theme colors

### 📦 New Dependencies
```json
{
  "@astrojs/react": "^3.0.9",
  "@radix-ui/react-slot": "^1.0.2",
  "class-variance-authority": "^0.7.0",
  "clsx": "^2.1.0",
  "lucide-react": "^0.321.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "tailwind-merge": "^2.2.1"
}
```

### 🎨 Color Scheme Updates
**Orbital Timeline Theme (for white background):**
- Primary: Neutral-900 (black)
- Secondary: Neutral-300 (light gray)
- Background: Transparent/White
- Borders: Neutral-200 to Neutral-300
- Center orb: Gradient neutral-800 to neutral-600

### 📁 New Files Created
1. `src/components/ui/badge.tsx`
2. `src/components/ui/button.tsx`
3. `src/components/ui/card.tsx`
4. `src/components/ui/radial-orbital-timeline.tsx`
5. `src/components/AboutTimeline.tsx`
6. `src/lib/utils.ts`
7. `src/config/socials.ts`
8. `tsconfig.base.json`
9. `INTEGRATION_COMPLETE.md`
10. `SOCIALS_SETUP.md`

### 🔧 Modified Files
1. `package.json` - Added React dependencies
2. `astro.config.mjs` - Added React integration + path aliases
3. `tailwind.config.mjs` - Added shadcn theme colors
4. `tsconfig.json` - Updated for React support
5. `src/styles/global.css` - Added CSS custom properties
6. `src/components/AboutCard.astro` - Replaced content with timeline
7. `src/components/CPUArchitecture.astro` - Simplified hover effect
8. `README.md` - Updated features and tech stack

### 🚀 Next Steps
1. Run `npm install` to install all dependencies
2. Run `npm run dev` to start development server
3. Navigate to About section to see the orbital timeline
4. Customize timeline data in `src/components/AboutTimeline.tsx`
5. Update social links in `src/config/socials.ts`
6. Add icon files to `public/icons/` folder

### 📚 Documentation
- **INTEGRATION_COMPLETE.md**: Complete integration guide
- **SOCIALS_SETUP.md**: Social media links setup guide
- **README.md**: Updated project overview
- **SETUP.md**: Quick start guide

### ⚠️ Notes
- TypeScript/CSS warnings are expected until `npm install` is run
- The orbital timeline uses `client:load` for React hydration
- All components are fully typed with TypeScript
- Timeline auto-rotates by default, pauses when interacting
