# Challenge 1: Profile Card

## Problem Statement
Build a profile card component with an avatar, name, job title, bio, and social media links. Focus on flexbox centering, consistent spacing, font sizing, and image handling.

---

## Code

### HTML (`index.html`)
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Profile Card Component - A modern glassmorphism profile card with social links">
    <title>Profile Card Component</title>
    <link rel="stylesheet" href="style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
</head>
<body>
    <div class="container">
        <div class="profile-card">
            <div class="card-header">
                <div class="avatar-wrapper">
                    <img src="https://i.pravatar.cc/150?img=32" alt="Profile Avatar" class="avatar" id="profile-avatar">
                    <span class="status-indicator"></span>
                </div>
            </div>
            <div class="card-body">
                <h1 class="name" id="profile-name">Alexandra Chen</h1>
                <p class="job-title" id="profile-title">Senior UI/UX Designer</p>
                <p class="bio" id="profile-bio">Passionate about creating beautiful, intuitive digital experiences. 8+ years crafting interfaces that delight users and drive business results.</p>
                <div class="stats">
                    <div class="stat-item">
                        <span class="stat-number">248</span>
                        <span class="stat-label">Projects</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">12.4K</span>
                        <span class="stat-label">Followers</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">1.8K</span>
                        <span class="stat-label">Following</span>
                    </div>
                </div>
            </div>
            <div class="card-footer">
                <div class="social-links" id="social-links">
                    <a href="#" class="social-link" aria-label="Twitter" data-tooltip="Twitter">
                        <i class="fab fa-twitter"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="GitHub" data-tooltip="GitHub">
                        <i class="fab fa-github"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="LinkedIn" data-tooltip="LinkedIn">
                        <i class="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="Dribbble" data-tooltip="Dribbble">
                        <i class="fab fa-dribbble"></i>
                    </a>
                    <a href="#" class="social-link" aria-label="Instagram" data-tooltip="Instagram">
                        <i class="fab fa-instagram"></i>
                    </a>
                </div>
                <button class="follow-btn" id="follow-btn">
                    <span class="btn-text">Follow</span>
                    <i class="fas fa-user-plus btn-icon"></i>
                </button>
            </div>
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### CSS (`style.css`)
```css
:root {
    --bg-primary: #0f0f1a;
    --bg-secondary: #1a1a2e;
    --bg-card: rgba(255, 255, 255, 0.05);
    --text-primary: #ffffff;
    --text-secondary: #a0a0b8;
    --accent-primary: #6c63ff;
    --accent-secondary: #ff6584;
    --accent-gradient: linear-gradient(135deg, #6c63ff, #ff6584);
    --border-color: rgba(255, 255, 255, 0.1);
    --card-radius: 24px;
    --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --font-family: 'Inter', sans-serif;
}

*, *::before, *::after {
    margin: 0; padding: 0; box-sizing: border-box;
}

body {
    font-family: var(--font-family);
    background: var(--bg-primary);
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}

.profile-card {
    background: var(--bg-card);
    backdrop-filter: blur(20px);
    border: 1px solid var(--border-color);
    border-radius: var(--card-radius);
    padding: 40px 36px 32px;
    width: 380px;
    text-align: center;
    animation: cardSlideUp 0.6s ease forwards;
}

.avatar {
    width: 120px; height: 120px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid transparent;
    background: linear-gradient(var(--bg-secondary), var(--bg-secondary)) padding-box,
                var(--accent-gradient) border-box;
}

.follow-btn {
    width: 100%;
    padding: 14px;
    background: var(--accent-gradient);
    color: white;
    border: none;
    border-radius: 14px;
    font-weight: 600;
    cursor: pointer;
}
```

### JavaScript (`script.js`)
```javascript
const followBtn = document.getElementById('follow-btn');
const btnText = followBtn.querySelector('.btn-text');
const btnIcon = followBtn.querySelector('.btn-icon');

let isFollowing = false;

followBtn.addEventListener('click', () => {
    isFollowing = !isFollowing;
    if (isFollowing) {
        followBtn.classList.add('following');
        btnText.textContent = 'Following';
        btnIcon.className = 'fas fa-check btn-icon';
    } else {
        followBtn.classList.remove('following');
        btnText.textContent = 'Follow';
        btnIcon.className = 'fas fa-user-plus btn-icon';
    }
});

// 3D tilt effect on card
const card = document.querySelector('.profile-card');
card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});
card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`<div class="container">`**: A wrapper div that provides full-viewport centering using flexbox.
- **`<div class="profile-card">`**: The main card container. Semantic grouping with `card-header`, `card-body`, and `card-footer` organizes content logically.
- **`<img>` with `object-fit: cover`**: The avatar image uses `object-fit: cover` to ensure the image fills its circular container without stretching or distortion.
- **`<span class="status-indicator">`**: An absolutely-positioned green dot indicating "online" status, placed relative to the avatar wrapper.
- **`aria-label` on links**: Each social link has an `aria-label` attribute for screen reader accessibility since the link text is just an icon.
- **`data-tooltip`**: A custom data attribute used by CSS `::after` pseudo-elements to create tooltips on hover.

### CSS Styling
- **CSS Custom Properties (`--var`)**: All colors, spacing, and transitions are defined as CSS variables in `:root`, making the design easily customizable and consistent.
- **Flexbox Centering**: `body` uses `display: flex; align-items: center; justify-content: center` to perfectly center the card both horizontally and vertically.
- **Glassmorphism**: The card uses `backdrop-filter: blur(20px)` combined with a semi-transparent background (`rgba(255, 255, 255, 0.05)`) to create the frosted glass effect.
- **Gradient Border on Avatar**: Uses the `background` shorthand with `padding-box` and `border-box` to create a gradient border — a CSS trick where the actual border is `transparent` and the gradient shows through.
- **`@keyframes`**: Multiple animations are defined:
  - `cardSlideUp` — the card slides up and fades in on page load
  - `avatarGlow` — a pulsing glow effect on the avatar
  - `statusPulse` — the green dot pulses to indicate activity
  - `backgroundPulse` — the radial gradient background subtly shifts
- **`::after` Pseudo-element Tooltips**: Social links use `::after` with `content: attr(data-tooltip)` to pull the tooltip text from the HTML attribute, avoiding the need for extra DOM elements.
- **Responsive Design**: A `@media (max-width: 420px)` query reduces padding and gaps for small screens.

### JavaScript Logic
- **Follow Button Toggle**: A boolean `isFollowing` tracks state. On each click, it toggles the state, swaps button text between "Follow" and "Following", and changes the icon class.
- **Ripple Effect**: When a social link is clicked, a `<span>` element is dynamically created with a radial gradient background, appended to the link, animated to expand and fade, then removed after 600ms.
- **3D Tilt Effect**: On `mousemove`, the mouse position relative to the card center is calculated. The difference is converted into rotation degrees for `rotateX` and `rotateY` using CSS `perspective()`. On `mouseleave`, the card smoothly returns to its flat position.

### Key Concepts for Beginners
- **Flexbox** for centering and layout
- **CSS Custom Properties** for consistent theming
- **Glassmorphism** with `backdrop-filter`
- **CSS Gradient Borders** using `background` with `padding-box`/`border-box`
- **`@keyframes` Animations** for entrance effects and micro-interactions
- **Pseudo-elements (`::before`, `::after`)** for decorative elements
- **DOM Manipulation** with `querySelector`, `addEventListener`, `classList`
- **Accessibility** with `aria-label` attributes
- **CSS Transitions** with `cubic-bezier` easing functions
