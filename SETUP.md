# Quick Setup Guide

## Prerequisites
- Node.js 18+ and npm installed
- Git (optional)

## Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   The site will be available at http://localhost:4321

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Project Structure

```
teertha-portfolio/
├── src/
│   ├── components/     # Reusable Astro components
│   ├── layouts/        # Page layouts
│   ├── pages/          # Route pages
│   └── styles/         # Global CSS
├── public/            # Static assets
├── package.json       # Dependencies
└── astro.config.mjs   # Astro configuration
```

## Key Features
- **Performance-first:** Static site generation with Astro
- **Smooth animations:** GSAP ScrollTrigger
- **Responsive design:** Tailwind CSS
- **Fixed navigation:** Corrected smooth scrolling within pinned containers

## Troubleshooting

If you encounter any issues:
1. Ensure Node.js 18+ is installed: `node --version`
2. Clear node_modules and reinstall: `rm -rf node_modules && npm install`
3. Clear Astro cache: `rm -rf .astro`

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
