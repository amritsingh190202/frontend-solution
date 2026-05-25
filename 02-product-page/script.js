// ========== Product Page JavaScript ==========

// DOM Elements
const sizeButtons = document.querySelectorAll('.size-btn:not(.disabled)');
const colorButtons = document.querySelectorAll('.color-btn');
const colorName = document.getElementById('color-name');
const addToCartBtn = document.getElementById('add-to-cart');
const wishlistBtn = document.getElementById('wishlist-btn');
const cartNotification = document.getElementById('cart-notification');
const thumbnails = document.querySelectorAll('.thumbnail');
const productImage = document.getElementById('product-image');

// ========== Size Selector ==========
sizeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active from all
        sizeButtons.forEach(b => b.classList.remove('active'));
        // Add active to clicked
        btn.classList.add('active');
        
        // Add a subtle scale animation
        btn.style.transform = 'scale(0.9)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
    });
});

// ========== Color Selector ==========
colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        colorButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        colorName.textContent = btn.dataset.color;
    });
});

// ========== Thumbnail Gallery ==========
thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        
        // Fade transition for main image
        productImage.style.opacity = '0';
        productImage.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            productImage.src = thumb.dataset.img;
            productImage.style.opacity = '1';
            productImage.style.transform = 'scale(1)';
        }, 200);
    });
});

// ========== Add to Cart ==========
addToCartBtn.addEventListener('click', () => {
    // Button animation
    const btnSpan = addToCartBtn.querySelector('span');
    const btnIcon = addToCartBtn.querySelector('i');
    
    addToCartBtn.style.transform = 'scale(0.95)';
    btnSpan.textContent = 'Adding...';
    btnIcon.className = 'fas fa-spinner fa-spin';
    
    setTimeout(() => {
        btnSpan.textContent = 'Added!';
        btnIcon.className = 'fas fa-check';
        addToCartBtn.style.transform = 'scale(1)';
        
        // Show notification
        cartNotification.classList.add('show');
        
        setTimeout(() => {
            cartNotification.classList.remove('show');
            btnSpan.textContent = 'Add to Cart';
            btnIcon.className = 'fas fa-shopping-bag';
        }, 2500);
    }, 800);
});

// ========== Wishlist Toggle ==========
let isWishlisted = false;

wishlistBtn.addEventListener('click', () => {
    isWishlisted = !isWishlisted;
    const icon = wishlistBtn.querySelector('i');
    
    if (isWishlisted) {
        wishlistBtn.classList.add('active');
        icon.className = 'fas fa-heart';
        
        // Heart pop animation
        wishlistBtn.style.transform = 'scale(1.2)';
        setTimeout(() => {
            wishlistBtn.style.transform = 'scale(1)';
        }, 200);
    } else {
        wishlistBtn.classList.remove('active');
        icon.className = 'far fa-heart';
    }
});

// ========== Image Zoom on Hover ==========
const imageSection = document.getElementById('image-section');

productImage.addEventListener('mousemove', (e) => {
    const rect = productImage.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    productImage.style.transformOrigin = `${x}% ${y}%`;
    productImage.style.transform = 'scale(1.5)';
});

productImage.addEventListener('mouseleave', () => {
    productImage.style.transformOrigin = 'center center';
    productImage.style.transform = 'scale(1)';
});
