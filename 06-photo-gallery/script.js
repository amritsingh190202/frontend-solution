// ========== Photo Gallery JavaScript ==========

const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxCounter = document.getElementById('lightbox-counter');

let currentIndex = 0;
const totalImages = galleryItems.length;

// ===== Collect all image sources =====
const imageSources = [];
galleryItems.forEach(item => {
    const img = item.querySelector('img');
    imageSources.push(img.src);
});

// ===== Open Lightbox =====
function openLightbox(index) {
    currentIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ===== Close Lightbox =====
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== Update Lightbox Image =====
function updateLightboxImage() {
    lightboxImage.classList.add('loading');
    
    // Get full-size version (replace dimensions)
    const fullSrc = imageSources[currentIndex].replace(/\/\d+\/\d+/, '/1200/800');
    
    const tempImg = new Image();
    tempImg.onload = () => {
        lightboxImage.src = fullSrc;
        lightboxImage.alt = `Photo ${currentIndex + 1}`;
        lightboxImage.classList.remove('loading');
    };
    tempImg.onerror = () => {
        lightboxImage.src = imageSources[currentIndex];
        lightboxImage.classList.remove('loading');
    };
    tempImg.src = fullSrc;
    
    lightboxCounter.textContent = `${currentIndex + 1} / ${totalImages}`;
}

// ===== Navigate =====
function nextImage() {
    currentIndex = (currentIndex + 1) % totalImages;
    updateLightboxImage();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + totalImages) % totalImages;
    updateLightboxImage();
}

// ===== Event Listeners =====

// Click gallery item to open
galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index));
});

// Close button
lightboxClose.addEventListener('click', closeLightbox);

// Click backdrop to close
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
    }
});

// Navigation buttons
lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    nextImage();
});

lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    prevImage();
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    switch (e.key) {
        case 'Escape':
            closeLightbox();
            break;
        case 'ArrowRight':
            nextImage();
            break;
        case 'ArrowLeft':
            prevImage();
            break;
    }
});

// ===== Touch/Swipe Support =====
let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

lightbox.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const swipeDistance = touchStartX - touchEndX;

    if (Math.abs(swipeDistance) > 50) {
        if (swipeDistance > 0) {
            nextImage();
        } else {
            prevImage();
        }
    }
});
