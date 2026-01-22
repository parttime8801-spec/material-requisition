// Material Requisition App - Main JavaScript
// ========================================

// PWA Install Prompt
let deferredPrompt;
let installButton;

// Initialize App
document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initAuth();
    initServiceWorker();
    initEventListeners();
    initPWA();
});

// Theme Management
// ================
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Load saved theme or default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    html.classList.toggle('dark', savedTheme === 'dark');
    updateThemeIcon(savedTheme);

    // Theme toggle handler
    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const isDark = html.classList.contains('dark');
            const newTheme = isDark ? 'light' : 'dark';

            html.classList.toggle('dark');
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        const icon = themeToggle.querySelector('.material-symbols-outlined');
        icon.textContent = theme === 'dark' ? 'light_mode' : 'dark_mode';
    }
}

// Authentication
// ==============
function initAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const currentPage = window.location.pathname.split('/').pop();

    // Redirect to login if not authenticated (except on login page)
    if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== '') {
        // window.location.href = 'login.html';
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    window.location.href = 'login.html';
}

// Service Worker for PWA
// ======================
function initServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(registration => {
                console.log('Service Worker registered:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// PWA Installation
// ================
function initPWA() {
    // Listen for beforeinstallprompt event
    window.addEventListener('beforeinstallprompt', (e) => {
        // Prevent the mini-infobar from appearing on mobile
        e.preventDefault();
        // Stash the event so it can be triggered later
        deferredPrompt = e;
        // Show install button
        showInstallButton();
    });

    // Listen for app installed event
    window.addEventListener('appinstalled', () => {
        console.log('PWA was installed');
        deferredPrompt = null;
        hideInstallButton();

        // Show success message
        if (typeof showToast === 'function') {
            showToast('ติดตั้งแอปสำเร็จ! 🎉');
        }
    });

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
        console.log('App is running in standalone mode');
        hideInstallButton();
    }
}

function showInstallButton() {
    // Create install button if it doesn't exist
    if (!installButton) {
        installButton = document.createElement('button');
        installButton.id = 'installButton';
        installButton.innerHTML = `
            <span class="material-symbols-outlined mr-2">download</span>
            <span>ติดตั้งแอป</span>
        `;
        installButton.className = 'fixed bottom-20 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-full shadow-2xl shadow-primary/50 font-bold text-sm hover:scale-105 active:scale-95 transition-all animate-bounce';

        installButton.addEventListener('click', installApp);
        document.body.appendChild(installButton);
    }

    installButton.style.display = 'flex';
}

function hideInstallButton() {
    if (installButton) {
        installButton.style.display = 'none';
    }
}

async function installApp() {
    if (!deferredPrompt) {
        return;
    }

    // Show the install prompt
    deferredPrompt.prompt();

    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;

    console.log(`User response to the install prompt: ${outcome}`);

    if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
    } else {
        console.log('User dismissed the install prompt');
    }

    // Clear the deferredPrompt
    deferredPrompt = null;
    hideInstallButton();
}

// Toast notification (optional)
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-green-500 text-white rounded-lg shadow-lg font-medium animate-slide-down';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}


// Event Listeners
// ===============
function initEventListeners() {
    // Notification button
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', showNotifications);
    }

    // Add animation to cards on scroll
    observeElements();
}

function showNotifications() {
    alert('คุณมี 2 การแจ้งเตือนใหม่\n\n1. รายการเบิกวัสดุได้รับการอนุมัติ\n2. วัสดุในคลังใกล้หมด');
}

// Intersection Observer for animations
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-slide-up');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.group').forEach(el => {
        observer.observe(el);
    });
}

// Data Management
// ===============

// Sample inventory data
const inventoryData = [
    {
        id: 1,
        name: 'ปากกาลูกลื่นสีน้ำเงิน',
        category: 'เครื่องเขียน',
        stock: 50,
        unit: 'ชิ้น',
        image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=200'
    },
    {
        id: 2,
        name: 'กระดาษ A4 (รีม)',
        category: 'สำนักงาน',
        stock: 12,
        unit: 'รีม',
        image: 'https://images.unsplash.com/photo-1554224311-beee415c201f?w=200'
    },
    {
        id: 3,
        name: 'สาย HDMI 2 เมตร',
        category: 'ไอที',
        stock: 3,
        unit: 'เส้น',
        image: 'https://images.unsplash.com/photo-1589739900243-c0e5f0f4d4c9?w=200'
    },
    {
        id: 4,
        name: 'เทปใส 1 นิ้ว',
        category: 'สำนักงาน',
        stock: 24,
        unit: 'ม้วน',
        image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=200'
    },
    {
        id: 5,
        name: 'เครื่องเย็บกระดาษ',
        category: 'สำนักงาน',
        stock: 8,
        unit: 'ชิ้น',
        image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200'
    }
];

// Get inventory from localStorage or use sample data
function getInventory() {
    const saved = localStorage.getItem('inventory');
    return saved ? JSON.parse(saved) : inventoryData;
}

function saveInventory(data) {
    localStorage.setItem('inventory', JSON.stringify(data));
}

// Requisition cart management
function getCart() {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(itemId, quantity) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const inventory = getInventory();
        const item = inventory.find(i => i.id === itemId);
        if (item) {
            cart.push({
                id: itemId,
                name: item.name,
                quantity: quantity,
                unit: item.unit
            });
        }
    }

    saveCart(cart);
    updateCartUI();
}

function removeFromCart(itemId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== itemId);
    saveCart(cart);
    updateCartUI();
}

function clearCart() {
    localStorage.removeItem('cart');
    updateCartUI();
}

function updateCartUI() {
    const cart = getCart();
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Update cart badge if exists
    const cartBadge = document.getElementById('cartBadge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'block' : 'none';
    }
}

// History management
function getHistory() {
    const saved = localStorage.getItem('history');
    return saved ? JSON.parse(saved) : [];
}

function addToHistory(requisition) {
    const history = getHistory();
    history.unshift({
        ...requisition,
        id: Date.now(),
        date: new Date().toISOString(),
        status: 'pending'
    });
    localStorage.setItem('history', JSON.stringify(history));
}

// Utility Functions
// =================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('th-TH', options);
}

function formatNumber(num) {
    return new Intl.NumberFormat('th-TH').format(num);
}

// Export functions for use in other pages
window.appUtils = {
    getInventory,
    saveInventory,
    getCart,
    saveCart,
    addToCart,
    removeFromCart,
    clearCart,
    getHistory,
    addToHistory,
    formatDate,
    formatNumber,
    logout
};
