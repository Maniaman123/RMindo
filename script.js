// ========================================
// UTILITY FUNCTIONS
// ========================================

// Simple hash function for password (CATATAN: Ini masih tidak aman untuk production)
function simpleHash(str) {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// Email validation
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Password strength checker
function checkPasswordStrength(password) {
    if (password.length < 8) return 'weak';
    if (password.match(/[a-z]/) && password.match(/[A-Z]/) && password.match(/[0-9]/)) {
        return 'strong';
    }
    return 'medium';
}

// Cookie functions
function setCookie(name, value, days) {
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#ff9800'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS animations for toast
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ========================================
// DATA MANAGEMENT
// ========================================

let reviews = [];
let users = [];
let currentUser = null;
let cart = [];

// Initialize data from localStorage with error handling
function initData() {
    try {
        reviews = JSON.parse(localStorage.getItem('reviews')) || [];
        users = JSON.parse(localStorage.getItem('users')) || [];
        cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        // Load currentUser from cookie first, then localStorage
        const cookieUser = getCookie('currentUser');
        if (cookieUser) {
            currentUser = JSON.parse(cookieUser);
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
        } else {
            currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        }
    } catch (error) {
        console.error('Error loading data:', error);
        // Reset to defaults if data is corrupted
        reviews = [];
        users = [];
        cart = [];
        currentUser = null;
    }
}

// Save data to localStorage with error handling
function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error(`Error saving ${key}:`, error);
        showToast('Terjadi kesalahan saat menyimpan data', 'error');
        return false;
    }
}

// ========================================
// MENU ITEMS DATA
// ========================================

const menuItems = [
    { id: 1, name: "Nasi Goreng Spesial", price: 25000, category: "food", image: "makanan/1.jpg" },
    { id: 2, name: "Mie Goreng Special", price: 23000, category: "food", image: "makanan/2.jpg" },
    { id: 3, name: "Ayam Bakar", price: 30000, category: "food", image: "makanan/3.jpg" },
    { id: 4, name: "Nasi Campur", price: 27000, category: "food", image: "makanan/4.jpg" },
    { id: 5, name: "Sate Ayam", price: 35000, category: "food", image: "makanan/5.jpg" },
    { id: 6, name: "Ayam Geprek", price: 20000, category: "food", image: "makanan/6.jpg" },
    { id: 7, name: "Soto Ayam", price: 25000, category: "food", image: "makanan/7.jpg" },
    { id: 8, name: "Bakso", price: 15000, category: "food", image: "makanan/8.jpg" },
    { id: 9, name: "Pecel Lele", price: 22000, category: "food", image: "makanan/9.jpg" },
    { id: 10, name: "Kentang Goreng", price: 15000, category: "food", image: "makanan/10.jpg" },
    { id: 11, name: "Capcay", price: 24000, category: "food", image: "makanan/11.jpg" },
    { id: 12, name: "Tahu Tempe", price: 10000, category: "food", image: "makanan/12.jpg" },
    { id: 13, name: "Kerak Telor", price: 30000, category: "food", image: "makanan/13.jpg" },
    { id: 14, name: "Nasi Rendang", price: 40000, category: "food", image: "makanan/14.jpg" },
    { id: 15, name: "Ikan Bakar", price: 35000, category: "food", image: "makanan/15.jpg" },
    { id: 16, name: "Steak Ayam", price: 45000, category: "food", image: "makanan/16.jpg" },
    { id: 17, name: "Steak Sapi", price: 50000, category: "food", image: "makanan/17.jpg" },
    { id: 18, name: "Sayur Asem", price: 15000, category: "food", image: "makanan/18.jpg" },
    { id: 19, name: "Lontong Sayur", price: 23000, category: "food", image: "makanan/19.jpg" },
    { id: 20, name: "Nasi Uduk", price: 22000, category: "food", image: "makanan/20.jpg" },
    { id: 21, name: "Ayam Penyet", price: 25000, category: "food", image: "makanan/21.jpg" },
    { id: 22, name: "Bubur Ayam", price: 20000, category: "food", image: "makanan/22.jpg" },
    { id: 23, name: "Kari Ayam", price: 35000, category: "food", image: "makanan/23.jpg" },
    { id: 24, name: "Nasi Kuning", price: 27000, category: "food", image: "makanan/24.jpg" },
    { id: 25, name: "Sop Iga Sapi", price: 42000, category: "food", image: "makanan/25.jpg" },
    { id: 26, name: "Nasi Kebuli", price: 12000, category: "food", image: "makanan/26.jpg" },
    { id: 27, name: "Sop Buntut", price: 48000, category: "food", image: "makanan/27.jpg" },
    { id: 28, name: "Pisang Goreng", price: 8000, category: "food", image: "makanan/28.jpg" },
    { id: 29, name: "Bebek Goreng", price: 40000, category: "food", image: "makanan/29.jpg" },
    { id: 30, name: "Kwetiau Goreng", price: 26000, category: "food", image: "makanan/30.jpg" },
    { id: 31, name: "Nasi", price: 5000, category: "food", image: "makanan/31.jpg" },
    { id: 32, name: "Es Teh Manis", price: 5000, category: "drink", image: "minuman/32.jpg" },
    { id: 33, name: "Es Jeruk", price: 7000, category: "drink", image: "minuman/33.jpg" },
    { id: 34, name: "Kopi Hitam", price: 10000, category: "drink", image: "minuman/34.jpg" },
    { id: 35, name: "Cappuccino Latte", price: 30000, category: "drink", image: "minuman/35.jpg" },
    { id: 36, name: "Wine Grape", price: 324000, category: "drink", image: "minuman/36.jpg" },
    { id: 37, name: "Es Campur", price: 12000, category: "drink", image: "minuman/37.jpg" },
    { id: 38, name: "Milkshake Caramel", price: 15000, category: "drink", image: "minuman/38.jpg" },
    { id: 39, name: "Milk tea Boba", price: 15000, category: "drink", image: "minuman/39.jpg" },
    { id: 40, name: "Thai Tea", price:20000, category: "drink", image: "minuman/40.jpg"},
    { id: 41, name: "Aqua Botol", price: 8000, category: "drink", image: "minuman/41.jpg" },
    { id: 42, name: "Es Doger", price:10000, category: "drink", image: "minuman/42.jpg"}
];

