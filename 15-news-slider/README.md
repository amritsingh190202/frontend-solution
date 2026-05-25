# Challenge 15: News Slider

## Problem Statement
Build a news article slider with featured story cards, navigation arrows, autoplay functionality, and dot indicators. Focus on CSS transforms, auto-advance logic (setInterval), and slider mechanics.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Pattern: CSS Transform Slider
```javascript
function goToSlide(index) {
    currentSlide = index;
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Autoplay
autoplayInterval = setInterval(nextSlide, 5000);

// Pause on hover
container.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
container.addEventListener('mouseleave', () => startAutoplay());
```

---

## Syntax & Solution Explanation

### HTML Structure
- **Slider track and slides**: The `.slider-track` is a flex container. Each `.slide` takes `min-width: 100%`. By translating the track left, we reveal different slides — this is the core slider mechanic.
- **Slide content overlay**: Each slide has an image, a gradient overlay (`linear-gradient(to top, dark, transparent)`), and text content positioned at the bottom.

### CSS Styling
- **`translateX` for sliding**: `transform: translateX(-${index * 100}%)` moves the track. For slide 0 it's `0%`, slide 1 is `-100%`, slide 2 is `-200%`, etc.
- **`transition: all 0.5s`** on the track smoothly animates between positions.
- **`will-change: transform`**: Tells the browser to optimize for transform changes, improving animation performance.
- **Active dot indicator**: The active dot changes from a circle (`width: 10px, border-radius: 50%`) to a pill shape (`width: 28px, border-radius: 6px`) with a glowing shadow.
- **Progress bar**: A div that transitions `width: 0% → 100%` over 5 seconds. `.reset` class removes the transition briefly to snap back to 0%.

### JavaScript Logic
- **Slider Mechanics**: All slides sit side-by-side in a flex container. `translateX(-N%)` shifts the entire row. Wrapping logic ensures going past the last slide returns to the first.
- **`setInterval` for Autoplay**: Calls `nextSlide()` every 5 seconds. `clearInterval` stops it on hover.
- **Progress Bar Reset**: The double `requestAnimationFrame` trick ensures the browser processes the `width: 0%` before starting the new transition. Without it, the browser would batch both changes.
- **Content Re-animation**: When navigating, the slide content's animation is reset by setting `animation: 'none'`, triggering a reflow with `offsetHeight`, then re-applying the animation.
- **Touch Swipe**: Same pattern as Challenge 6 — track touch start/end positions, compute distance, trigger slide change.
- **Pause on Hover**: `mouseenter` clears the interval and pauses the CSS transition. `mouseleave` restarts everything. This is a UX best practice for carousels.

### Key Concepts for Beginners
- **CSS `transform: translateX()`** for slider mechanics
- **`setInterval` / `clearInterval`** for autoplay timing
- **`requestAnimationFrame`** for proper animation reset
- **`will-change`** CSS property for performance optimization
- **Pause-on-hover** pattern for carousels
- **Touch events** for mobile swipe
- **Dot indicators** with active state styling
- **Gradient overlay** for text readability on images
- **`-webkit-line-clamp`** for multi-line text truncation
