// ========== News Slider ==========
const track = document.getElementById('slider-track');
const dotsContainer = document.getElementById('slider-dots');
const prevBtn = document.getElementById('slider-prev');
const nextBtn = document.getElementById('slider-next');
const progressFill = document.getElementById('progress-fill');
const container = document.getElementById('slider-container');

const slides = [
    { title: 'The Future of AI: How Machine Learning Is Reshaping Every Industry', category: 'Technology', excerpt: 'From healthcare to finance, artificial intelligence is fundamentally transforming how businesses operate. Experts predict that by 2030, AI will contribute $15.7 trillion to the global economy.', author: 'Sarah Mitchell', date: 'May 24, 2026', readTime: '8 min read', image: 'https://picsum.photos/1200/600?random=1' },
    { title: 'Sustainable Cities: The Rise of Green Architecture in Urban Design', category: 'Environment', excerpt: 'Urban planners worldwide are embracing biophilic design principles, integrating nature into city landscapes to combat climate change and improve quality of life for millions.', author: 'James Chen', date: 'May 23, 2026', readTime: '6 min read', image: 'https://picsum.photos/1200/600?random=2' },
    { title: 'Space Tourism Takes Off: First Commercial Flights to the Moon Announced', category: 'Science', excerpt: 'SpaceVentures Corp. has announced its first commercial lunar flights scheduled for 2028, marking a new era in space tourism that was once the domain of science fiction.', author: 'Elena Rodriguez', date: 'May 22, 2026', readTime: '5 min read', image: 'https://picsum.photos/1200/600?random=3' },
    { title: 'The Global Fitness Revolution: How Wearable Tech Changed Exercise Forever', category: 'Health', excerpt: 'Smart wearables have evolved from simple step counters to sophisticated health monitors, creating a data-driven approach to personal fitness that is saving lives.', author: 'David Park', date: 'May 21, 2026', readTime: '7 min read', image: 'https://picsum.photos/1200/600?random=4' },
    { title: 'Digital Nomads: Redefining Work-Life Balance Across Continents', category: 'Lifestyle', excerpt: 'A growing movement of remote workers are choosing to live and work from different countries, challenging traditional notions of careers and workplace culture.', author: 'Mia Thompson', date: 'May 20, 2026', readTime: '6 min read', image: 'https://picsum.photos/1200/600?random=5' },
];

let currentSlide = 0;
let autoplayInterval;
const AUTOPLAY_DELAY = 5000;

// ===== Build Slides =====
function buildSlides() {
    track.innerHTML = slides.map(slide => `
        <div class="slide">
            <img src="${slide.image}" alt="${slide.title}" class="slide-image" loading="lazy">
            <div class="slide-overlay">
                <div class="slide-content">
                    <span class="slide-category">${slide.category}</span>
                    <h2 class="slide-title">${slide.title}</h2>
                    <p class="slide-excerpt">${slide.excerpt}</p>
                    <div class="slide-meta">
                        <span><i class="fas fa-user"></i>${slide.author}</span>
                        <span><i class="fas fa-calendar"></i>${slide.date}</span>
                        <span><i class="fas fa-clock"></i>${slide.readTime}</span>
                    </div>
                    <button class="read-more-btn">Read Full Story <i class="fas fa-arrow-right"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    // Build dots
    dotsContainer.innerHTML = slides.map((_, i) => `
        <button class="dot ${i === 0 ? 'active' : ''}" data-index="${i}" aria-label="Slide ${i + 1}"></button>
    `).join('');

    // Dot click events
    document.querySelectorAll('.dot').forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.dataset.index));
            resetAutoplay();
        });
    });
}

// ===== Navigate =====
function goToSlide(index) {
    currentSlide = index;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    if (currentSlide >= slides.length) currentSlide = 0;

    // Move track
    track.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });

    // Re-animate slide content
    const activeSlideContent = track.children[currentSlide].querySelector('.slide-content');
    activeSlideContent.style.animation = 'none';
    activeSlideContent.offsetHeight; // Trigger reflow
    activeSlideContent.style.animation = 'slideUp 0.6s ease both';

    // Reset progress
    resetProgress();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

// ===== Progress Bar =====
function resetProgress() {
    progressFill.classList.add('reset');
    progressFill.style.width = '0%';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            progressFill.classList.remove('reset');
            progressFill.style.width = '100%';
        });
    });
}

// ===== Autoplay =====
function startAutoplay() {
    resetProgress();
    autoplayInterval = setInterval(() => {
        nextSlide();
    }, AUTOPLAY_DELAY);
}

function resetAutoplay() {
    clearInterval(autoplayInterval);
    startAutoplay();
}

// ===== Event Listeners =====
prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoplay();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoplay();
});

// Pause on hover
container.addEventListener('mouseenter', () => {
    clearInterval(autoplayInterval);
    progressFill.style.transitionPlayState = 'paused';
});

container.addEventListener('mouseleave', () => {
    startAutoplay();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { prevSlide(); resetAutoplay(); }
    if (e.key === 'ArrowRight') { nextSlide(); resetAutoplay(); }
});

// Touch swipe
let touchStartX = 0;
container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

container.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
        resetAutoplay();
    }
});

// ===== Initialize =====
buildSlides();
startAutoplay();