// ========================================
// AUTHENTICATION FUNCTIONS
// ========================================

function handleLogin(email, password) {
    if (!isValidEmail(email)) {
        showToast('Format email tidak valid', 'error');
        return false;
    }

    const hashedPassword = simpleHash(password);
    const user = users.find(u => u.email === email && u.password === hashedPassword);
    
    if (user) {
        currentUser = { name: user.name, email: user.email };
        saveData('currentUser', currentUser);
        setCookie('currentUser', JSON.stringify(currentUser), 7);
        showToast(`Selamat datang, ${user.name}!`, 'success');
        updateAccountButton();
        return true;
    } else {
        showToast('Email atau password salah!', 'error');
        return false;
    }
}

function handleRegister(name, email, password) {
    if (!name.trim()) {
        showToast('Nama tidak boleh kosong', 'error');
        return false;
    }

    if (!isValidEmail(email)) {
        showToast('Format email tidak valid', 'error');
        return false;
    }

    const strength = checkPasswordStrength(password);
    if (strength === 'weak') {
        showToast('Password terlalu lemah. Minimal 8 karakter', 'error');
        return false;
    }

    if (users.find(u => u.email === email)) {
        showToast('Email sudah terdaftar!', 'error');
        return false;
    }

    const hashedPassword = simpleHash(password);
    const newUser = { name: name.trim(), email, password: hashedPassword };
    users.push(newUser);
    saveData('users', users);
    showToast('Registrasi berhasil! Silakan login.', 'success');
    return true;
}

function handleLogout() {
    if (confirm('Anda yakin ingin logout?')) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        setCookie('currentUser', '', -1);
        cart = [];
        saveData('cart', cart);
        updateAccountButton();
        updateCartCount();
        updateCartDisplay();
        updateCartTotalHeader();
        showToast('Anda telah logout', 'success');
    }
}

// ========================================
// CART FUNCTIONS
// ========================================

function addToCart(itemId) {
    if (!currentUser) {
        showToast('Silakan login terlebih dahulu', 'error');
        showAuthModal();
        return;
    }

    const item = menuItems.find(item => item.id === itemId);
    if (!item) return;

    const existingItem = cart.find(cartItem => cartItem.id === itemId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveData('cart', cart);
    updateCartCount();
    updateCartDisplay();
    updateCartTotal();
    updateCartTotalHeader();
    showToast(`${item.name} ditambahkan ke keranjang!`, 'success');
}

function increaseQuantity(itemId) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item) {
        item.quantity += 1;
        saveData('cart', cart);
        updateCartCount();
        updateCartDisplay();
        updateCartTotal();
        updateCartTotalHeader();
    }
}

