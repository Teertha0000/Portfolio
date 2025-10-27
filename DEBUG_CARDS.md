# 🔍 Debugging Card Visibility Issues

## Steps to Debug in Browser

1. **Open Developer Console** (F12)
2. **Check for JavaScript Errors**
3. **Run these commands in console:**

```javascript
// Check if cards exist
document.querySelectorAll('.card')
// Should return NodeList(3) with card-1, card-2, card-3

// Check card positions
document.querySelector('.card-1').style.transform
document.querySelector('.card-2').style.transform  
document.querySelector('.card-3').style.transform

// Check if GSAP is loaded
typeof gsap

// Check if ScrollTrigger is loaded
typeof ScrollTrigger

// Force show all cards (temporary test)
document.querySelector('.card-2').style.transform = 'translateY(0)'
document.querySelector('.card-3').style.transform = 'translateY(0)'
```

## Manual Fix to Test

If cards aren't showing, try this in browser console:

```javascript
// Reset all cards to visible
gsap.set('.card-1', { y: 0 });
gsap.set('.card-2', { y: 0 });
gsap.set('.card-3', { y: 0 });
```

## Check Scroll Height

```javascript
// Check if there's enough scroll space
document.querySelector('.scroll-pin-container').scrollHeight
window.innerHeight * 3
```

## Verify IDs

```javascript
// These should all exist
document.getElementById('aboutSurface')
document.getElementById('projectsSurface')
document.getElementById('contactSurface')
```
