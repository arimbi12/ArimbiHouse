// ===== DATA =====
const products = [
    {
        id: 1,
        name: "Sofa Minimalis Scandinavia",
        category: "ruang-tamu",
        categoryDisplay: "Ruang Tamu",
        price: 8500000,
        originalPrice: 10000000,
        image: "🛋️",
        badge: "Best Seller",
        description: "Sofa minimalis dengan desain Scandinavian yang elegan. Dibuat dengan bahan berkualitas tinggi untuk kenyamanan maksimal.",
        features: [
            "Rangka kayu solid premium",
            "Busa high density untuk kenyamanan",
            "Kain anti noda mudah dibersihkan",
            "Garansi 2 tahun",
            "Kapasitas 3 orang"
        ]
    },
    {
        id: 2,
        name: "Meja Kopi Industrial",
        category: "ruang-tamu",
        categoryDisplay: "Ruang Tamu",
        price: 2800000,
        originalPrice: 3500000,
        image: "☕",
        badge: "Diskon 20%",
        description: "Meja kopi dengan desain industrial modern. Kombinasi kayu jati dan besi tempa yang kokoh.",
        features: [
            "Kayu jati solid",
            "Rangka besi anti karat",
            "Finishing natural",
            "Mudah dirakit",
            "Dimensi: 120x60x45 cm"
        ]
    },
    {
        id: 3,
        name: "Tempat Tidur King Size Modern",
        category: "kamar-tidur",
        categoryDisplay: "Kamar Tidur",
        price: 12500000,
        originalPrice: 15000000,
        image: "🛏️",
        badge: "Premium",
        description: "Tempat tidur king size dengan headboard berlapis busa empuk dan desain modern minimalis.",
        features: [
            "Ukuran king size 180x200 cm",
            "Headboard berlapis busa",
            "Rangka kayu mahoni",
            "Termasuk divan",
            "Garansi 5 tahun"
        ]
    },
    {
        id: 4,
        name: "Lemari Pakaian 4 Pintu",
        category: "kamar-tidur",
        categoryDisplay: "Kamar Tidur",
        price: 7800000,
        originalPrice: 9000000,
        image: "🚪",
        badge: null,
        description: "Lemari pakaian 4 pintu dengan cermin dan laci. Kapasitas besar untuk menyimpan semua koleksi pakaian Anda.",
        features: [
            "4 pintu dengan cermin",
            "8 laci penyimpanan",
            "Gantungan baju built-in",
            "Material particle board premium",
            "Dimensi: 200x60x220 cm"
        ]
    },
    {
        id: 5,
        name: "Meja Makan Set 6 Kursi",
        category: "dapur",
        categoryDisplay: "Dapur",
        price: 9500000,
        originalPrice: 12000000,
        image: "🍽️",
        badge: "Hemat 2.5jt",
        description: "Set meja makan kayu jati dengan 6 kursi empuk. Sempurna untuk momen kebersamaan keluarga.",
        features: [
            "Meja kayu jati solid",
            "6 kursi dengan bantalan",
            "Finishing anti air",
            "Dimensi meja: 180x90x75 cm",
            "Garansi 3 tahun"
        ]
    },
    {
        id: 6,
        name: "Kitchen Set Modular",
        category: "dapur",
        categoryDisplay: "Dapur",
        price: 25000000,
        originalPrice: 30000000,
        image: "🏠",
        badge: "Custom",
        description: "Kitchen set modular yang dapat disesuaikan dengan layout dapur Anda. Material anti air dan rayap.",
        features: [
            "Desain modular fleksibel",
            "Material HPL anti air",
            "Engsel soft close",
            "Termasuk instalasi",
            "Garansi 5 tahun"
        ]
    },
    {
        id: 7,
        name: "Meja Kerja Executive",
        category: "kantor",
        categoryDisplay: "Kantor",
        price: 5500000,
        originalPrice: 6500000,
        image: "🖥️",
        badge: null,
        description: "Meja kerja executive dengan laci dan cable management built-in untuk ruang kerja yang rapi.",
        features: [
            "Permukaan kerja luas",
            "3 laci penyimpanan",
            "Cable management tersembunyi",
            "Rangka besi kokoh",
            "Dimensi: 160x80x75 cm"
        ]
    },
    {
        id: 8,
        name: "Kursi Ergonomis Premium",
        category: "kantor",
        categoryDisplay: "Kantor",
        price: 4200000,
        originalPrice: 5000000,
        image: "💺",
        badge: "Ergonomis",
        description: "Kursi kantor ergonomis dengan penyangga punggung adjustable dan material mesh breathable.",
        features: [
            "Penyangga lumbar adjustable",
            "Material mesh breathable",
            "Armrest 4D adjustable",
            "Roda silent premium",
            "Garansi 3 tahun"
        ]
    },
    {
        id: 9,
        name: "Rak TV Minimalis",
        category: "ruang-tamu",
        categoryDisplay: "Ruang Tamu",
        price: 3200000,
        originalPrice: 3800000,
        image: "📺",
        badge: null,
        description: "Rak TV minimalis dengan penyimpanan tersembunyi. Cocok untuk TV hingga 65 inch.",
        features: [
            "Cocok untuk TV hingga 65\"",
            "Penyimpanan tersembunyi",
            "Cable management",
            "Material MDF premium",
            "Dimensi: 180x40x50 cm"
        ]
    },
    {
        id: 10,
        name: "Nakas Kayu Jati",
        category: "kamar-tidur",
        categoryDisplay: "Kamar Tidur",
        price: 1500000,
        originalPrice: 1800000,
        image: "🗄️",
        badge: null,
        description: "Nakas kayu jati solid dengan 2 laci. Finishing natural yang elegan.",
        features: [
            "Kayu jati solid 100%",
            "2 laci luas",
            "Finishing water-based",
            "Dimensi: 50x40x55 cm",
            "Garansi 2 tahun"
        ]
    },
    {
        id: 11,
        name: "Kabinet Dapur Gantung",
        category: "dapur",
        categoryDisplay: "Dapur",
        price: 4800000,
        originalPrice: 5500000,
        image: "📦",
        badge: null,
        description: "Kabinet dapur gantung dengan 3 pintu. Cocok untuk menyimpan peralatan dapur.",
        features: [
            "3 pintu dengan engsel soft close",
            "Material anti air",
            "Rak adjustable",
            "Termasuk instalasi",
            "Dimensi: 120x35x70 cm"
        ]
    },
    {
        id: 12,
        name: "Rak Buku Dinding",
        category: "kantor",
        categoryDisplay: "Kantor",
        price: 2100000,
        originalPrice: 2500000,
        image: "📚",
        badge: "Baru",
        description: "Rak buku dinding dengan desain floating modern. Sempurna untuk ruang kerja atau perpustakaan mini.",
        features: [
            "Desain floating modern",
            "Kapasitas hingga 50kg",
            "5 tingkat rak",
            "Termasuk bracket",
            "Dimensi: 100x25x150 cm"
        ]
    }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let filteredProducts = [...products];

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderProducts();
    updateCartBadge();
    renderCart();
});

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId + 'Page').classList.add('active');
    
    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageId) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    // Render specific page content
    if (pageId === 'cart') {
        renderCart();
    } else if (pageId === 'checkout') {
        renderOrderSummary();
    }
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('active');
}

