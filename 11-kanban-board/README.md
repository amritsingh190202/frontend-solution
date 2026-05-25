# Challenge 11: Kanban Board

## Problem Statement
Build a Kanban task board with "To Do," "In Progress," and "Done" columns. Tasks should be draggable between columns. Focus on the HTML Drag and Drop API and state management across multiple lists.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key Drag-and-Drop Pattern
```javascript
card.addEventListener('dragstart', (e) => {
    card.classList.add('dragging');
    e.dataTransfer.setData('text/plain', card.dataset.id);
});

list.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const afterElement = getDragAfterElement(list, e.clientY);
    const dragging = document.querySelector('.dragging');
    if (afterElement) list.insertBefore(dragging, afterElement);
    else list.appendChild(dragging);
});

list.addEventListener('drop', (e) => {
    const taskId = parseInt(e.dataTransfer.getData('text/plain'));
    task.status = list.dataset.status;
    renderTasks();
});
```

---

## Syntax & Solution Explanation

### JavaScript Logic
- **HTML Drag and Drop API**: Uses native `draggable="true"` attribute. `dragstart` sets the data, `dragover` allows dropping (`e.preventDefault()`), and `drop` reads the data and updates state.
- **`getDragAfterElement()`**: Finds which existing card the dragged card should be placed before, based on the mouse Y position. Uses `reduce()` to find the closest element below the cursor.
- **State Management**: A central `tasks` array holds all task data. Every change (add, delete, move) updates this array, then `renderTasks()` re-renders everything. This "single source of truth" pattern keeps data and UI synchronized.
- **CRUD Operations**: Add (push to array), Delete (filter out), Move (update status property).

### Key Concepts for Beginners
- **HTML Drag and Drop API** (`draggable`, `dragstart`, `dragover`, `drop`)
- **`e.dataTransfer`** for passing data during drag
- **`e.preventDefault()`** in `dragover` to allow drops
- **Single source of truth** — one data array drives the entire UI
- **`Array.filter()`** for deletion
- **`Array.find()`** for locating items by ID
- **Keyboard events** (`Enter`, `Escape`) for form interaction
