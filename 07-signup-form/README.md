# Challenge 7: Sign-Up Form

## Problem Statement
Build a registration form with email, password, confirm password fields, social login buttons, and inline validation. Handle password matching, email regex, error states, and success states.

---

## Code

### HTML (`index.html`)
```html
<div class="signup-layout">
    <div class="branding-section"><!-- Branding with gradient & features --></div>
    <div class="form-section">
        <div class="social-login">
            <button class="social-btn google-btn"><i class="fab fa-google"></i> Google</button>
            <button class="social-btn github-btn"><i class="fab fa-github"></i> GitHub</button>
            <button class="social-btn twitter-btn"><i class="fab fa-twitter"></i> Twitter</button>
        </div>
        <div class="divider"><span>or continue with email</span></div>
        <form id="signup-form" novalidate>
            <div class="form-group" id="group-password">
                <input type="password" id="signup-password" placeholder="Min. 8 chars" required>
                <button type="button" class="toggle-password"><i class="fas fa-eye"></i></button>
                <div class="password-strength">
                    <div class="strength-bars"><!-- 4 bars --></div>
                    <span class="strength-text">Password strength</span>
                </div>
            </div>
        </form>
    </div>
</div>
```

### CSS (`style.css`)
```css
.signup-layout { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
.strength-weak .strength-bar:nth-child(1) { background: var(--error); }
.strength-fair .strength-bar:nth-child(1),
.strength-fair .strength-bar:nth-child(2) { background: var(--warn); }
.strength-strong .strength-bar { background: var(--success); }
```

### JavaScript (`script.js`)
```javascript
function checkPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score <= 1 ? 'weak' : score <= 2 ? 'fair' : score <= 3 ? 'good' : 'strong';
}
```

---

## Syntax & Solution Explanation

### HTML Structure
- **Split-screen layout**: `grid-template-columns: 1fr 1fr` divides the page into branding (left) and form (right) halves.
- **`novalidate`**: Disables built-in browser validation so we can implement custom feedback.
- **Toggle password button**: `type="button"` prevents the button from submitting the form when clicked.
- **Password strength bars**: Four empty `div` elements are styled as progress bars — CSS classes control how many are filled.

### CSS Styling
- **Animated background shapes**: Large circles with `border-radius: 50%` and `opacity: 0.08` create subtle floating orbs in the branding section using a `float` keyframe animation.
- **Password strength visualization**: Uses CSS class cascading — e.g., `.strength-fair .strength-bar:nth-child(1), .strength-fair .strength-bar:nth-child(2)` colors the first two bars yellow.
- **Custom checkbox**: The native checkbox is hidden with `display: none`. The `.checkmark` span is styled as a visible checkbox, and `:checked + .checkmark` styles the checked state.
- **Divider with text**: Flexbox with `::before` and `::after` pseudo-elements creating lines (`height: 1px; background: var(--border)`) with text in between.

### JavaScript Logic
- **Password Strength Scoring**: Awards points for length (8+, 12+), mixed case, numbers, and special characters. Maps scores to levels: ≤1=weak, ≤2=fair, ≤3=good, 4+=strong.
- **Password Visibility Toggle**: `input.type = 'password'` ↔ `'text'` switches visibility. The icon changes between `fa-eye` and `fa-eye-slash` to indicate the current state.
- **Password Matching**: The confirm field validator compares against `passwordInput.value`. When the password changes, it re-validates the confirm field (if it has content).
- **Form Submission**: Iterates all required inputs (except checkboxes) and validates each. Separately checks the terms checkbox. Only proceeds if everything is valid.

### Key Concepts for Beginners
- **Split-screen layout** with CSS Grid
- **Password strength meter** with multi-criteria scoring
- **Toggle password visibility** (`input.type` switching)
- **Password matching validation** (cross-field dependency)
- **Custom checkboxes** with hidden native inputs
- **Social login button patterns**
- **CSS animated background decorations**
- **Regex for validation**: `/[A-Z]/`, `/\d/`, `/[^A-Za-z0-9]/`
