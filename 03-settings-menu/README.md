# Challenge 3: Settings Menu

## Problem Statement
Build a settings panel with toggle switches, dropdown selectors, and grouped preference sections in a sidebar-style menu. Focus on custom form controls, CSS toggles, and managing UI state.

---

## Code

### HTML (`index.html`)
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Settings Menu</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
    <div class="settings-layout">
        <aside class="sidebar">
            <nav class="sidebar-nav">
                <a href="#general" class="nav-item active" data-section="general">
                    <i class="fas fa-sliders-h"></i><span>General</span>
                </a>
                <a href="#appearance" class="nav-item" data-section="appearance">
                    <i class="fas fa-palette"></i><span>Appearance</span>
                </a>
                <!-- more nav items... -->
            </nav>
        </aside>
        <main class="settings-content">
            <section class="settings-section active" id="general">
                <div class="setting-item">
                    <div class="setting-info">
                        <span class="setting-label">Auto-save</span>
                        <span class="setting-desc">Automatically save changes</span>
                    </div>
                    <label class="toggle-switch">
                        <input type="checkbox" checked>
                        <span class="toggle-slider"></span>
                    </label>
                </div>
            </section>
        </main>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### CSS (`style.css`)
```css
/* Toggle Switch - Pure CSS */
.toggle-switch {
    position: relative;
    width: 48px;
    height: 26px;
    cursor: pointer;
}
.toggle-switch input { opacity: 0; width: 0; height: 0; }
.toggle-slider {
    position: absolute;
    inset: 0;
    background: var(--bg-tertiary);
    border-radius: 26px;
    transition: all 0.3s;
}
.toggle-slider::before {
    content: '';
    position: absolute;
    width: 20px; height: 20px;
    left: 2px; bottom: 2px;
    background: var(--text-secondary);
    border-radius: 50%;
    transition: all 0.3s;
}
input:checked + .toggle-slider {
    background: var(--accent);
}
input:checked + .toggle-slider::before {
    transform: translateX(22px);
    background: white;
}

/* Custom Dropdown */
.custom-select { position: relative; }
.select-options {
    position: absolute;
    opacity: 0; visibility: hidden;
    transform: translateY(-8px);
    transition: all 0.3s;
}
.custom-select.open .select-options {
    opacity: 1; visibility: visible;
    transform: translateY(0);
}
```

### JavaScript (`script.js`)
```javascript
// Sidebar navigation
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const target = item.dataset.section;
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

// Custom select dropdown
trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    select.classList.toggle('open');
});

// Close on outside click
document.addEventListener('click', () => {
    customSelects.forEach(s => s.classList.remove('open'));
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`<aside class="sidebar">`**: The sidebar is a semantic `<aside>` element since it contains supplementary navigation, not the main content.
- **`data-section` attributes**: Each nav link stores which settings section it should show. This creates a clean mapping between navigation and content without relying on URL hash changes.
- **`<label class="toggle-switch">`**: Wrapping a hidden `<input type="checkbox">` inside a `<label>` means clicking anywhere on the styled toggle triggers the checkbox. This is the foundation of pure CSS toggle switches.
- **Custom select vs native `<select>`**: Instead of a native `<select>` element (which is notoriously hard to style), we build our own using `<div>` elements. This gives us full control over appearance and animation.

### CSS Styling
- **Toggle Switch (Pure CSS)**:
  1. The `<input>` is hidden with `opacity: 0; width: 0; height: 0;`
  2. `.toggle-slider` acts as the track (the background pill shape)
  3. `.toggle-slider::before` acts as the thumb (the circular knob)
  4. `input:checked + .toggle-slider` uses the **adjacent sibling combinator** (`+`) — when the checkbox is checked, it styles the slider immediately after it
  5. `transform: translateX(22px)` moves the thumb to the right when checked
- **Custom Select Animation**: Uses `opacity`, `visibility`, and `transform` together. `visibility: hidden` (not `display: none`) allows the transition to animate smoothly.
- **Sidebar Layout**: `position: fixed` keeps the sidebar in place while content scrolls. The main content gets `margin-left: 280px` to accommodate the sidebar width.
- **Responsive Collapse**: At 768px, the sidebar shrinks to 72px (icon-only mode) by hiding text elements with `display: none`.

### JavaScript Logic
- **Section Switching**: When a nav item is clicked, `e.preventDefault()` stops the default anchor behavior. We read `item.dataset.section` to find the target section ID, then toggle `active` classes on both the nav and the sections.
- **Custom Select Logic**:
  - `e.stopPropagation()` prevents the click from bubbling up to the document listener (which would immediately close the dropdown)
  - A global `document.addEventListener('click')` closes all dropdowns when clicking anywhere outside — this is the standard "click outside to close" pattern
- **Save Bar**: A sticky bottom bar that appears when any setting changes. `showSaveBar()` is called from both toggle `change` events and dropdown option clicks.
- **State Management**: `initialStates` object stores the original checked state of all toggles. The Reset button restores them. The Save button updates `initialStates` with current values.

### Key Concepts for Beginners
- **Pure CSS toggle switches** using hidden checkboxes and the `:checked` selector
- **Adjacent sibling combinator** (`+`) for state-based styling
- **Custom dropdown menus** replacing native `<select>` elements
- **`e.stopPropagation()`** and event bubbling concepts
- **Click outside to close** pattern with document-level listeners
- **Fixed sidebar layout** with responsive collapse
- **State management** — tracking and restoring form states
- **CSS transitions** with `opacity`, `visibility`, and `transform` for smooth animations
