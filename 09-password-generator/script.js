// ========== Password Generator ==========
const passwordText = document.getElementById('password-text');
const copyBtn = document.getElementById('copy-btn');
const copyTooltip = document.getElementById('copy-tooltip');
const lengthSlider = document.getElementById('length-slider');
const lengthValue = document.getElementById('length-value');
const strengthFill = document.getElementById('strength-fill');
const strengthLabel = document.getElementById('strength-label');
const generateBtn = document.getElementById('generate-btn');

const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

// ===== Generate Password =====
function generatePassword() {
    const length = parseInt(lengthSlider.value);
    const options = {
        uppercase: document.getElementById('opt-uppercase').checked,
        lowercase: document.getElementById('opt-lowercase').checked,
        numbers: document.getElementById('opt-numbers').checked,
        symbols: document.getElementById('opt-symbols').checked
    };

    // Build character pool
    let pool = '';
    if (options.uppercase) pool += charSets.uppercase;
    if (options.lowercase) pool += charSets.lowercase;
    if (options.numbers) pool += charSets.numbers;
    if (options.symbols) pool += charSets.symbols;

    if (pool === '') {
        passwordText.textContent = 'Select at least one option';
        passwordText.style.color = '#ef4444';
        updateStrength('');
        return;
    }

    // Generate using crypto.getRandomValues for better randomness
    let password = '';
    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues);

    for (let i = 0; i < length; i++) {
        password += pool[randomValues[i] % pool.length];
    }

    // Ensure at least one char from each selected set
    let ensured = password.split('');
    let pos = 0;
    Object.keys(options).forEach(key => {
        if (options[key] && pos < length) {
            const set = charSets[key];
            const randIdx = randomValues[pos] % set.length;
            ensured[pos] = set[randIdx];
            pos++;
        }
    });

    // Shuffle using Fisher-Yates
    for (let i = ensured.length - 1; i > 0; i--) {
        const j = randomValues[i] % (i + 1);
        [ensured[i], ensured[j]] = [ensured[j], ensured[i]];
    }

    password = ensured.join('');

    // Animate the display
    passwordText.style.color = '';
    passwordText.style.opacity = '0';
    setTimeout(() => {
        passwordText.textContent = password;
        passwordText.style.opacity = '1';
    }, 150);

    updateStrength(password);

    // Spin the generate icon
    const icon = generateBtn.querySelector('i');
    icon.style.transform = 'rotate(540deg)';
    setTimeout(() => icon.style.transform = '', 500);
}

// ===== Password Strength =====
function updateStrength(password) {
    if (!password) {
        strengthFill.style.width = '0%';
        strengthLabel.textContent = '—';
        strengthLabel.style.color = '';
        return;
    }

    let score = 0;
    if (password.length >= 8) score += 1;
    if (password.length >= 12) score += 1;
    if (password.length >= 20) score += 1;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    if (password.length >= 16 && score >= 4) score += 1;

    let level, color, width;
    if (score <= 2) { level = 'Weak'; color = '#ef4444'; width = '25%'; }
    else if (score <= 3) { level = 'Fair'; color = '#fbbf24'; width = '50%'; }
    else if (score <= 5) { level = 'Good'; color = '#22d3ee'; width = '75%'; }
    else { level = 'Strong'; color = '#4ade80'; width = '100%'; }

    strengthFill.style.width = width;
    strengthFill.style.background = color;
    strengthFill.style.boxShadow = `0 0 10px ${color}40`;
    strengthLabel.textContent = level;
    strengthLabel.style.color = color;
}

// ===== Copy to Clipboard =====
copyBtn.addEventListener('click', async () => {
    const text = passwordText.textContent;
    if (!text || text === 'Click Generate' || text === 'Select at least one option') return;

    try {
        await navigator.clipboard.writeText(text);
        copyTooltip.classList.add('show');
        copyBtn.querySelector('i').className = 'fas fa-check';
        copyBtn.style.color = '#4ade80';

        setTimeout(() => {
            copyTooltip.classList.remove('show');
            copyBtn.querySelector('i').className = 'fas fa-copy';
            copyBtn.style.color = '';
        }, 2000);
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        copyTooltip.classList.add('show');
        setTimeout(() => copyTooltip.classList.remove('show'), 2000);
    }
});

// ===== Length Slider =====
lengthSlider.addEventListener('input', () => {
    lengthValue.textContent = lengthSlider.value;
    // Update slider track fill
    const percent = ((lengthSlider.value - lengthSlider.min) / (lengthSlider.max - lengthSlider.min)) * 100;
    lengthSlider.style.background = `linear-gradient(to right, #00f0ff ${percent}%, rgba(255,255,255,0.08) ${percent}%)`;
});

// Initial slider fill
const initPercent = ((lengthSlider.value - lengthSlider.min) / (lengthSlider.max - lengthSlider.min)) * 100;
lengthSlider.style.background = `linear-gradient(to right, #00f0ff ${initPercent}%, rgba(255,255,255,0.08) ${initPercent}%)`;

// ===== Generate Button =====
generateBtn.addEventListener('click', generatePassword);

// ===== Toggle change also regenerates =====
document.querySelectorAll('.option-item input').forEach(cb => {
    cb.addEventListener('change', () => {
        if (passwordText.textContent !== 'Click Generate') {
            generatePassword();
        }
    });
});

// Generate on load
generatePassword();
