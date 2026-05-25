// ========== Kanban Board ==========
let tasks = [
    { id: 1, title: 'Design homepage wireframe', priority: 'high', status: 'todo' },
    { id: 2, title: 'Set up project repository', priority: 'medium', status: 'todo' },
    { id: 3, title: 'Create color palette', priority: 'low', status: 'todo' },
    { id: 4, title: 'Implement user authentication', priority: 'high', status: 'in-progress' },
    { id: 5, title: 'Write API documentation', priority: 'medium', status: 'in-progress' },
    { id: 6, title: 'Configure CI/CD pipeline', priority: 'medium', status: 'done' },
    { id: 7, title: 'Initial project setup', priority: 'low', status: 'done' },
];

let nextId = 8;

// ===== Render All Tasks =====
function renderTasks() {
    ['todo', 'in-progress', 'done'].forEach(status => {
        const list = document.getElementById(`list-${status}`);
        const statusTasks = tasks.filter(t => t.status === status);

        list.innerHTML = statusTasks.map(task => `
            <div class="task-card" draggable="true" data-id="${task.id}">
                <p class="task-title">${task.title}</p>
                <div class="task-footer">
                    <span class="priority-badge ${task.priority}">${task.priority}</span>
                    <button class="delete-task" data-id="${task.id}" aria-label="Delete task"><i class="fas fa-trash-alt"></i></button>
                </div>
            </div>
        `).join('');

        // Update count
        document.getElementById(`count-${status}`).textContent = statusTasks.length;
    });

    // Attach drag events
    attachDragEvents();
    attachDeleteEvents();
}

// ===== Drag and Drop =====
function attachDragEvents() {
    const cards = document.querySelectorAll('.task-card');
    const lists = document.querySelectorAll('.task-list');

    cards.forEach(card => {
        card.addEventListener('dragstart', (e) => {
            card.classList.add('dragging');
            e.dataTransfer.setData('text/plain', card.dataset.id);
            e.dataTransfer.effectAllowed = 'move';
        });

        card.addEventListener('dragend', () => {
            card.classList.remove('dragging');
            lists.forEach(list => list.classList.remove('drag-over'));
        });
    });

    lists.forEach(list => {
        list.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            list.classList.add('drag-over');

            // Insert position indicator
            const afterElement = getDragAfterElement(list, e.clientY);
            const dragging = document.querySelector('.dragging');
            if (dragging) {
                if (afterElement) {
                    list.insertBefore(dragging, afterElement);
                } else {
                    list.appendChild(dragging);
                }
            }
        });

        list.addEventListener('dragleave', (e) => {
            if (!list.contains(e.relatedTarget)) {
                list.classList.remove('drag-over');
            }
        });

        list.addEventListener('drop', (e) => {
            e.preventDefault();
            list.classList.remove('drag-over');
            const taskId = parseInt(e.dataTransfer.getData('text/plain'));
            const newStatus = list.dataset.status;

            // Update task status in data
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                task.status = newStatus;
                renderTasks();
            }
        });
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.task-card:not(.dragging)')];

    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset, element: child };
        }
        return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// ===== Delete Tasks =====
function attachDeleteEvents() {
    document.querySelectorAll('.delete-task').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const card = btn.closest('.task-card');
            card.style.transform = 'translateX(100%)';
            card.style.opacity = '0';
            setTimeout(() => {
                tasks = tasks.filter(t => t.id !== id);
                renderTasks();
            }, 300);
        });
    });
}

// ===== Add Task =====
document.querySelectorAll('.add-task-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const status = btn.dataset.status;
        const form = document.getElementById(`form-${status}`);
        const input = document.getElementById(`input-${status}`);
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
        if (form.style.display === 'block') input.focus();
    });
});

document.querySelectorAll('.btn-confirm').forEach(btn => {
    btn.addEventListener('click', () => {
        const status = btn.dataset.status;
        const input = document.getElementById(`input-${status}`);
        const priority = document.getElementById(`priority-${status}`).value;
        const title = input.value.trim();

        if (!title) { input.style.borderColor = '#ef4444'; return; }

        tasks.push({ id: nextId++, title, priority, status });
        input.value = '';
        document.getElementById(`form-${status}`).style.display = 'none';
        renderTasks();
    });
});

document.querySelectorAll('.btn-cancel').forEach(btn => {
    btn.addEventListener('click', () => {
        const status = btn.dataset.status;
        document.getElementById(`form-${status}`).style.display = 'none';
        document.getElementById(`input-${status}`).value = '';
    });
});

// Enter key to submit
document.querySelectorAll('.task-input').forEach(input => {
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const status = input.id.replace('input-', '');
            document.querySelector(`.btn-confirm[data-status="${status}"]`).click();
        }
        if (e.key === 'Escape') {
            const status = input.id.replace('input-', '');
            document.querySelector(`.btn-cancel[data-status="${status}"]`).click();
        }
    });
});

// Initial render
renderTasks();
