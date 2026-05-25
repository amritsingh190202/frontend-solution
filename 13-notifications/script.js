// ========== Notifications Panel ==========
const bellBtn = document.getElementById('bell-btn');
const badge = document.getElementById('badge');
const panel = document.getElementById('notification-panel');
const notifList = document.getElementById('notification-list');
const markAllBtn = document.getElementById('mark-all-btn');
const tabBtns = document.querySelectorAll('.tab-btn');

let currentFilter = 'all';

const typeIcons = {
    info: 'fas fa-info-circle',
    success: 'fas fa-check-circle',
    warning: 'fas fa-exclamation-triangle',
    error: 'fas fa-times-circle'
};

let notifications = [
    { id: 1, type: 'success', message: '<strong>Deployment successful!</strong> Your project v2.4.1 has been deployed to production.', time: '2 min ago', read: false },
    { id: 2, type: 'info', message: '<strong>New comment</strong> on your pull request "Feature: User Authentication".', time: '15 min ago', read: false },
    { id: 3, type: 'warning', message: '<strong>Storage limit</strong> — You\'ve used 85% of your allocated storage space.', time: '1 hour ago', read: false },
    { id: 4, type: 'error', message: '<strong>Build failed!</strong> Pipeline #1847 failed on the "test" stage.', time: '2 hours ago', read: false },
    { id: 5, type: 'info', message: '<strong>Team invitation</strong> — Sarah invited you to join the "Design System" workspace.', time: '3 hours ago', read: false },
    { id: 6, type: 'success', message: '<strong>Payment received</strong> — Invoice #4521 has been paid ($249.00).', time: '5 hours ago', read: true },
    { id: 7, type: 'info', message: '<strong>System update</strong> — Scheduled maintenance window tonight at 2:00 AM UTC.', time: '8 hours ago', read: true },
    { id: 8, type: 'warning', message: '<strong>SSL Certificate</strong> expires in 14 days. Renew it soon to avoid downtime.', time: '1 day ago', read: true },
];

// ===== Toggle Panel =====
bellBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && !bellBtn.contains(e.target)) {
        panel.classList.remove('open');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') panel.classList.remove('open');
});

// ===== Render Notifications =====
function renderNotifications() {
    let filtered = notifications;
    if (currentFilter === 'unread') {
        filtered = notifications.filter(n => !n.read);
    }

    if (filtered.length === 0) {
        notifList.innerHTML = '<div class="empty-notif"><i class="fas fa-bell-slash"></i><p>No notifications</p></div>';
    } else {
        notifList.innerHTML = filtered.map(n => `
            <div class="notif-item ${n.read ? '' : 'unread'}" data-id="${n.id}" data-type="${n.type}">
                <div class="notif-icon ${n.type}"><i class="${typeIcons[n.type]}"></i></div>
                <div class="notif-content">
                    <p class="notif-message">${n.message}</p>
                    <span class="notif-time">${n.time}</span>
                </div>
                <span class="notif-dot"></span>
            </div>
        `).join('');
    }

    // Update badge
    const unreadCount = notifications.filter(n => !n.read).length;
    if (unreadCount > 0) {
        badge.textContent = unreadCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }

    // Click to mark as read
    document.querySelectorAll('.notif-item').forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            const notif = notifications.find(n => n.id === id);
            if (notif && !notif.read) {
                notif.read = true;
                renderNotifications();
            }
        });
    });
}

// ===== Mark All as Read =====
markAllBtn.addEventListener('click', () => {
    notifications.forEach(n => n.read = true);
    renderNotifications();
    markAllBtn.textContent = '✓ All read';
    setTimeout(() => {
        markAllBtn.textContent = 'Mark all as read';
    }, 1500);
});

// ===== Tab Filtering =====
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderNotifications();
    });
});

// Initial render
renderNotifications();
