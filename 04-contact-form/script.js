// ========== Contact Form JavaScript ==========

const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const successState = document.getElementById('success-state');
const resetBtn = document.getElementById('reset-btn');
const charCount = document.getElementById('char-count');
const messageInput = document.getElementById('message');

// ===== Validation Rules =====
const validators = {
    name: {
        validate: (value) => value.trim().length >= 2,
        message: 'Please enter your full name (at least 2 characters)'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Please enter a valid email address'
    },
    subject: {
        validate: (value) => value.trim().length >= 3,
        message: 'Please enter a subject (at least 3 characters)'
    },
    message: {
        validate: (value) => value.trim().length >= 10,
        message: 'Please enter a message (at least 10 characters)'
    }
};

// ===== Validate Single Field =====
function validateField(fieldId) {
    const input = document.getElementById(fieldId);
    const group = document.getElementById(`group-${fieldId}`);
    const value = input.value;

    // Don't validate empty fields until submission
    if (value === '' && !form.dataset.submitted) {
        group.classList.remove('success', 'error');
        return false;
    }

    const isValid = validators[fieldId].validate(value);

    if (isValid) {
        group.classList.remove('error');
        group.classList.add('success');
    } else {
        group.classList.remove('success');
        group.classList.add('error');
    }

    return isValid;
}

// ===== Real-time Validation on Input =====
Object.keys(validators).forEach(fieldId => {
    const input = document.getElementById(fieldId);

    input.addEventListener('input', () => {
        // Only show validation after user has started typing
        if (input.value.length > 0 || form.dataset.submitted) {
            validateField(fieldId);
        }
    });

    input.addEventListener('blur', () => {
        if (input.value.length > 0) {
            validateField(fieldId);
        }
    });
});

// ===== Character Counter =====
messageInput.addEventListener('input', () => {
    const count = messageInput.value.length;
    const max = 500;
    charCount.textContent = `${count}/${max}`;

    if (count > max) {
        charCount.style.color = '#ef4444';
        messageInput.value = messageInput.value.substring(0, max);
        charCount.textContent = `${max}/${max}`;
    } else if (count > max * 0.8) {
        charCount.style.color = '#fbbf24';
    } else {
        charCount.style.color = '';
    }
});

// ===== Form Submission =====
form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.dataset.submitted = 'true';

    // Validate all fields
    let allValid = true;
    Object.keys(validators).forEach(fieldId => {
        const isValid = validateField(fieldId);
        if (!isValid) allValid = false;
    });

    if (!allValid) {
        // Focus on first invalid field
        const firstError = form.querySelector('.form-group.error .form-input');
        if (firstError) firstError.focus();
        return;
    }

    // Show loading state
    submitBtn.classList.add('loading');

    // Simulate API call
    setTimeout(() => {
        submitBtn.classList.remove('loading');
        form.style.display = 'none';
        successState.classList.add('show');
    }, 1500);
});

// ===== Reset Form =====
resetBtn.addEventListener('click', () => {
    form.reset();
    form.dataset.submitted = '';
    charCount.textContent = '0/500';
    charCount.style.color = '';

    // Clear validation states
    document.querySelectorAll('.form-group').forEach(group => {
        group.classList.remove('success', 'error');
    });

    // Show form, hide success
    successState.classList.remove('show');
    form.style.display = 'flex';
});

// ===== Input Focus Animation =====
document.querySelectorAll('.form-input').forEach(input => {
    input.addEventListener('focus', () => {
        input.closest('.input-wrapper').style.transform = 'scale(1.01)';
    });

    input.addEventListener('blur', () => {
        input.closest('.input-wrapper').style.transform = 'scale(1)';
    });
});
