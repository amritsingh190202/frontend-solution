// ========== Shopping Cart ==========
let cart = [
    { id: 1, name: 'Wireless Headphones Pro', variant: 'Midnight Black / Over-Ear', price: 199.99, quantity: 1, image: 'https://picsum.photos/200/200?random=1' },
    { id: 2, name: 'Ergonomic Keyboard', variant: 'White / Mechanical / RGB', price: 149.99, quantity: 2, image: 'https://picsum.photos/200/200?random=2' },
    { id: 3, name: 'Ultra-Wide Monitor 34"', variant: 'Silver / 144Hz / Curved', price: 599.99, quantity: 1, image: 'https://picsum.photos/200/200?random=3' },
];

const TAX_RATE = 0.08;
const FREE_SHIPPING_THRESHOLD = 100;
const SHIPPING_COST = 9.99;

const cartItemsEl = document.getElementById('cart-items');
const emptyCartEl = document.getElementById('empty-cart');
const itemCountEl = document.getElementById('item-count');
const subtotalEl = document.getElementById('subtotal');
const shippingEl = document.getElementById('shipping');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('total');

// ===== Render Cart =====
function renderCart() {
    if (cart.length === 0) {
        cartItemsEl.style.display = 'none';
        emptyCartEl.style.display = 'block';
        document.querySelector('.section-header').style.display = 'none';
    } else {
        cartItemsEl.style.display = 'flex';
        emptyCartEl.style.display = 'none';
        document.querySelector('.section-header').style.display = 'flex';
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    itemCountEl.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="item-image">
            <div class="item-details">
                <h3>${item.name}</h3>
                <p class="item-variant">${item.variant}</p>
                <span class="item-price">$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div class="item-actions">
                <div class="quantity-control">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
                <button class="remove-btn" data-id="${item.id}">
                    <i class="fas fa-trash-alt"></i> Remove
                </button>
            </div>
        </div>
    `).join('');

    updateSummary();
    attachCartEvents();
}

// ===== Update Order Summary =====
function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + shipping + tax;

    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    shippingEl.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
    shippingEl.style.color = shipping === 0 ? '#4ade80' : '';
    taxEl.textContent = `$${tax.toFixed(2)}`;
    totalEl.textContent = `$${total.toFixed(2)}`;
}

// ===== Cart Events =====
function attachCartEvents() {
    // Quantity buttons
    document.querySelectorAll('.qty-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const action = btn.dataset.action;
            const item = cart.find(i => i.id === id);
            if (!item) return;

            if (action === 'increase') {
                item.quantity = Math.min(item.quantity + 1, 99);
            } else {
                if (item.quantity <= 1) {
                    removeItem(id);
                    return;
                }
                item.quantity--;
            }
            renderCart();
        });
    });

    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            removeItem(parseInt(btn.dataset.id));
        });
    });
}

function removeItem(id) {
    const card = document.querySelector(`.cart-item[data-id="${id}"]`);
    if (card) {
        card.classList.add('removing');
        setTimeout(() => {
            cart = cart.filter(i => i.id !== id);
            renderCart();
        }, 300);
    }
}

// ===== Promo Code =====
const promoBtn = document.getElementById('promo-btn');
const promoInput = document.getElementById('promo-input');

promoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (code === 'SAVE10') {
        promoBtn.textContent = '✓ Applied';
        promoBtn.style.background = '#4ade80';
        promoBtn.style.color = '#000';
        promoBtn.style.borderColor = '#4ade80';
        promoInput.disabled = true;
    } else {
        promoBtn.textContent = 'Invalid';
        promoBtn.style.background = 'rgba(239,68,68,0.15)';
        promoBtn.style.color = '#ef4444';
        setTimeout(() => {
            promoBtn.textContent = 'Apply';
            promoBtn.style.background = '';
            promoBtn.style.color = '';
        }, 1500);
    }
});

// ===== Checkout =====
document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    const btn = document.getElementById('checkout-btn');
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Order Placed!';
        btn.style.background = '#4ade80';
    }, 2000);
});

// Initial render
renderCart();
