// ========== Profile Card JavaScript ==========

// DOM Elements
const followBtn = document.getElementById('follow-btn');
const btnText = followBtn.querySelector('.btn-text');
const btnIcon = followBtn.querySelector('.btn-icon');

// ========== Follow Button Toggle ==========
let isFollowing = false;

followBtn.addEventListener('click', () => {
    isFollowing = !isFollowing;

    if (isFollowing) {
        followBtn.classList.add('following');
        btnText.textContent = 'Following';
        btnIcon.className = 'fas fa-check btn-icon';

        // Animate the button with a pulse
        followBtn.style.animation = 'none';
        followBtn.offsetHeight; // Trigger reflow
        followBtn.style.animation = 'followPulse 0.4s ease';
    } else {
        followBtn.classList.remove('following');
        btnText.textContent = 'Follow';
        btnIcon.className = 'fas fa-user-plus btn-icon';
    }
});

// ========== Social Link Click Ripple Effect ==========
const socialLinks = document.querySelectorAll('.social-link');

socialLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            background: radial-gradient(circle, rgba(108, 99, 255, 0.4) 0%, transparent 70%);
            border-radius: inherit;
            animation: rippleEffect 0.6s ease-out forwards;
            pointer-events: none;
        `;
        link.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== Inject Keyframe Animations ==========
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes followPulse {
        0% { transform: scale(1); }
        50% { transform: scale(0.95); }
        100% { transform: scale(1); }
    }
    @keyframes rippleEffect {
        0% { transform: scale(0.5); opacity: 1; }
        100% { transform: scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(styleSheet);

// ========== Avatar Tilt Effect on Mouse Move ==========
const card = document.querySelector('.profile-card');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
});

card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
});