function decreaseQuantity(itemId) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity -= 1;
        saveData('cart', cart);
        updateCartCount();
        updateCartDisplay();
        updateCartTotal();
        updateCartTotalHeader();
    } else if (item && item.quantity === 1) {
        removeFromCart(itemId);
    }
}

function removeFromCart(itemId) {
    const item = cart.find(cartItem => cartItem.id === itemId);
    const itemName = item ? item.name : 'item';
    
    if (confirm(`Hapus ${itemName} dari keranjang?`)) {
        cart = cart.filter(cartItem => cartItem.id !== itemId);
        saveData('cart', cart);
        updateCartCount();
        updateCartDisplay();
        updateCartTotal();
        updateCartTotalHeader();
        showToast('Item dihapus dari keranjang', 'success');
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Keranjang kosong!', 'error');
        return;
    }

    if (!currentUser) {
        showToast('Silakan login terlebih dahulu!', 'error');
        showAuthModal();
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (confirm(`Checkout ${itemCount} item dengan total Rp ${total.toLocaleString()}?`)) {
        showToast('Checkout berhasil! Terima kasih telah memesan.', 'success');
        cart = [];
        saveData('cart', cart);
        updateCartCount();
        updateCartDisplay();
        updateCartTotalHeader();
        closeCart();
    }
}

// ========================================
// UI UPDATE FUNCTIONS
// ========================================

function updateAccountButton() {
    const accountTextElements = document.querySelectorAll('.account-text');
    accountTextElements.forEach(el => {
        if (el) {
            el.textContent = currentUser ? currentUser.name : 'Guest';
        }
    });
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCounts = document.querySelectorAll('.cart-count');
    cartCounts.forEach(cartCount => {
        if (cartCount) {
            cartCount.textContent = totalItems;
        }
    });
}

function updateCartTotal() {
    const cartTotalElement = document.getElementById('cartTotal');
    if (cartTotalElement) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalElement.textContent = `Rp ${total.toLocaleString()}`;
    }
}

function updateCartTotalHeader() {
    const cartTotalHeader = document.getElementById('cartTotalHeader');
    if (cartTotalHeader) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalHeader.textContent = `Rp ${total.toLocaleString()}`;
    }
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <i class="fas fa-shopping-cart" style="font-size: 48px; margin-bottom: 15px; opacity: 0.3;"></i>
                <p>Keranjang kosong</p>
            </div>
        `;
        updateCartTotal();
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
                <div class="quantity-controls">
                    <button class="quantity-btn btn-decrease" data-id="${item.id}" aria-label="Kurangi jumlah">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn btn-increase" data-id="${item.id}" aria-label="Tambah jumlah">+</button>
                </div>
            </div>
            <button class="remove-btn" data-id="${item.id}" aria-label="Hapus dari keranjang">&times;</button>
        `;
        cartItems.appendChild(cartItemDiv);
    });

    // Re-attach all event listeners after DOM update
    attachCartEventListeners();
    
    updateCartTotal();
    updateCartCount();
}

// Separate function to attach event listeners
function attachCartEventListeners() {
    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(this.getAttribute('data-id'));
            console.log('Remove clicked for item:', itemId); // Debug
            removeFromCart(itemId);
        });
    });

    // Increase buttons
    document.querySelectorAll('.btn-increase').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(this.getAttribute('data-id'));
            console.log('Increase clicked for item:', itemId); // Debug
            increaseQuantity(itemId);
        });
    });

    // Decrease buttons
    document.querySelectorAll('.btn-decrease').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(this.getAttribute('data-id'));
            console.log('Decrease clicked for item:', itemId); // Debug
            decreaseQuantity(itemId);
        });
    });
}

// ========================================
// MENU DISPLAY FUNCTIONS
// ========================================