// ===== SEARCH =====
function handleSearch(event) {
    if (event.key === 'Enter') {
        performSearch();
    }
}

function performSearch() {
    const searchInput = document.getElementById('searchInput') || document.getElementById('mobileSearchInput');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query) {
        filteredProducts = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query)
        );
        showPage('products');
        renderProducts();
        
        // Close mobile menu if open
        document.getElementById('mobileMenu').classList.remove('active');
    }
}

// ===== FILTERS =====
function filterByCategory(category) {
    // Set radio button
    const radios = document.querySelectorAll('input[name="category"]');
    radios.forEach(radio => {
        radio.checked = radio.value === category;
    });
    
    applyFilters();
    showPage('products');
}

function applyFilters() {
    const category = document.querySelector('input[name="category"]:checked')?.value || 'all';
    const minPrice = parseInt(document.getElementById('minPrice')?.value) || 0;
    const maxPrice = parseInt(document.getElementById('maxPrice')?.value) || Infinity;
    const sortBy = document.getElementById('sortSelect')?.value || 'default';
    
    // Filter
    filteredProducts = products.filter(p => {
        const categoryMatch = category === 'all' || p.category === category;
        const priceMatch = p.price >= minPrice && p.price <= maxPrice;
        return categoryMatch && priceMatch;
    });
    
    // Sort
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    renderProducts();
}

