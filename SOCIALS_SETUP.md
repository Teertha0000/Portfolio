# Social Media Links Setup Guide

## 📍 Configuration File Location
`src/config/socials.ts`

## 🔧 How to Update Your Social Links

Open the file `src/config/socials.ts` and update each URL with your actual social media profiles:

### Example:
```typescript
{
  name: 'GitHub',
  icon: '/icons/github.png',
  url: 'https://github.com/YOURUSERNAME', // ← Change this
  x: '126',
  y: '16',
  width: '8',
  height: '8'
}
```

## 📦 Required Icons

Make sure you have the following icon files in the `public/icons/` folder:

- ✅ `gmail.png` - Gmail icon
- ✅ `x.png` - Twitter/X icon
- ✅ `github.png` - GitHub icon
- ✅ `threads.png` - Threads icon
- ✅ `discord.png` - Discord icon
- ✅ `instagram.png` - Instagram icon
- ✅ `facebook.png` - Facebook icon
- ✅ `linkdin.png` - LinkedIn icon

### Icon Specifications:
- **Format**: PNG with transparent background
- **Size**: 512x512px recommended (will be scaled automatically)
- **Quality**: High resolution for crisp display

## 🎨 Hover Effects

The social icons include:
- ✨ Scale animation (1.2x on hover)
- 💫 Glow effect with drop shadows
- 🔵 Subtle outline ring
- ⚡ Smooth transitions

## 📝 Customization

### To Add a New Social Platform:

1. Add the icon to `public/icons/`
2. Add the configuration to `src/config/socials.ts`:

```typescript
{
  name: 'YourPlatform',
  icon: '/icons/yourplatform.png',
  url: 'https://yourplatform.com/yourprofile',
  x: '50',  // Position on the SVG canvas
  y: '50',
  width: '8',
  height: '8'
}
```

### To Remove a Social Platform:

Simply delete or comment out the entry in `src/config/socials.ts`

## 🚀 Testing

After updating the links:
1. Run `npm run dev`
2. Navigate to the Contact section
3. Hover over icons to see the effects
4. Click to verify links open correctly

## 💡 Tips

- Use high-quality icons for best visual results
- Keep icon file sizes optimized (< 50KB each)
- Test all links before deploying
- Consider using consistent icon style (flat, rounded, etc.)