function displayMenuItems(category = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;

    menuGrid.innerHTML = '';
    const filteredItems = category === 'all' 
        ? menuItems 
        : menuItems.filter(item => item.category === category);

    filteredItems.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'menu-item';
        itemElement.dataset.category = item.category;
        itemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <div class="menu-item-content">
                <h3 class="menu-item-title">${item.name}</h3>
                <div class="menu-item-price">Rp ${item.price.toLocaleString()}</div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})" aria-label="Tambah ${item.name} ke keranjang">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
            </div>
        `;
        menuGrid.appendChild(itemElement);
    });
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    const items = document.querySelectorAll('.menu-item');

    items.forEach(item => {
        const title = item.querySelector('.menu-item-title');
        if (title) {
            const itemName = title.textContent.toLowerCase();
            item.style.display = itemName.includes(searchTerm) ? '' : 'none';
        }
    });
}

// ========================================
// MODAL FUNCTIONS
// ========================================

function showAuthModal() {
    const authModal = document.getElementById('authModal');
    const overlay = document.getElementById('overlay');
    if (authModal && overlay) {
        authModal.classList.add('active');
        overlay.classList.add('active');
    }
}

function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    const overlay = document.getElementById('overlay');
    if (authModal && overlay) {
        authModal.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    const cartBtn = document.getElementById('cartBtn');
    
    if (cartSidebar) cartSidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    
    // Tampilkan kembali cart button jika disembunyikan
    if (cartBtn) cartBtn.style.display = '';
}

// ========================================
// EVENT LISTENERS SETUP
// ========================================

function setupEventListeners() {
    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (!currentUser) {
                showToast('Silakan login terlebih dahulu', 'error');
                showAuthModal();
                return;
            }
            const cartSidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('overlay');
            if (cartSidebar && overlay) {
                cartSidebar.classList.add('active');
                overlay.classList.add('active');
                updateCartDisplay();
            }
        });
    }

    // Close cart
    const closeCartBtn = document.querySelector('.close-cart');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeCart();
        });
    }

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }

    // Account button
    const accountBtn = document.getElementById('accountBtn');
    if (accountBtn) {
        accountBtn.addEventListener('click', () => {
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        });
    }

    // Auth modal close
    const authClose = document.getElementById('authClose');
    if (authClose) {
        authClose.addEventListener('click', closeAuthModal);
    }

    // Overlay
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            e.stopPropagation();
            const cartSidebar = document.getElementById('cartSidebar');
            const authModal = document.getElementById('authModal');
            const sidebar = document.querySelector('.sidebar');
            
            // Close all modals and sidebars
            if (cartSidebar && cartSidebar.classList.contains('active')) {
                closeCart();
            }
            if (authModal && authModal.classList.contains('active')) {
                closeAuthModal();
            }
            if (sidebar && sidebar.classList.contains('active') && window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
            
            overlay.classList.remove('active');
        });
    }

    // Switch forms
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToRegister) {
        switchToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'block';
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            if (registerForm) registerForm.style.display = 'none';
            if (loginForm) loginForm.style.display = 'block';
        });
    }

    // Login form
    const loginForm = document.getElementById('loginFormData');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail')?.value;
            const password = document.getElementById('loginPassword')?.value;
            
            if (email && password && handleLogin(email, password)) {
                closeAuthModal();
                loginForm.reset();
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('registerFormData');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('registerName')?.value;
            const email = document.getElementById('registerEmail')?.value;
            const password = document.getElementById('registerPassword')?.value;
            
            if (name && email && password && handleRegister(name, email, password)) {
                registerForm.reset();
                // Switch to login form
                const loginFormDiv = document.getElementById('loginForm');
                const registerFormDiv = document.getElementById('registerForm');
                if (registerFormDiv) registerFormDiv.style.display = 'none';
                if (loginFormDiv) loginFormDiv.style.display = 'block';
            }
        });
    }

    // Category filters
    const categoryButtons = document.querySelectorAll('.filter-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            displayMenuItems(filter);
        });
    });

    // Search
    const menuSearch = document.getElementById('menuSearch');
    if (menuSearch) {
        menuSearch.addEventListener('input', handleSearch);
    }

    // Hamburger menu
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            if (overlay) overlay.classList.toggle('active');
        });
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('overlay');
        if (window.innerWidth > 768 && sidebar) {
            sidebar.classList.add('active');
            if (overlay) overlay.classList.remove('active');
        } else if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
}

// ========================================
// INITIALIZATION
// ========================================

function init() {
    // Load data
    initData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update UI
    updateAccountButton();
    updateCartCount();
    updateCartTotalHeader();
    
    // Load menu items if on menu page
    const menuGrid = document.getElementById('menuGrid');
    if (menuGrid) {
        displayMenuItems('all');
    }

    // Initial sidebar state
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && window.innerWidth > 768) {
        sidebar.classList.add('active');
    }
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================================
// IMPROVED CART EVENT HANDLING
// ========================================

function setupCartEventListeners() {
    // Remove buttons - menggunakan event delegation
    document.addEventListener('click', function(e) {
        // Handle remove buttons
        if (e.target.closest('.remove-btn')) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(e.target.closest('.remove-btn').getAttribute('data-id'));
            console.log('Remove clicked for item:', itemId);
            removeFromCart(itemId);
            return;
        }

        // Handle increase buttons
        if (e.target.closest('.btn-increase')) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(e.target.closest('.btn-increase').getAttribute('data-id'));
            console.log('Increase clicked for item:', itemId);
            increaseQuantity(itemId);
            return;
        }

        // Handle decrease buttons
        if (e.target.closest('.btn-decrease')) {
            e.preventDefault();
            e.stopPropagation();
            const itemId = parseInt(e.target.closest('.btn-decrease').getAttribute('data-id'));
            console.log('Decrease clicked for item:', itemId);
            decreaseQuantity(itemId);
            return;
        }
    });
}

// ========================================
// IMPROVED LOGOUT FUNCTION
// ========================================

function handleLogout() {
    // Show confirmation with better mobile support
    const confirmed = window.confirm('Anda yakin ingin logout?');
    if (confirmed) {
        currentUser = null;
        localStorage.removeItem('currentUser');
        setCookie('currentUser', '', -1);
        cart = [];
        saveData('cart', cart);
        updateAccountButton();
        updateCartCount();
        updateCartDisplay();
        updateCartTotalHeader();
        showToast('Anda telah logout', 'success');
        
        // Close any open modals
        closeAuthModal();
        closeCart();
    }
}

// ========================================
// IMPROVED ACCOUNT BUTTON HANDLING
// ========================================

function setupAccountButton() {
    // Handle all account buttons
    const accountButtons = document.querySelectorAll('.account-btn');
    accountButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        });
    });

    // Also handle user menu if exists
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        });
    }
}

// ========================================
// IMPROVED MOBILE CART DISPLAY
// ========================================

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 40px 20px; color: #666;">
                <i class="fas fa-shopping-cart" style="font-size: 48px; margin-bottom: 15px; opacity: 0.3;"></i>
                <p>Keranjang kosong</p>
            </div>
        `;
        updateCartTotal();
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" loading="lazy" 
                 style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
            <div class="cart-item-details" style="flex: 1; min-width: 0;">
                <h4 style="margin: 0 0 5px 0; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</h4>
                <p style="margin: 0 0 8px 0; font-size: 12px; color: #666;">Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
                <div class="quantity-controls" style="display: flex; align-items: center; gap: 10px;">
                    <button class="quantity-btn btn-decrease" data-id="${item.id}" 
                            style="width: 28px; height: 28px; border-radius: 50%; background: var(--primary-color); color: white; border: none; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer;">-</button>
                    <span class="quantity" style="font-weight: 600; font-size: 14px; min-width: 20px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn btn-increase" data-id="${item.id}" 
                            style="width: 28px; height: 28px; border-radius: 50%; background: var(--primary-color); color: white; border: none; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer;">+</button>
                </div>
            </div>
            <button class="remove-btn" data-id="${item.id}" 
                    style="width: 28px; height: 28px; border-radius: 50%; background: #ff4444; color: white; border: none; display: flex; align-items: center; justify-content: center; font-size: 16px; cursor: pointer; flex-shrink: 0;">×</button>
        `;
        cartItems.appendChild(cartItemDiv);
    });

    updateCartTotal();
    updateCartCount();
}

// ========================================
// IMPROVED EVENT LISTENERS SETUP
// ========================================

function setupEventListeners() {
    // Setup improved event listeners
    setupCartEventListeners();
    setupAccountButton();

    // Cart button
    const cartBtn = document.getElementById('cartBtn');
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!currentUser) {
                showToast('Silakan login terlebih dahulu', 'error');
                showAuthModal();
                return;
            }
            const cartSidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('overlay');
            if (cartSidebar && overlay) {
                cartSidebar.classList.add('active');
                overlay.classList.add('active');
                updateCartDisplay();
            }
        });
    }

    // Close cart
    const closeCartBtn = document.querySelector('.close-cart');
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeCart();
        });
    }

    // Checkout button
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            checkout();
        });
    }

    // Auth modal close
    const authClose = document.getElementById('authClose');
    if (authClose) {
        authClose.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeAuthModal();
        });
    }

    // Overlay - improved for mobile
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeAllModals();
        });

        // Also prevent touch events from propagating
        overlay.addEventListener('touchstart', (e) => {
            e.preventDefault();
            e.stopPropagation();
        });

        overlay.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            closeAllModals();
        });
    }

    // Switch forms
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToRegister) {
        switchToRegister.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            if (loginForm) loginForm.style.display = 'none';
            if (registerForm) registerForm.style.display = 'block';
        });
    }

    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const loginForm = document.getElementById('loginForm');
            const registerForm = document.getElementById('registerForm');
            if (registerForm) registerForm.style.display = 'none';
            if (loginForm) loginForm.style.display = 'block';
        });
    }

    // Login form
    const loginForm = document.getElementById('loginFormData');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const email = document.getElementById('loginEmail')?.value;
            const password = document.getElementById('loginPassword')?.value;
            
            if (email && password && handleLogin(email, password)) {
                closeAuthModal();
                loginForm.reset();
            }
        });
    }

    // Register form
    const registerForm = document.getElementById('registerFormData');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const name = document.getElementById('registerName')?.value;
            const email = document.getElementById('registerEmail')?.value;
            const password = document.getElementById('registerPassword')?.value;
            
            if (name && email && password && handleRegister(name, email, password)) {
                registerForm.reset();
                // Switch to login form
                const loginFormDiv = document.getElementById('loginForm');
                const registerFormDiv = document.getElementById('registerForm');
                if (registerFormDiv) registerFormDiv.style.display = 'none';
                if (loginFormDiv) loginFormDiv.style.display = 'block';
            }
        });
    }

    // Category filters
    const categoryButtons = document.querySelectorAll('.filter-btn');
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            categoryButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            displayMenuItems(filter);
        });
    });

    // Search
    const menuSearch = document.getElementById('menuSearch');
    if (menuSearch) {
        menuSearch.addEventListener('input', handleSearch);
    }

    // Hamburger menu
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            sidebar.classList.toggle('active');
            if (overlay) overlay.classList.toggle('active');
        });
    }

    // Handle window resize
    window.addEventListener('resize', () => {
        const sidebar = document.querySelector('.sidebar');
        const overlay = document.getElementById('overlay');
        if (window.innerWidth > 768 && sidebar) {
            sidebar.classList.add('active');
            if (overlay) overlay.classList.remove('active');
        } else if (window.innerWidth <= 768 && sidebar) {
            sidebar.classList.remove('active');
        }
    });
}

// ========================================
// NEW HELPER FUNCTIONS
// ========================================

function closeAllModals() {
    const cartSidebar = document.getElementById('cartSidebar');
    const authModal = document.getElementById('authModal');
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.getElementById('overlay');
    
    // Close all modals and sidebars
    if (cartSidebar && cartSidebar.classList.contains('active')) {
        closeCart();
    }
    if (authModal && authModal.classList.contains('active')) {
        closeAuthModal();
    }
    if (sidebar && sidebar.classList.contains('active') && window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
    
    if (overlay) overlay.classList.remove('active');
}

// Ganti fungsi unit yang lama dengan yang baru
function init() {
    // Load data
    initData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Update UI
    updateAccountButton();
    updateCartCount();
    updateCartTotalHeader();
    
    // Load menu items if on menu page
    const menuGrid = document.getElementById('menuGrid');
    if (menuGrid) {
        displayMenuItems('all');
    }

    // Initial sidebar state
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && window.innerWidth > 768) {
        sidebar.classList.add('active');
    }
}

// ========================================
// IMPROVED ACCOUNT BUTTON HANDLING
// ========================================

function setupAccountButton() {
    // Handle all account buttons with multiple event types for better mobile support
    const accountButtons = document.querySelectorAll('.account-btn');
    accountButtons.forEach(btn => {
        // Click event
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Account button clicked, currentUser:', currentUser); // Debug
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        });

        // Touch event for better mobile support
        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Account button touched, currentUser:', currentUser); // Debug
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        }, { passive: false });
    });

    // Also handle user menu if exists
    const userMenu = document.getElementById('userMenu');
    if (userMenu) {
        userMenu.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        });

        userMenu.addEventListener('touchend', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (!currentUser) {
                showAuthModal();
            } else {
                handleLogout();
            }
        }, { passive: false });
    }
}