// API Client for SLC Water Management System
// Replaces localStorage with SQLite database backend

const API_BASE_URL = 'http://localhost:3000/api';

// ==================== API HELPERS ====================

async function apiRequest(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ error: 'Request failed' }));
            throw new Error(error.error || `HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error(`API Error (${endpoint}):`, error);
        throw error;
    }
}

// ==================== PURCHASES API ====================

async function fetchPurchases() {
    return await apiRequest('/purchases');
}

async function createPurchase(purchaseData) {
    return await apiRequest('/purchases', {
        method: 'POST',
        body: JSON.stringify(purchaseData)
    });
}

async function deletePurchase(id) {
    return await apiRequest(`/purchases/${id}`, {
        method: 'DELETE'
    });
}

// ==================== SALES API ====================

async function fetchSales() {
    return await apiRequest('/sales');
}

async function createSale(saleData) {
    return await apiRequest('/sales', {
        method: 'POST',
        body: JSON.stringify(saleData)
    });
}

async function deleteSale(id) {
    return await apiRequest(`/sales/${id}`, {
        method: 'DELETE'
    });
}

// ==================== DEBTS API ====================

async function fetchDebts() {
    return await apiRequest('/debts');
}

async function createDebt(debtData) {
    return await apiRequest('/debts', {
        method: 'POST',
        body: JSON.stringify(debtData)
    });
}

async function markDebtPaid(id) {
    return await apiRequest(`/debts/${id}/pay`, {
        method: 'PATCH'
    });
}

async function deleteDebt(id) {
    return await apiRequest(`/debts/${id}`, {
        method: 'DELETE'
    });
}

// ==================== SUMMARY API ====================

async function fetchSummary() {
    return await apiRequest('/summary');
}

// ==================== DATA MANAGEMENT ====================

// Global data arrays (populated from database)
let salesData = [];
let purchaseData = [];
let debtData = [];

// Load all data from database
async function loadDataFromDatabase() {
    try {
        showLoadingState();

        const [sales, purchases, debts] = await Promise.all([
            fetchSales(),
            fetchPurchases(),
            fetchDebts()
        ]);

        // Transform database records to match frontend format
        salesData = sales.map(s => ({
            id: s.id,
            date: s.date,
            quantity: s.quantity,
            pricePerBottle: s.price_per_bottle,
            totalPrice: s.total_price,
            customer: s.customer || 'N/A'
        }));

        purchaseData = purchases.map(p => ({
            id: p.id,
            date: p.date,
            cartons: p.cartons,
            bottlesPerCarton: p.bottles_per_carton,
            totalBottles: p.total_bottles,
            costPerCarton: p.cost_per_carton,
            totalCost: p.total_cost,
            supplier: p.supplier || 'N/A'
        }));

        debtData = debts.map(d => ({
            id: d.id,
            date: d.date,
            customerName: d.customer_name,
            amount: d.amount,
            quantity: d.quantity,
            notes: d.notes || '',
            status: d.status,
            paidDate: d.paid_date || null
        }));

        hideLoadingState();
        return { sales: salesData, purchases: purchaseData, debts: debtData };
    } catch (error) {
        hideLoadingState();
        showErrorNotification('Failed to load data from database: ' + error.message);
        throw error;
    }
}

// ==================== UI HELPERS ====================

function showLoadingState() {
    const mainContent = document.querySelector('.main-content');
    if (mainContent && !document.getElementById('loading-overlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="loading-spinner">
                <div class="spinner"></div>
                <p>Loading data from database...</p>
            </div>
        `;
        mainContent.appendChild(overlay);
    }
}

function hideLoadingState() {
    const overlay = document.getElementById('loading-overlay');
    if (overlay) {
        overlay.remove();
    }
}

function showSuccessNotification(message) {
    showNotification(message, 'success');
}

function showErrorNotification(message) {
    showNotification(message, 'error');
}

function showNotification(message, type = 'success') {
    // Check if notification function exists
    if (typeof window.showNotification === 'function') {
        window.showNotification(message);
        return;
    }

    // Fallback notification
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification-toast`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 10000;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        animation: slideInLeft 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== AUTHENTICATION ====================

async function loginUser(username, password) {
    return await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
    });
}

async function changePassword(username, currentPassword, newPassword) {
    return await apiRequest('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ 
            username, 
            currentPassword, 
            newPassword 
        })
    });
}

// ==================== HEALTH CHECK ====================

async function checkDatabaseConnection() {
    try {
        const health = await apiRequest('/health');
        console.log('✅ Database connection:', health.status);
        return health.status === 'healthy';
    } catch (error) {
        console.error('❌ Database connection failed:', error);
        showErrorNotification('Cannot connect to database server. Please ensure the server is running.');
        return false;
    }
}

// ==================== EXPORT FUNCTIONS ====================

window.apiClient = {
    // Data arrays
    salesData: () => salesData,
    purchaseData: () => purchaseData,
    debtData: () => debtData,

    // Load operations
    loadDataFromDatabase,
    checkDatabaseConnection,

    // Purchase operations
    fetchPurchases,
    createPurchase,
    deletePurchase,

    // Sales operations
    fetchSales,
    createSale,
    deleteSale,

    // Debt operations
    fetchDebts,
    createDebt,
    markDebtPaid,
    deleteDebt,

    // Summary
    fetchSummary,

    // Authentication
    loginUser,
    changePassword,

    // Notifications
    showSuccessNotification,
    showErrorNotification
};

console.log('✅ API Client initialized');
