# Challenge 9: Password Generator

## Problem Statement
Build a password generator with options for length, uppercase, lowercase, numbers, and special characters. Include a strength indicator and a copy-to-clipboard button. Focus on randomization logic and the Clipboard API.

---

## Code
See full files: `index.html`, `style.css`, `script.js`

### Key JavaScript
```javascript
// Cryptographically secure random generation
const randomValues = new Uint32Array(length);
crypto.getRandomValues(randomValues);
for (let i = 0; i < length; i++) {
    password += pool[randomValues[i] % pool.length];
}

// Copy to clipboard (async API with fallback)
await navigator.clipboard.writeText(text);
```

---

## Syntax & Solution Explanation

### HTML Structure
- **Range slider** (`<input type="range">`) for password length with `min="4"` and `max="64"`.
- **Toggle checkboxes** styled as switches (same pattern as Challenge 3).
- **Copy tooltip** — a `<span>` positioned above the copy button, shown/hidden via class toggle.

### CSS Styling
- **Neon/Cyber aesthetic**: Uses `text-shadow: 0 0 10px rgba(0,240,255,0.3)` for glowing text. The cyan (`#00f0ff`) and purple (`#a855f7`) color scheme creates a cyberpunk vibe.
- **Custom range slider**: `-webkit-appearance: none` removes default styling. The thumb is styled with a glowing `box-shadow`.
- **Dynamic track fill**: JavaScript updates the slider background with a linear gradient to show the filled portion.

### JavaScript Logic
- **`crypto.getRandomValues()`**: Uses the Web Crypto API for cryptographically secure random numbers, much better than `Math.random()` for security.
- **Character Pool**: Builds a string from selected character sets. Each password character is selected by `pool[randomValues[i] % pool.length]`.
- **Ensuring Character Diversity**: After generating, replaces the first few characters with one from each selected set, then shuffles with Fisher-Yates to ensure at least one character from each type.
- **Strength Scoring**: Awards points for length (8, 12, 20), mixed case, digits, symbols, and combined strength. Maps to Weak/Fair/Good/Strong.
- **Clipboard API**: `navigator.clipboard.writeText()` is the modern async API. A fallback using a temporary `<textarea>` and `document.execCommand('copy')` handles older browsers.

### Key Concepts for Beginners
- **`crypto.getRandomValues()`** for secure randomness
- **Character pool building** from options
- **Fisher-Yates shuffle** algorithm
- **`navigator.clipboard.writeText()`** — modern Clipboard API
- **Fallback patterns** for browser compatibility
- **Custom range slider** styling with `-webkit-appearance: none`
- **CSS `text-shadow`** for neon glow effects
- **Dynamic gradient backgrounds** for slider track fill
