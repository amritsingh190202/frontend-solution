# Challenge 5: Recipe Page

## Problem Statement
Build a recipe detail page with a hero image, ingredient list, step-by-step instructions, and nutritional information. Focus on content-heavy page structure, lists, and readable typography.

---

## Code

### HTML (`index.html`)
```html
<header class="hero">
    <img src="https://picsum.photos/1200/600" alt="Thai Basil Chicken" class="hero-image">
    <div class="hero-overlay">
        <div class="hero-content">
            <span class="recipe-category">Asian Cuisine</span>
            <h1 class="recipe-title">Spicy Thai Basil Chicken</h1>
            <div class="recipe-meta">
                <div class="meta-item"><i class="fas fa-clock"></i><span>25 min</span></div>
                <div class="meta-item"><i class="fas fa-utensils"></i><span>4 servings</span></div>
            </div>
        </div>
    </div>
</header>
<main class="recipe-content">
    <div class="content-grid">
        <aside class="ingredients-section"><!-- ingredients --></aside>
        <section class="instructions-section"><!-- steps --></section>
    </div>
</main>
```

### CSS (`style.css`)
```css
.hero { position: relative; height: 60vh; overflow: hidden; }
.hero-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(15,15,15,1) 0%, transparent 100%);
}
.content-grid {
    display: grid;
    grid-template-columns: 350px 1fr;
    gap: 32px;
}
.ingredient-item input[type="checkbox"] {
    appearance: none;
    width: 20px; height: 20px;
    border: 2px solid var(--border);
    border-radius: 6px;
}
input:checked + label {
    text-decoration: line-through;
    opacity: 0.5;
}
```

### JavaScript (`script.js`)
```javascript
// Servings adjuster
function updateServings(newServings) {
    const ratio = newServings / baseServings;
    baseAmounts.forEach(({ num, unit, element }) => {
        element.textContent = `${Math.round(num * ratio * 10) / 10}${unit}`;
    });
}

// Step completion
steps.forEach(step => {
    step.addEventListener('click', () => {
        step.classList.toggle('completed');
    });
});

// Parallax hero
window.addEventListener('scroll', () => {
    heroImage.style.transform = `translateY(${scrollY * 0.3}px)`;
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`<header class="hero">`**: The hero section uses a semantic `<header>` element. It contains a full-width image and an overlay div with gradient for text readability.
- **`<aside>` for ingredients**: Ingredients are secondary to the main instructions, making `<aside>` semantically correct.
- **Custom checkboxes**: Each ingredient has an `<input type="checkbox">` paired with a `<label>` using `for`/`id` linking. The native checkbox is hidden with `appearance: none` and replaced with custom styling.
- **`data-step` attribute**: Each step item stores its number in a data attribute, making it easy to restore the number when toggling completion.

### CSS Styling
- **Hero Image Overlay**: A `linear-gradient(to top, rgba(15,15,15,1) 0%, transparent 100%)` creates a fade from solid dark at the bottom to transparent at the top, ensuring text is readable over any image.
- **Two-column Grid**: `grid-template-columns: 350px 1fr` gives the ingredients a fixed width and lets instructions fill remaining space. This ensures the ingredient sidebar stays a consistent, readable width.
- **Custom Checkboxes**: `appearance: none` removes default browser styling. We then add our own `width`, `height`, `border`, and `border-radius`. The `:checked` state changes background color, and `::after` pseudo-element adds a checkmark.
- **Typography**: Two font families are used — `Playfair Display` (serif) for headings creates an editorial feel, while `Inter` (sans-serif) for body text ensures readability.
- **Nutrition Bars**: Each bar uses an inline CSS variable `--bar-color` for its fill color, keeping the HTML declarative and the CSS generic.

### JavaScript Logic
- **Servings Adjuster**: Stores base amounts when the page loads. When servings change, calculates a `ratio` (new/base) and multiplies each base amount. `Math.round(x * 10) / 10` rounds to one decimal place.
- **Step Completion**: Clicking a step toggles `.completed` class. When completed, the step number is replaced with a checkmark icon, and the step fades.
- **Parallax Effect**: On `scroll`, the hero image's `translateY` is set to `scrollY * 0.3`, making it scroll at 30% speed for a subtle parallax. We only apply this when `scrollY < hero.offsetHeight` for performance.
- **Intersection Observer**: Monitors the nutrition card's visibility. When it enters the viewport (threshold 0.5 = 50% visible), the bars animate from `width: 0%` to their target width. The `barsAnimated` flag prevents re-animation.

### Key Concepts for Beginners
- **Hero image with gradient overlay** for text readability
- **CSS `appearance: none`** for custom form controls
- **`::after` pseudo-element** for custom checkbox checkmarks
- **Two-font typography** (serif headings + sans-serif body)
- **Inline CSS variables** (`--bar-color`) for component-specific theming
- **`IntersectionObserver`** for scroll-triggered animations
- **Parallax scrolling** with `transform: translateY()`
- **Data-driven calculations** (servings ratio)
- **Semantic HTML** (`<header>`, `<aside>`, `<main>`, `<section>`)
