let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', () => {
    renderCart();
    updateCartCount();
});

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div style="text-align: center; padding: 4rem 0;">
                <p style="color: var(--text-muted); font-size: 1.2rem; margin-bottom: 2rem;">Your cart is empty.</p>
                <a href="index.html" class="btn" style="display: inline-block; width: auto; padding: 1rem 2.5rem;">Continue Shopping</a>
            </div>
        `;
        cartSummary.innerHTML = '';
        return;
    }

    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p style="color: var(--text-muted)">Quantity: ${item.quantity}</p>
            </div>
            <div style="text-align: right;">
                <div class="card-price">₹${(item.price * item.quantity).toFixed(2)}</div>
                <button class="cart-remove" onclick="removeItem(${index})">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartSummary.innerHTML = `
        <h3>Total Bill: ₹${total.toFixed(2)}</h3>
        <button class="btn" onclick="alert('Proceeding to checkout...')">Checkout Now</button>
    `;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    countElement.textContent = totalCount;
}
