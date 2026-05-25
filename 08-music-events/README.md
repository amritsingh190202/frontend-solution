# Challenge 8: Music Events

## Problem Statement
Create an events listing page with cards showing date, venue, artist, and ticket availability. Include filtering by date and category, plus a detail view. Focus on data-driven UI and structured data presentation.

---

## Code
See the full source files: `index.html`, `style.css`, `script.js`

### Key HTML Pattern
```html
<div class="filters-bar">
    <button class="filter-btn active" data-category="all">All</button>
    <button class="filter-btn" data-category="rock">🎸 Rock</button>
</div>
<main class="events-grid" id="events-grid"><!-- Rendered by JS --></main>
```

### Key CSS Pattern
```css
.events-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
.ticket-status.available { background: rgba(74,222,128,0.12); color: #4ade80; }
.ticket-status.limited { background: rgba(251,191,36,0.12); color: #fbbf24; }
.ticket-status.sold-out { background: rgba(239,68,68,0.12); color: #ef4444; }
```

### Key JavaScript Pattern
```javascript
const events = [{ id:1, title:"...", category:"electronic", date:"2026-06-15", price:75, status:"available" }];
function renderEvents(filteredEvents) {
    eventsGrid.innerHTML = filteredEvents.map(event => `<div class="event-card">...</div>`).join('');
}
function getFilteredEvents() {
    const category = document.querySelector('.filter-btn.active').dataset.category;
    return events.filter(e => category === 'all' || e.category === category);
}
```

---

## Syntax & Solution Explanation

### HTML Structure
- **Empty `<main>` container**: The events grid starts empty — JavaScript renders cards dynamically from data. This is the "data-driven UI" pattern.
- **Filter buttons with `data-category`**: Each filter stores its category value, making filtering logic clean and extensible.
- **Native `<select>` for dates**: Since date filtering has a linear list of options, a native dropdown works well here.

### CSS Styling
- **`repeat(auto-fill, minmax(320px, 1fr))`**: Creates a responsive grid that automatically adjusts column count. Cards are at least 320px wide but grow to fill space.
- **Status badges with conditional colors**: `.available`, `.limited`, `.sold-out` classes use matching color schemes with semi-transparent backgrounds.
- **Date badge overlay**: Positioned absolutely over the card image with `backdrop-filter: blur(10px)` for a frosted glass look.

### JavaScript Logic
- **Data Array**: All events are stored in a JavaScript array of objects. This simulates data from an API.
- **Template Literals for Rendering**: `.map()` transforms each event object into an HTML card string. `.join('')` concatenates them into one string for `innerHTML`.
- **Multi-Criteria Filtering**: `getFilteredEvents()` chains filter conditions — category AND date range. `Array.filter()` returns only matching events.
- **Date Calculations**: `new Date(event.date)` parses ISO date strings. Date comparison uses week/month boundaries.
- **Dynamic Modal**: `openModal(id)` finds the event by ID, builds the modal HTML, and injects it. This avoids having 10 hidden modals in the DOM.

### Key Concepts for Beginners
- **Data-driven UI** — rendering HTML from JavaScript arrays
- **Template literals** with `${}` for dynamic HTML
- **`.filter()` and `.map()`** for array transformation
- **Category filtering** with `data-*` attributes
- **Date range filtering** with `Date` objects
- **Dynamic modal content** — building HTML on demand
- **Auto-fill CSS Grid** for responsive card layouts
- **Status-based conditional styling**
