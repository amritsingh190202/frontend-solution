# Challenge 6: Photo Gallery

## Problem Statement
Create a responsive photo gallery with a masonry-style grid layout and a lightbox modal that opens when a photo is clicked. Focus on CSS Grid, modal patterns, and keyboard navigation.

---

## Code

### HTML (`index.html`)
```html
<main class="gallery-grid" id="gallery-grid">
    <div class="gallery-item" data-index="0">
        <img src="https://picsum.photos/400/500?random=1" alt="Photo 1" loading="lazy">
        <div class="item-overlay"><i class="fas fa-expand"></i></div>
    </div>
    <!-- more items... -->
</main>

<!-- Lightbox -->
<div class="lightbox" id="lightbox" role="dialog" aria-modal="true">
    <button class="lightbox-close" aria-label="Close"><i class="fas fa-times"></i></button>
    <button class="lightbox-nav lightbox-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>
    <button class="lightbox-nav lightbox-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>
    <div class="lightbox-content">
        <img src="" class="lightbox-image" id="lightbox-image">
    </div>
    <div class="lightbox-counter">1 / 12</div>
</div>
```

### CSS (`style.css`)
```css
/* Masonry using CSS Columns */
.gallery-grid {
    columns: 4 280px;
    column-gap: 16px;
}
.gallery-item {
    break-inside: avoid;
    margin-bottom: 16px;
    border-radius: 12px;
    overflow: hidden;
}

/* Lightbox */
.lightbox {
    position: fixed; inset: 0;
    background: rgba(5,5,10,0.95);
    backdrop-filter: blur(20px);
    opacity: 0; visibility: hidden;
}
.lightbox.active { opacity: 1; visibility: visible; }
```

### JavaScript (`script.js`)
```javascript
function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// Touch swipe
lightbox.addEventListener('touchend', (e) => {
    const swipe = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(swipe) > 50) swipe > 0 ? nextImage() : prevImage();
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`loading="lazy"`**: Native browser lazy loading — images only load when they approach the viewport, improving initial page load performance.
- **`role="dialog"` and `aria-modal="true"`**: ARIA attributes on the lightbox tell screen readers this is a modal dialog, improving accessibility.
- **`aria-label` on buttons**: Since lightbox buttons use only icons, `aria-label` provides the text equivalent for screen readers.
- **`data-index`**: Each gallery item stores its index for easy lightbox navigation.

### CSS Styling
- **CSS Columns for Masonry**: `columns: 4 280px` creates up to 4 columns with a minimum width of 280px. `break-inside: avoid` prevents items from splitting across columns. This is simpler than CSS Grid masonry (which requires experimental features).
- **Staggered Animations**: Each item has a different `animation-delay` (0.05s increments) using `:nth-child()` selectors, creating a cascading load-in effect.
- **Overlay on Hover**: `.item-overlay` is absolutely positioned over each image with `opacity: 0`. On hover, it fades in with a semi-transparent dark background and centered expand icon.
- **Lightbox Backdrop**: `backdrop-filter: blur(20px)` creates a frosted glass effect behind the modal, making the focused image stand out.
- **Close Button Rotation**: The close button rotates 90° on hover (`transform: rotate(90deg)`), giving it a polished interaction feel.

### JavaScript Logic
- **Image Preloading**: Before showing in the lightbox, a full-size version is loaded via `new Image()`. The `onload` callback swaps the src only after loading is complete, preventing a flash of broken image.
- **Circular Navigation**: `(currentIndex + 1) % totalImages` wraps around to 0 after the last image. `(currentIndex - 1 + totalImages) % totalImages` wraps around to the last image when going back from the first.
- **Click-Outside-to-Close**: `e.target === lightbox` checks if the click was on the backdrop itself (not on the image or buttons).
- **`e.stopPropagation()`**: On nav buttons, this prevents the click from bubbling to the lightbox backdrop, which would close it.
- **Keyboard Navigation**: The event listener checks if the lightbox is active before processing keys, preventing interference with other page functionality.
- **Touch Swipe**: Captures `touchstart` and `touchend` positions. If the horizontal distance exceeds 50px, it's treated as a swipe. `{ passive: true }` improves scroll performance.

### Key Concepts for Beginners
- **CSS Columns** for masonry layouts (`break-inside: avoid`)
- **`loading="lazy"`** for native image lazy loading
- **Modal pattern** (fixed overlay, backdrop blur, body scroll lock)
- **ARIA attributes** for accessibility (`role`, `aria-modal`, `aria-label`)
- **Image preloading** with `new Image()` object
- **Circular array navigation** with modulo (`%`)
- **Keyboard events** (`Escape`, `ArrowLeft`, `ArrowRight`)
- **Touch events** for mobile swipe support
- **`e.stopPropagation()`** vs `e.preventDefault()`
