// ========== Recipe Page JavaScript ==========

// ===== Step Completion Toggle =====
const steps = document.querySelectorAll('.step-item');

steps.forEach(step => {
    step.addEventListener('click', () => {
        step.classList.toggle('completed');

        const stepNumber = step.querySelector('.step-number');
        if (step.classList.contains('completed')) {
            stepNumber.innerHTML = '<i class="fas fa-check"></i>';
        } else {
            stepNumber.textContent = step.dataset.step;
        }
    });
});

// ===== Ingredient Checkbox Animation =====
const checkboxes = document.querySelectorAll('.ingredient-item input[type="checkbox"]');

checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const item = cb.closest('.ingredient-item');
        if (cb.checked) {
            item.style.transform = 'translateX(4px)';
            setTimeout(() => {
                item.style.transform = '';
            }, 200);
        }
    });
});

// ===== Servings Adjuster =====
const baseServings = 4;
let currentServings = 4;
const servingsCount = document.getElementById('servings-count');
const decreaseBtn = document.getElementById('decrease-servings');
const increaseBtn = document.getElementById('increase-servings');
const amounts = document.querySelectorAll('.amount');

// Store base amounts
const baseAmounts = [];
amounts.forEach(el => {
    const text = el.textContent;
    const num = parseFloat(text);
    const unit = text.replace(/[\d.]+/, '').trim();
    baseAmounts.push({ num, unit, element: el });
});

function updateServings(newServings) {
    if (newServings < 1 || newServings > 12) return;
    currentServings = newServings;
    servingsCount.textContent = `${currentServings} serving${currentServings > 1 ? 's' : ''}`;

    const ratio = currentServings / baseServings;

    baseAmounts.forEach(({ num, unit, element }) => {
        if (!isNaN(num)) {
            let newAmount = num * ratio;
            // Round to 1 decimal if needed
            newAmount = Math.round(newAmount * 10) / 10;
            // Remove trailing .0
            if (newAmount === Math.floor(newAmount)) {
                newAmount = Math.floor(newAmount);
            }
            element.textContent = `${newAmount}${unit ? ' ' + unit : ''}`;
        }
    });
}

decreaseBtn.addEventListener('click', () => updateServings(currentServings - 1));
increaseBtn.addEventListener('click', () => updateServings(currentServings + 1));

// ===== Scroll-based Hero Parallax =====
const hero = document.getElementById('hero');
const heroImage = hero.querySelector('.hero-image');

window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    if (scrolled < hero.offsetHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.querySelector('.hero-overlay').style.opacity = 1 - (scrolled / hero.offsetHeight) * 0.3;
    }
});

// ===== Animate Nutrition Bars on Scroll =====
const nutritionBars = document.querySelectorAll('.bar-fill');
let barsAnimated = false;

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !barsAnimated) {
            barsAnimated = true;
            nutritionBars.forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 100);
            });
        }
    });
}, { threshold: 0.5 });

const nutritionCard = document.querySelector('.nutrition-card');
if (nutritionCard) {
    observer.observe(nutritionCard);
}
