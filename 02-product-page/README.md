# Challenge 2: Product Page

## Problem Statement
Create a product detail page with a product image, title, price, description, size selector, and an "Add to Cart" button. Focus on grid layouts, interactive states for selection, and button hover effects.

---

## Code

### HTML (`index.html`)
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Detail Page</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
    <main class="product-page">
        <section class="product-image-section">
            <div class="image-badge">New Arrival</div>
            <img src="https://picsum.photos/600/600" alt="Product Image" class="product-image" id="product-image">
            <div class="image-thumbnails">
                <div class="thumbnail active"><img src="https://picsum.photos/100/100?random=1" alt="View 1"></div>
                <div class="thumbnail"><img src="https://picsum.photos/100/100?random=2" alt="View 2"></div>
                <div class="thumbnail"><img src="https://picsum.photos/100/100?random=3" alt="View 3"></div>
            </div>
        </section>
        <section class="product-details-section">
            <h1 class="product-title">Ultra Boost X9 Runner</h1>
            <div class="product-price">
                <span class="current-price">$189.99</span>
                <span class="original-price">$249.99</span>
                <span class="discount-badge">-24%</span>
            </div>
            <p class="product-description">Experience unparalleled comfort...</p>
            <div class="size-options">
                <button class="size-btn" data-size="6">6</button>
                <button class="size-btn active" data-size="9">9</button>
                <!-- more sizes... -->
            </div>
            <button class="add-to-cart-btn" id="add-to-cart">
                <i class="fas fa-shopping-bag"></i> Add to Cart
            </button>
        </section>
    </main>
    <script src="script.js"></script>
</body>
</html>
```

### CSS (`style.css`)
```css
:root {
    --bg-primary: #0a0a14;
    --bg-secondary: #12121e;
    --accent: #6c63ff;
    --accent-pink: #ff6584;
    --accent-gradient: linear-gradient(135deg, #6c63ff, #ff6584);
    --border: rgba(255, 255, 255, 0.08);
    --font: 'Inter', sans-serif;
}

.product-page {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    max-width: 1100px;
}

.size-options {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.size-btn.active {
    background: var(--accent);
    border-color: var(--accent);
    color: white;
    box-shadow: 0 4px 15px rgba(108, 99, 255, 0.3);
}

.add-to-cart-btn {
    width: 100%;
    padding: 16px;
    background: var(--accent-gradient);
    color: white;
    border: none;
    border-radius: 14px;
    cursor: pointer;
}

@media (max-width: 768px) {
    .product-page { grid-template-columns: 1fr; }
}
```

### JavaScript (`script.js`)
```javascript
// Size selector - toggle active class
const sizeButtons = document.querySelectorAll('.size-btn:not(.disabled)');
sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        sizeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    });
});

// Add to Cart with loading animation
addToCartBtn.addEventListener('click', () => {
    btnSpan.textContent = 'Adding...';
    btnIcon.className = 'fas fa-spinner fa-spin';
    setTimeout(() => {
        btnSpan.textContent = 'Added!';
        btnIcon.className = 'fas fa-check';
        cartNotification.classList.add('show');
    }, 800);
});

// Image zoom on hover
productImage.addEventListener('mousemove', (e) => {
    const rect = productImage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    productImage.style.transformOrigin = `${x}% ${y}%`;
    productImage.style.transform = 'scale(1.5)';
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`<main class="product-page">`**: Semantic `<main>` element wraps the entire product layout. Using semantic HTML improves SEO and accessibility.
- **Two `<section>` elements**: The page is split into `product-image-section` and `product-details-section`, forming the two columns of our grid.
- **Image thumbnails**: Each thumbnail has a `data-img` attribute storing the full-size image URL. This is a common pattern for galleries where clicking a thumbnail changes the main image.
- **Size buttons with `data-size`**: Each size button stores its value in a `data-size` attribute, making it easy to read the selected size in JavaScript.
- **`disabled` attribute**: Size 12 has the HTML `disabled` attribute, which natively prevents clicking and tells screen readers the option is unavailable.
- **Color swatches using `--swatch`**: Each color button uses an inline CSS custom property (`style="--swatch: #color"`) to set its background color, avoiding repetitive CSS classes.

### CSS Styling
- **CSS Grid for layout**: `grid-template-columns: 1fr 1fr` creates a two-column layout where both columns take equal space. The `gap: 60px` provides breathing room between them.
- **`position: sticky`**: The image section uses `position: sticky; top: 40px` so it stays visible while the user scrolls through the product details.
- **Gradient text**: The price uses `background: var(--accent-gradient)` with `-webkit-background-clip: text` and `-webkit-text-fill-color: transparent` to create a gradient-colored text effect.
- **Size grid**: `grid-template-columns: repeat(4, 1fr)` creates a 4-column grid for size buttons, ensuring they're evenly distributed.
- **Active states**: The `.active` class adds a solid accent background, white text, and a subtle box-shadow glow to indicate the selected option.
- **Responsive breakpoint**: At `768px`, the grid switches to `grid-template-columns: 1fr` (single column), and `position: sticky` is removed so the image scrolls normally.

### JavaScript Logic
- **Size Selection**: Uses `querySelectorAll` with `:not(.disabled)` to exclude disabled buttons. On click, all buttons lose `active`, then the clicked one gains it — a classic "radio button" pattern for exclusive selection.
- **Color Selection**: Same pattern as sizes. Additionally updates the `colorName` text element with `btn.dataset.color` to show the selected color name.
- **Thumbnail Gallery**: On thumbnail click, the main image fades out (`opacity: 0`, `scale: 0.95`), then after 200ms, the `src` is swapped and the image fades back in.
- **Add to Cart Animation**: A multi-step animation: button text changes to "Adding..." with a spinner → after 800ms, changes to "Added!" with a checkmark → notification slides up → after 2500ms, everything resets.
- **Wishlist Toggle**: Toggles between `far fa-heart` (outline) and `fas fa-heart` (solid) with a pop-up scale animation on toggle.
- **Image Zoom**: On `mousemove`, calculates the cursor position as a percentage of the image dimensions. Sets `transformOrigin` to that percentage so the zoom centers on the cursor, then applies `scale(1.5)`.

### Key Concepts for Beginners
- **CSS Grid** for two-column layouts
- **`data-*` attributes** for storing data in HTML elements
- **CSS Custom Properties** with inline styles for dynamic colors
- **`position: sticky`** for scroll-aware positioning
- **Gradient text** with `background-clip: text`
- **Multi-step animations** with `setTimeout` chaining
- **Event delegation** vs. individual event listeners
- **Responsive design** with `@media` queries
