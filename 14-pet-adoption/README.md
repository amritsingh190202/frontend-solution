# Challenge 14: Pet Adoption

## Problem Statement
Create a pet adoption listing page with animal cards showing photos, breeds, ages, and status. Include multi-criteria filters (species, age, availability) and handle empty states when no results match.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Pattern: Multi-Criteria Filtering
```javascript
function getFilters() {
    const species = [...document.querySelectorAll('.species-filter:checked')].map(c => c.value);
    const ages = [...document.querySelectorAll('.age-filter:checked')].map(c => c.value);
    const statuses = [...document.querySelectorAll('.status-filter:checked')].map(c => c.value);
    return { species, ages, statuses };
}

const filtered = pets.filter(pet =>
    species.includes(pet.species) &&
    ages.includes(pet.age) &&
    statuses.includes(pet.status)
);
```

---

## Syntax & Solution Explanation

### CSS Styling
- **Warm color palette**: Unlike the dark themes in previous challenges, this uses a warm, inviting light theme (`#faf7f2` background, `#e07c4c` accent) appropriate for a pet adoption site.
- **Custom checkboxes**: Same hidden-input + styled-span pattern, but with a warm accent color.

### JavaScript Logic
- **Multi-criteria AND filtering**: All three filter dimensions (species, age, status) use `Array.includes()` checks combined with `&&`. A pet must match at least one checked option in EACH dimension.
- **`Set` for liked pets**: `new Set()` stores liked pet IDs. `Set.has()`, `.add()`, and `.delete()` provide O(1) lookup and toggle operations.
- **Empty state**: When `filtered.length === 0`, the grid is hidden and a friendly "No pets found" message is shown with a reset button.
- **Spread + map for checked values**: `[...document.querySelectorAll(':checked')].map(c => c.value)` converts a NodeList of checked checkboxes into an array of their values.

### Key Concepts for Beginners
- **Multi-criteria filtering** with `Array.filter()` and `Array.includes()`
- **`Set` data structure** for unique value tracking
- **Empty state handling** — showing alternative UI when no results match
- **Light theme design** — warm, friendly color palettes
- **Custom checkboxes** with CSS
- **`[...NodeList]`** spread syntax to convert to array
