// ========== Sign-Up Form JavaScript ==========
const form = document.getElementById('signup-form');
const passwordInput = document.getElementById('signup-password');
const confirmInput = document.getElementById('confirm-password');
const strengthContainer = document.getElementById('password-strength');
const strengthText = document.getElementById('strength-text');
const submitBtn = document.getElementById('submit-btn');
const successOverlay = document.getElementById('success-overlay');

// ===== Toggle Password Visibility =====
document.querySelectorAll('.toggle-password').forEach(btn => {
    btn.addEventListener('click', () => {
        const input = btn.previousElementSibling;
        const icon = btn.querySelector('i');
        if (input.type === 'password') {
            input.type = 'text';
            icon.className = 'fas fa-eye-slash';
        } else {
            input.type = 'password';
            icon.className = 'fas fa-eye';
        }
    });
});

// ===== Validation Rules =====
function validateName(value) {
    if (value.length < 2) return { valid: false, message: 'Name must be at least 2 characters' };
    return { valid: true };
}

function validateEmail(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(value)) return { valid: false, message: 'Please enter a valid email address' };
    return { valid: true };
}

function validatePassword(value) {
    if (value.length < 8) return { valid: false, message: 'Password must be at least 8 characters' };
    return { valid: true };
}

function validateConfirm(value) {
    if (value !== passwordInput.value) return { valid: false, message: 'Passwords do not match' };
    if (value.length === 0) return { valid: false, message: 'Please confirm your password' };
    return { valid: true };
}

const fieldValidators = {
    'fullname': validateName,
    'signup-email': validateEmail,
    'signup-password': validatePassword,
    'confirm-password': validateConfirm
};

// ===== Inline Validation =====
function validateField(input) {
    const id = input.id;
    const group = input.closest('.form-group');
    const errorSpan = group.querySelector('.field-error');
    const validator = fieldValidators[id];

    if (!validator || input.value === '') {
        group.classList.remove('valid', 'invalid');
        if (errorSpan) errorSpan.textContent = '';
        return input.value !== '';
    }

    const result = validator(input.value);

    if (result.valid) {
        group.classList.remove('invalid');
        group.classList.add('valid');
        if (errorSpan) errorSpan.textContent = '';
        return true;
    } else {
        group.classList.remove('valid');
        group.classList.add('invalid');
        if (errorSpan) errorSpan.textContent = result.message;
        return false;
    }
}

// Real-time validation
Object.keys(fieldValidators).forEach(id => {
    const input = document.getElementById(id);
    if (!input) return;

    input.addEventListener('input', () => {
        if (input.value.length > 0) validateField(input);
        else input.closest('.form-group').classList.remove('valid', 'invalid');
    });

    input.addEventListener('blur', () => {
        if (input.value.length > 0) validateField(input);
    });
});

// ===== Password Strength Meter =====
function checkPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 1) return { level: 'weak', text: 'Weak', class: 'strength-weak' };
    if (score <= 2) return { level: 'fair', text: 'Fair', class: 'strength-fair' };
    if (score <= 3) return { level: 'good', text: 'Good', class: 'strength-good' };
    return { level: 'strong', text: 'Strong', class: 'strength-strong' };
}

passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;

    // Remove all strength classes
    strengthContainer.classList.remove('strength-weak', 'strength-fair', 'strength-good', 'strength-strong');

    if (password.length === 0) {
        strengthText.textContent = 'Password strength';
        return;
    }

    const strength = checkPasswordStrength(password);
    strengthContainer.classList.add(strength.class);
    strengthText.textContent = strength.text;

    // Re-validate confirm if it has a value
    if (confirmInput.value.length > 0) {
        validateField(confirmInput);
    }
});

// ===== Form Submission =====
form.addEventListener('submit', (e) => {
    e.preventDefault();

    let allValid = true;
    const inputs = form.querySelectorAll('input[required]:not([type="checkbox"])');

    inputs.forEach(input => {
        if (!validateField(input)) {
            allValid = false;
        }
    });

    // Check terms checkbox
    const termsCheckbox = document.getElementById('agree-terms');
    if (!termsCheckbox.checked) {
        allValid = false;
        termsCheckbox.closest('.checkbox-wrapper').style.color = '#ef4444';
        setTimeout(() => {
            termsCheckbox.closest('.checkbox-wrapper').style.color = '';
        }, 2000);
    }

    if (!allValid) {
        const firstError = form.querySelector('.form-group.invalid input');
        if (firstError) firstError.focus();
        return;
    }

    // Loading state
    submitBtn.classList.add('loading');

    // Simulate API call
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        successOverlay.classList.add('show');
    }, 1500);
});

// ===== Social Login Buttons =====
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 150);
    });
});
