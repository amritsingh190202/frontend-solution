// ========== Settings Menu JavaScript ==========

// ===== Sidebar Navigation =====
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.settings-section');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const target = item.dataset.section;

        // Update active nav
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');

        // Show target section
        sections.forEach(s => s.classList.remove('active'));
        document.getElementById(target).classList.add('active');
    });
});

// ===== Custom Select Dropdowns =====
const customSelects = document.querySelectorAll('.custom-select');

customSelects.forEach(select => {
    const trigger = select.querySelector('.select-trigger');
    const options = select.querySelectorAll('.select-option');
    const triggerText = trigger.querySelector('span');

    // Toggle dropdown
    trigger.addEventListener('click', (e) => {
        e.stopPropagation();

        // Close other open selects
        customSelects.forEach(s => {
            if (s !== select) s.classList.remove('open');
        });

        select.classList.toggle('open');
    });

    // Option selection
    options.forEach(option => {
        option.addEventListener('click', () => {
            // Update selected state
            options.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');

            // Update trigger text
            triggerText.textContent = option.textContent;

            // Close dropdown
            select.classList.remove('open');

            // Show save bar
            showSaveBar();
        });
    });
});

// Close dropdowns when clicking outside
document.addEventListener('click', () => {
    customSelects.forEach(s => s.classList.remove('open'));
});

// ===== Toggle Switches =====
const toggles = document.querySelectorAll('.toggle-switch input');

toggles.forEach(toggle => {
    toggle.addEventListener('change', () => {
        showSaveBar();

        // Add a subtle animation to the parent setting item
        const settingItem = toggle.closest('.setting-item');
        settingItem.style.background = 'rgba(108, 99, 255, 0.05)';
        setTimeout(() => {
            settingItem.style.background = '';
        }, 300);
    });
});

// ===== Save Bar =====
const saveBar = document.getElementById('save-bar');
const btnSave = document.getElementById('btn-save');
const btnReset = document.getElementById('btn-reset');

// Store initial states for reset
const initialStates = {};
toggles.forEach(toggle => {
    initialStates[toggle.id] = toggle.checked;
});

function showSaveBar() {
    saveBar.classList.add('visible');
}

function hideSaveBar() {
    saveBar.classList.remove('visible');
}

btnSave.addEventListener('click', () => {
    // Simulate saving
    btnSave.textContent = 'Saving...';
    btnSave.disabled = true;

    setTimeout(() => {
        btnSave.textContent = 'Saved!';
        btnSave.style.background = '#4ade80';

        // Update initial states
        toggles.forEach(toggle => {
            initialStates[toggle.id] = toggle.checked;
        });

        setTimeout(() => {
            hideSaveBar();
            btnSave.textContent = 'Save Changes';
            btnSave.style.background = '';
            btnSave.disabled = false;
        }, 1000);
    }, 800);
});

btnReset.addEventListener('click', () => {
    // Restore initial states
    toggles.forEach(toggle => {
        toggle.checked = initialStates[toggle.id];
    });

    hideSaveBar();
});

// ===== Action Buttons =====
const btnExport = document.getElementById('btn-export');
const btnDelete = document.getElementById('btn-delete');

btnExport.addEventListener('click', () => {
    const originalHTML = btnExport.innerHTML;
    btnExport.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Exporting...';
    btnExport.disabled = true;

    setTimeout(() => {
        btnExport.innerHTML = '<i class="fas fa-check"></i> Done!';
        btnExport.style.color = '#4ade80';
        btnExport.style.borderColor = '#4ade80';

        setTimeout(() => {
            btnExport.innerHTML = originalHTML;
            btnExport.style.color = '';
            btnExport.style.borderColor = '';
            btnExport.disabled = false;
        }, 1500);
    }, 1500);
});

btnDelete.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
        btnDelete.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deleting...';
        btnDelete.disabled = true;

        setTimeout(() => {
            btnDelete.innerHTML = '<i class="fas fa-times"></i> Cancelled';
            btnDelete.disabled = false;

            setTimeout(() => {
                btnDelete.innerHTML = '<i class="fas fa-trash"></i> Delete';
            }, 1500);
        }, 1500);
    }
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        customSelects.forEach(s => s.classList.remove('open'));
    }
});
