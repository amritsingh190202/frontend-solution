# Challenge 10: Dual Sign-Up

## Problem Statement
Create a sign-up page with two distinct paths (individuals vs. teams/businesses) using a split-screen responsive layout. Focus on conditional form rendering and designing for multiple user types.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Interaction Pattern
```javascript
// Select path → expand that side, collapse the other
selectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const path = btn.dataset.path;
        layout.className = `dual-layout selected-${path}`;
        section.querySelector('.path-content').style.display = 'none';
        section.querySelector('.path-form').classList.add('active');
    });
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **Two `path-section` containers**: Each contains both a `.path-content` (info/features) and a `.path-form` (registration form). Only one is visible at a time.
- **Different form fields per path**: Individual asks for name, email, role. Business adds company name, job title, and team size — demonstrating conditional rendering.

### CSS Styling
- **`grid-template-columns` animation**: The split screen starts as `1fr 1fr`. When a path is selected, it transitions to `1fr 0fr` or `0fr 1fr`, smoothly expanding one side. The `transition: all 0.5s` on the grid container animates this change.
- **Distinct color palettes**: Individual uses purple (`#6c63ff`), Business uses teal (`#2ec4b6`). Each path's focus states, icons, and buttons use their own color.
- **Mobile stacking**: At 900px, `grid-template-columns: 1fr !important` stacks the sections vertically. The unselected path gets `display: none`.

### JavaScript Logic
- **Path selection**: Changes the layout class to `selected-individual` or `selected-business`, which CSS uses to collapse one side. Hides the content and shows the form.
- **Back button**: Resets the layout class and restores both contents/forms to their default state.
- **Form-specific validation**: Each form validates independently, with different required fields.

### Key Concepts for Beginners
- **CSS Grid column transitions** for split-screen expansion
- **Conditional form rendering** — showing different fields for different user types
- **`grid-template-columns: 1fr 0fr`** for collapsing grid tracks
- **Distinct visual identities** per user path
- **Mobile-first responsive** with vertical stacking