function resetFilters() {
    document.querySelector('input[name="category"][value="all"]').checked = true;
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('sortSelect').value = 'default';
    
    filteredProducts = [...products];
    renderProducts();
}

// ===== RENDER PRODUCTS =====
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featured = products.filter(p => p.badge).slice(0, 4);
    
    container.innerHTML = featured.map(product => createProductCard(product)).join('');
}

function renderProducts() {
    const container = document.getElementById('productsGrid');
    const countEl = document.getElementById('productCount');
    
    container.innerHTML = filteredProducts.map(product => createProductCard(product)).join('');
    countEl.textContent = `${filteredProducts.length} produk`;
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <span>${product.image}</span>
            </div>
            <div class="product-info">
                <p class="product-category">${product.categoryDisplay}</p>
                <h3 class="product-name" onclick="showProductDetail(${product.id})">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">${formatPrice(product.price)}</span>
                    ${product.originalPrice > product.price ? 
                        `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
                </div>
                <div class="product-actions">
                    <button class="btn btn-primary" onclick="addToCart(${product.id})">
                        + Keranjang
                    </button>
                    <button class="btn btn-secondary" onclick="showProductDetail(${product.id})">
                        Detail
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ===== PRODUCT DETAIL =====
function showProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const container = document.getElementById('productDetail');
    container.innerHTML = `
        <div class="product-gallery">${product.image}</div>
        <div class="product-detail-info">
            <p class="product-category">${product.categoryDisplay}</p>
            <h1>${product.name}</h1>
            <div class="product-price">
                <span class="price-current">${formatPrice(product.price)}</span>
                ${product.originalPrice > product.price ? 
                    `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
            </div>
            <p class="product-description">${product.description}</p>
            <div class="product-features">
                <h3>Fitur & Spesifikasi</h3>
                <ul>
                    ${product.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
            <div class="quantity-selector">
                <label>Jumlah:</label>
                <div class="quantity-controls">
                    <button onclick="updateDetailQuantity(-1)">−</button>
                    <input type="number" id="detailQuantity" value="1" min="1" max="10" readonly>
                    <button onclick="updateDetailQuantity(1)">+</button>
                </div>
            </div>
            <div class="detail-actions">
                <button class="btn btn-primary btn-lg" onclick="addToCartFromDetail(${product.id})">
                    Tambah ke Keranjang
                </button>
                <button class="btn btn-accent btn-lg" onclick="buyNow(${product.id})">
                    Beli Sekarang
                </button>
            </div>
        </div>
    `;
    
    showPage('productDetail');
}

function updateDetailQuantity(change) {
    const input = document.getElementById('detailQuantity');
    let value = parseInt(input.value) + change;
    value = Math.max(1, Math.min(10, value));
    input.value = value;
}

function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('detailQuantity').value);
    addToCart(productId, quantity);
}

function buyNow(productId) {
    const quantity = parseInt(document.getElementById('detailQuantity').value);
    addToCart(productId, quantity);
    showPage('cart');
}

// ===== CART =====
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity = Math.min(10, existingItem.quantity + quantity);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            category: product.categoryDisplay,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartBadge();
    showNotification(`${product.name} ditambahkan ke keranjang`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    renderCart();
}

function updateCartQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, Math.min(10, item.quantity + change));
        saveCart();
        renderCart();
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
}

