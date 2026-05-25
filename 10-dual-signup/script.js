// ========== Dual Sign-Up ==========
const layout = document.getElementById('dual-layout');
const selectBtns = document.querySelectorAll('.select-path-btn');
const backBtns = document.querySelectorAll('.back-btn');
const pathContents = document.querySelectorAll('.path-content');
const pathForms = document.querySelectorAll('.path-form');

// ===== Select Path =====
selectBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const path = btn.dataset.path;
        // Expand selected side
        layout.className = `dual-layout selected-${path}`;
        // Hide info, show form on selected path
        const section = document.getElementById(`${path}-path`);
        section.querySelector('.path-content').style.display = 'none';
        section.querySelector('.path-form').classList.add('active');
    });
});

// ===== Back Button =====
backBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        layout.className = 'dual-layout';
        pathContents.forEach(c => c.style.display = '');
        pathForms.forEach(f => f.classList.remove('active'));
    });
});

// ===== Form Submission =====
document.querySelectorAll('.path-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input[required]');
        let valid = true;
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#ef4444';
                valid = false;
            } else {
                input.style.borderColor = '';
            }
        });
        if (!valid) return;

        const btn = form.querySelector('.submit-btn');
        btn.textContent = 'Creating...';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = '✓ Account Created!';
            btn.style.background = '#4ade80';
        }, 1500);
    });
});
