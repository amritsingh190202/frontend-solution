# Challenge 13: Notifications

## Problem Statement
Build a dropdown-style notifications panel with different types (info, warning, success, error), read/unread states, timestamps, and a "mark all as read" action. Focus on polymorphic component rendering and batch updates.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Pattern: Polymorphic Rendering
```javascript
const typeIcons = { info: 'fa-info-circle', success: 'fa-check-circle', warning: 'fa-exclamation-triangle', error: 'fa-times-circle' };

notifList.innerHTML = notifications.map(n => `
    <div class="notif-item ${n.read ? '' : 'unread'}" data-type="${n.type}">
        <div class="notif-icon ${n.type}"><i class="${typeIcons[n.type]}"></i></div>
        <p>${n.message}</p>
    </div>
`).join('');
```

---

## Syntax & Solution Explanation

### CSS Styling
- **Type-based colored borders**: `.notif-item.unread[data-type="info"]::before { background: var(--info) }` uses an attribute selector combined with class to apply different left-border colors per notification type.
- **Badge animation**: The badge uses `animation: badgePop 0.3s` to scale from 0 to 1 when it appears.

### JavaScript Logic
- **Polymorphic rendering**: A single template handles all 4 notification types. The `typeIcons` object maps types to icon classes, and CSS classes handle the color differences. This avoids 4 separate rendering functions.
- **Batch update**: `markAllBtn` iterates through all notifications with `forEach(n => n.read = true)`, then re-renders. This is a batch state update.
- **Tab filtering**: Switches between "All" and "Unread" by filtering the notifications array before rendering.
- **Badge count**: `notifications.filter(n => !n.read).length` computes unread count. Badge is hidden when 0.

### Key Concepts for Beginners
- **Polymorphic component rendering** — one template, multiple types
- **Data attributes** (`data-type`) for CSS styling hooks
- **Batch operations** with `Array.forEach()`
- **Dropdown panel pattern** with click-outside-to-close
- **Badge counters** with conditional visibility
- **Read/unread state management**