function renderCart() {
    const itemsContainer = document.getElementById('cartItems');
    const summaryContainer = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <h3>Keranjang Anda Kosong</h3>
                <p>Yuk, mulai belanja dan temukan produk impian Anda!</p>
                <button class="btn btn-primary" onclick="showPage('products')">
                    Mulai Belanja
                </button>
            </div>
        `;
        summaryContainer.innerHTML = '';
        return;
    }
    
    // Render items
    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.image}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="product-category">${item.category}</p>
                <span class="price-current">${formatPrice(item.price)}</span>
            </div>
            <div class="cart-item-actions">
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    🗑️ Hapus
                </button>
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, -1)">−</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="updateCartQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 2000000 ? 0 : 150000;
    const total = subtotal + shipping;
    
    // Render summary
    summaryContainer.innerHTML = `
        <h3>Ringkasan Pesanan</h3>
        <div class="summary-row">
            <span>Subtotal (${cart.reduce((sum, item) => sum + item.quantity, 0)} item)</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
            <span>Ongkos Kirim</span>
            <span>${shipping === 0 ? 'GRATIS' : formatPrice(shipping)}</span>
        </div>
        <div class="summary-row total">
            <span>Total</span>
            <span>${formatPrice(total)}</span>
        </div>
        <button class="btn btn-primary btn-block" onclick="showPage('checkout')">
            Lanjut ke Checkout
        </button>
    `;
}

// ===== CHECKOUT =====
function renderOrderSummary() {
    const container = document.getElementById('orderSummary');
    
    if (cart.length === 0) {
        showPage('cart');
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 2000000 ? 0 : 150000;
    const total = subtotal + shipping;
    
    container.innerHTML = `
        <h3>Ringkasan Pesanan</h3>
        <div class="order-summary-items">
            ${cart.map(item => `
                <div class="summary-item">
                    <span>${item.image} ${item.name} × ${item.quantity}</span>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            `).join('')}
        </div>
        <div class="summary-row">
            <span>Subtotal</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-row">
            <span>Ongkos Kirim</span>
            <span>${shipping === 0 ? 'GRATIS' : formatPrice(shipping)}</span>
        </div>
        <div class="summary-row total">
            <span>Total Pembayaran</span>
            <span>${formatPrice(total)}</span>
        </div>
    `;
}

function processCheckout(event) {
    event.preventDefault();
    
    // Generate order number
    const orderNumber = 'FNV' + Date.now().toString().slice(-8);
    document.getElementById('orderNumber').textContent = orderNumber;
    
    // Clear cart
    cart = [];
    saveCart();
    updateCartBadge();
    
    // Show success modal
    showModal('successModal');
}

// ===== AUTH =====
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`.tab-btn:${tab === 'login' ? 'first-child' : 'last-child'}`).classList.add('active');
    
    document.getElementById('loginForm').classList.toggle('hidden', tab !== 'login');
    document.getElementById('registerForm').classList.toggle('hidden', tab !== 'register');
}

function handleLogin(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Simple validation
    const email = formData.get('email');
    const password = formData.get('password');
    
    if (email && password) {
        currentUser = { email, name: email.split('@')[0] };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        closeModal('loginModal');
        showNotification(`Selamat datang, ${currentUser.name}!`);
        event.target.reset();
    }
}

function handleRegister(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirmPassword');
    
    if (password !== confirmPassword) {
        showNotification('Password tidak cocok!', 'error');
        return;
    }
    
    if (name && email && password) {
        currentUser = { email, name };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        closeModal('loginModal');
        showNotification(`Pendaftaran berhasil! Selamat datang, ${name}!`);
        event.target.reset();
    }
}

// ===== MODALS =====
function showModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// ===== UTILITIES =====
function formatPrice(price) {
    return 'Rp ' + price.toLocaleString('id-ID');
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: ${type === 'error' ? '#e74c3c' : '#27ae60'};
        color: white;
        padding: 15px 30px;
        border-radius: 8px;
        font-weight: 500;
        z-index: 3000;
        animation: slideUp 0.3s ease;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;
    notification.textContent = message;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideUp {
            from { opacity: 0; transform: translate(-50%, 20px); }
            to { opacity: 1; transform: translate(-50%, 0); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
