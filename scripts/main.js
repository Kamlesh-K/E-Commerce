const products = [
    {
        id: 1,
        name: "Aether Pro Sneaker",
        price: 189.99,
        image: "assets/sneaker.png",
        description: "Experience ultimate comfort with our flagship Aether Pro Sneaker. Featuring kinetic cushioning and breathable stretch-knit fabric for the modern athlete."
    },
    {
        id: 2,
        name: "Aurum Minimalist Watch",
        price: 249.50,
        image: "assets/watch.png",
        description: "A statement of elegance. The Aurum features a precision Swiss movement housed in a surgical-grade steel case with a genuine Italian leather strap."
    },
    {
        id: 3,
        name: "Onyx Noise-Canceling Headphones",
        price: 329.00,
        image: "assets/headphones.png",
        description: "Silence the world. The Onyx Pro delivers industry-leading noise cancellation and 40 hours of high-fidelity audio on a single charge."
    },
    {
        id: 4,
        name: "Sonic Fabric Smart Speaker",
        price: 159.00,
        image: "assets/speaker.png",
        description: "Room-filling sound in a beautiful, minimalist package. The Sonic Speaker integrates seamlessly with your smart home using voice control and spatial audio."
    }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartCount();
});

// Render Product Cards
function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="card" onclick="openModal(${product.id})">
            <div class="card-img-container">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-content">
                <h3 class="card-title">${product.name}</h3>
                <div class="card-price">₹${product.price.toFixed(2)}</div>
                <button class="btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Modal Logic
const modal = document.getElementById('product-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalPrice = document.getElementById('modal-price');
const modalDesc = document.getElementById('modal-desc');
const modalAddBtn = document.getElementById('modal-add-btn');

function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    modalImg.src = product.image;
    modalTitle.textContent = product.name;
    modalPrice.textContent = `₹${product.price.toFixed(2)}`;
    modalDesc.textContent = product.description;

    // Set up add to cart button in modal
    modalAddBtn.onclick = () => {
        addToCart(product.id);
        closeModal();
    };

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.onclick = (event) => {
    if (event.target === modal) {
        closeModal();
    }
};

// Cart Logic
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast();
}

function updateCartCount() {
    const countElement = document.getElementById('cart-count');
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    countElement.textContent = totalCount;
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
