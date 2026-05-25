# Challenge 4: Contact Form

## Problem Statement
Create a contact form with name, email, subject, and message fields, plus a submit button. Include validation states showing how error messages should appear. Focus on client-side validation and user feedback.

---

## Code

### HTML (`index.html`)
```html
<form class="contact-form" id="contact-form" novalidate>
    <div class="form-group" id="group-name">
        <label for="name" class="form-label">Full Name</label>
        <div class="input-wrapper">
            <i class="fas fa-user input-icon"></i>
            <input type="text" id="name" class="form-input" placeholder="John Doe" required minlength="2">
            <i class="fas fa-check-circle validation-icon success-icon"></i>
            <i class="fas fa-exclamation-circle validation-icon error-icon"></i>
        </div>
        <span class="error-message" id="error-name">Please enter your full name</span>
    </div>
    <!-- More fields... -->
    <button type="submit" class="submit-btn" id="submit-btn">
        <span class="btn-text">Send Message</span>
        <span class="btn-loader"><i class="fas fa-spinner fa-spin"></i></span>
    </button>
</form>
```

### CSS (`style.css`)
```css
/* Validation States */
.form-group.success .form-input {
    border-color: var(--success);
    background: var(--success-light);
}
.form-group.error .form-input {
    border-color: var(--error);
    animation: shake 0.4s ease;
}
@keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%, 60% { transform: translateX(-6px); }
    40%, 80% { transform: translateX(6px); }
}
.error-message {
    opacity: 0;
    max-height: 0;
    transition: all 0.3s;
}
.form-group.error .error-message {
    opacity: 1;
    max-height: 30px;
}
```

### JavaScript (`script.js`)
```javascript
const validators = {
    name: {
        validate: (value) => value.trim().length >= 2,
        message: 'Please enter your full name'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Please enter a valid email'
    }
};

function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const group = document.getElementById(`group-${fieldId}`);
    const isValid = validators[fieldId].validate(input.value);
    group.classList.toggle('success', isValid);
    group.classList.toggle('error', !isValid);
    return isValid;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;
    Object.keys(validators).forEach(id => {
        if (!validateField(id)) allValid = false;
    });
    if (allValid) { /* show success */ }
});
```

---

## Syntax & Solution Explanation

### HTML Structure
- **`novalidate` attribute**: Added to the `<form>` tag to disable the browser's built-in validation popups. This allows us to implement our own custom validation UI.
- **`<label for="name">`**: The `for` attribute links the label to the input via its `id`. Clicking the label focuses the input — essential for accessibility.
- **Validation icons**: Two icons are placed inside each input wrapper — a green checkmark (`.success-icon`) and a red exclamation (`.error-icon`). Both are hidden by default with `opacity: 0` and revealed based on the parent's validation class.
- **`required` and `minlength`**: HTML5 validation attributes are still present as fallback but are overridden by our JavaScript validation (thanks to `novalidate`).

### CSS Styling
- **Validation States**: Parent `.form-group` receives either `.success` or `.error` class. This single class change cascades to style the input border, background, label color, and show/hide the appropriate icon and error message. This is a powerful CSS pattern — controlling multiple elements from a single parent class.
- **Shake Animation**: When a field has an error, `animation: shake 0.4s ease` creates a horizontal shake. The `@keyframes` rapidly alternates `translateX(-6px)` and `translateX(6px)` to simulate shaking.
- **Error Message Animation**: Uses `max-height: 0` → `max-height: 30px` combined with `opacity` for a smooth reveal. This technique is used because CSS can't animate `height: auto`.
- **Focus Styles**: `box-shadow: 0 0 0 4px rgba(...)` creates a "focus ring" effect around the input, which is both visually appealing and accessible.
- **Loading Button**: `.submit-btn.loading` hides the text and icon, showing a spinner instead. `pointer-events: none` prevents double-clicking.

### JavaScript Logic
- **Validators Object**: Each field has a `validate` function and a `message`. This data-driven approach is cleaner than writing separate validation logic for each field.
- **Email Regex**: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` breaks down as:
  - `^[^\s@]+` — starts with one or more characters that aren't spaces or @
  - `@[^\s@]+` — followed by @ and more characters
  - `\.[^\s@]+$` — ends with a dot and more characters
  - This catches most invalid emails without being overly strict
- **Real-time Validation**: `input` event fires on every keystroke, providing instant feedback. `blur` event validates when the user leaves the field.
- **Lazy Validation**: The form only shows errors after the user starts typing or after the first submit attempt (`form.dataset.submitted`). This prevents showing errors on an untouched form.
- **Character Counter**: The `input` event on the message textarea counts characters, updates the display, and changes color at 80% capacity (yellow warning) and 100% (red, truncates input).
- **Submit Flow**: `e.preventDefault()` stops the form from actually submitting. After validation passes, a loading state is shown for 1.5 seconds (simulating an API call), then the form is hidden and a success state is shown.

### Key Concepts for Beginners
- **`novalidate`** to use custom validation over browser defaults
- **Regular expressions (regex)** for email validation
- **CSS `max-height` trick** for animating height
- **Cascading state classes** — one parent class controls multiple children
- **`@keyframes` shake animation** for error feedback
- **`e.preventDefault()`** to control form submission behavior
- **Data-driven validation** using an object map of rules
- **Lazy vs. eager validation** — when to show errors to the user
- **Loading states** with spinners and `pointer-events: none`
