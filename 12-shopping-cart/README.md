# Challenge 12: Shopping Cart

## Problem Statement
Create a shopping cart page with product cards, quantity controls, item removal, and a dynamic price total. Focus on derived state, array manipulation, and keeping data/UI in sync.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Pattern: Derived State
```javascript
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    // Update DOM...
}
```

---

## Syntax & Solution Explanation

### JavaScript Logic
- **Derived State**: Subtotal, tax, shipping, and total are never stored — they're computed from the cart array every time. This eliminates synchronization bugs where stored values might get out of sync.
- **`Array.reduce()`**: `cart.reduce((sum, item) => sum + item.price * item.quantity, 0)` iterates through all items, accumulating the total. The `0` is the initial value.
- **Quantity Controls**: `Math.min(item.quantity + 1, 99)` caps the maximum. When decreasing to 0, the item is removed instead.
- **Remove Animation**: The card gets `.removing` class (CSS `transform: translateX(100%); opacity: 0`), waits 300ms for the animation, then actually removes from the array and re-renders.
- **Promo Code**: A simple string comparison (`code === 'SAVE10'`) with visual feedback. In production, this would be validated server-side.

### Key Concepts for Beginners
- **Derived state** — computing values from data instead of storing them
- **`Array.reduce()`** for summing values
- **`Array.filter()`** for removing items
- **Slide-out animations** on removal with `setTimeout`
- **Empty state handling** — showing alternative UI when cart is empty
- **`toFixed(2)`** for currency formatting
- **`position: sticky`** for the order summary sidebar
