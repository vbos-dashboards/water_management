// SLC Water Management - Database Version
// This version works with SQLite backend via API

// Data storage (populated from database)
let salesData = [];
let purchaseData = [];
let debtData = [];

// Initialize on page load
document.addEventListener('DOMContentLoaded', async function () {
    await initializeApp();
});

// Initialize application
async function initializeApp() {
    try {
        // Check database connection
        const isConnected = await apiClient.checkDatabaseConnection();
        if (!isConnected) {
            showErrorMessage('Cannot connect to database server. Please run: npm start');
            return;
        }

        // Load data from database
        const data = await apiClient.loadDataFromDatabase();
        salesData = data.sales;
        purchaseData = data.purchases;
        debtData = data.debts;

        // Initialize UI
        setTodayDate();
        await updateSummary();
        renderTables();

        console.log('✅ Application initialized with database');
    } catch (error) {
        console.error('Failed to initialize app:', error);
        showErrorMessage('Failed to load application. Please check the server connection.');
    }
}

// Set today's date as default
function setTodayDate() {
    const dateInput = document.getElementById('date');
    const purchaseDateInput = document.getElementById('purchaseDate');
    const debtDateInput = document.getElementById('debtDate');
    const today = new Date().toISOString().split('T')[0];
    if (dateInput) dateInput.value = today;
    if (purchaseDateInput) purchaseDateInput.value = today;
    if (debtDateInput) debtDateInput.value = today;
}

// Handle purchase form submission
document.getElementById('purchaseForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const date = document.getElementById('purchaseDate').value;
    const cartons = parseInt(document.getElementById('cartons').value);
    const bottlesPerCarton = parseInt(document.getElementById('bottlesPerCarton').value);
    const costPerCarton = parseFloat(document.getElementById('costPerCarton').value);
    const supplier = document.getElementById('supplier').value;

    try {
        const purchaseData = {
            date,
            cartons,
            bottlesPerCarton,
            costPerCarton,
            supplier: supplier || null
        };

        await apiClient.createPurchase(purchaseData);

        // Reload data
        await reloadAllData();

        // Reset form except date
        document.getElementById('cartons').value = '1';
        document.getElementById('supplier').value = '';

        apiClient.showSuccessNotification('Purchase recorded successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to record purchase: ' + error.message);
    }
});

// Handle sale form submission
document.getElementById('saleForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const date = document.getElementById('date').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const pricePerBottle = parseFloat(document.getElementById('pricePerBottle').value);
    const customer = document.getElementById('customer').value;

    // Check if we have enough stock
    const currentStock = calculateCurrentStock();
    if (quantity > currentStock) {
        apiClient.showErrorNotification(`Insufficient stock! Available: ${currentStock} bottles`);
        return;
    }

    try {
        const saleData = {
            date,
            quantity,
            pricePerBottle,
            customer: customer || null
        };

        await apiClient.createSale(saleData);

        // Reload data
        await reloadAllData();

        // Reset form except date
        document.getElementById('quantity').value = '1';
        document.getElementById('customer').value = '';

        apiClient.showSuccessNotification('Sale recorded successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to record sale: ' + error.message);
    }
});

// Handle debt form submission
document.getElementById('debtForm')?.addEventListener('submit', async function (e) {
    e.preventDefault();

    const date = document.getElementById('debtDate').value;
    const customerName = document.getElementById('debtCustomer').value;
    const amount = parseFloat(document.getElementById('debtAmount').value);
    const quantity = parseInt(document.getElementById('debtQuantity').value);
    const notes = document.getElementById('debtNotes').value;

    // Check if we have enough stock
    const currentStock = calculateCurrentStock();
    if (quantity > currentStock) {
        apiClient.showErrorNotification(`Insufficient stock! Available: ${currentStock} bottles`);
        return;
    }

    try {
        const debtData = {
            date,
            customerName,
            amount,
            quantity,
            notes: notes || null
        };

        await apiClient.createDebt(debtData);

        // Reload data
        await reloadAllData();

        // Reset form
        document.getElementById('debtCustomer').value = '';
        document.getElementById('debtAmount').value = '0.00';
        document.getElementById('debtQuantity').value = '1';
        document.getElementById('debtNotes').value = '';

        apiClient.showSuccessNotification('Debt recorded successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to record debt: ' + error.message);
    }
});

// Reload all data from database
async function reloadAllData() {
    const data = await apiClient.loadDataFromDatabase();
    salesData = data.sales;
    purchaseData = data.purchases;
    debtData = data.debts;

    await updateSummary();
    renderTables();

    // Update charts if active
    updateChartsIfActive();
}

// Calculate current stock
function calculateCurrentStock() {
    const totalPurchased = purchaseData.reduce((sum, p) => sum + p.totalBottles, 0);
    const totalSold = salesData.reduce((sum, s) => sum + s.quantity, 0);
    const totalDebt = debtData.reduce((sum, d) => sum + d.quantity, 0);
    return totalPurchased - totalSold - totalDebt;
}

// Update summary statistics
async function updateSummary() {
    try {
        const summary = await apiClient.fetchSummary();

        document.getElementById('currentStock').textContent = summary.currentStock;
        document.getElementById('totalBottles').textContent = summary.totalBottlesSold;
        document.getElementById('totalRevenue').textContent = `VT ${summary.totalRevenue.toFixed(2)}`;
        document.getElementById('totalCartons').textContent = summary.totalCartons;
        document.getElementById('totalInvestment').textContent = `VT ${summary.totalInvestment.toFixed(2)}`;
        document.getElementById('netProfit').textContent = `VT ${summary.netProfit.toFixed(2)}`;
        document.getElementById('totalDebts').textContent = `VT ${summary.outstandingDebts.toFixed(2)}`;
        document.getElementById('debtCount').textContent = summary.debtCount;
    } catch (error) {
        console.error('Failed to update summary:', error);
    }
}

// Render all tables
function renderTables() {
    renderPurchaseTable();
    renderSalesTable();
    renderDebtTable();
}

// Render purchase table
function renderPurchaseTable() {
    const tbody = document.getElementById('purchaseTableBody');
    if (!tbody) return;

    if (purchaseData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No purchases recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = purchaseData.map(purchase => `
        <tr>
            <td>${purchase.date}</td>
            <td>${purchase.cartons}</td>
            <td>${purchase.bottlesPerCarton}</td>
            <td>${purchase.totalBottles}</td>
            <td>VT ${purchase.costPerCarton.toFixed(2)}</td>
            <td>VT ${purchase.totalCost.toFixed(2)}</td>
            <td>${purchase.supplier}</td>
            <td><button class="btn btn-delete btn-sm" onclick="deletePurchaseRecord(${purchase.id})">Delete</button></td>
        </tr>
    `).join('');
}

// Render sales table
function renderSalesTable() {
    const tbody = document.getElementById('salesTableBody');
    if (!tbody) return;

    if (salesData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="6">No sales recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = salesData.map(sale => `
        <tr>
            <td>${sale.date}</td>
            <td>${sale.quantity}</td>
            <td>VT ${sale.pricePerBottle.toFixed(2)}</td>
            <td>VT ${sale.totalPrice.toFixed(2)}</td>
            <td>${sale.customer}</td>
            <td><button class="btn btn-delete btn-sm" onclick="deleteSaleRecord(${sale.id})">Delete</button></td>
        </tr>
    `).join('');
}

// Render debt table
function renderDebtTable() {
    const tbody = document.getElementById('debtTableBody');
    if (!tbody) return;

    if (debtData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="7">No debts recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = debtData.map(debt => {
        const rowClass = debt.status === 'paid' ? 'debt-paid' : 'debt-unpaid';
        const statusBadge = debt.status === 'paid'
            ? '<span class="badge badge-success">Paid</span>'
            : '<span class="badge badge-warning">Unpaid</span>';

        const actionButton = debt.status === 'unpaid'
            ? `<button class="btn btn-success btn-sm" onclick="markDebtAsPaid(${debt.id})">Mark Paid</button>`
            : `<span class="text-muted">Paid on ${debt.paidDate}</span>`;

        return `
            <tr class="${rowClass}">
                <td>${debt.date}</td>
                <td>${debt.customerName}</td>
                <td>VT ${debt.amount.toFixed(2)}</td>
                <td>${debt.quantity}</td>
                <td>${debt.notes}</td>
                <td>${statusBadge}</td>
                <td>
                    ${actionButton}
                    <button class="btn btn-delete btn-sm" onclick="deleteDebtRecord(${debt.id})">Delete</button>
                </td>
            </tr>
        `;
    }).join('');
}

// Delete purchase record
async function deletePurchaseRecord(id) {
    if (!confirm('Are you sure you want to delete this purchase?')) return;

    try {
        await apiClient.deletePurchase(id);
        await reloadAllData();
        apiClient.showSuccessNotification('Purchase deleted successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to delete purchase: ' + error.message);
    }
}

// Delete sale record
async function deleteSaleRecord(id) {
    if (!confirm('Are you sure you want to delete this sale?')) return;

    try {
        await apiClient.deleteSale(id);
        await reloadAllData();
        apiClient.showSuccessNotification('Sale deleted successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to delete sale: ' + error.message);
    }
}

// Mark debt as paid
async function markDebtAsPaid(id) {
    try {
        await apiClient.markDebtPaid(id);
        await reloadAllData();
        apiClient.showSuccessNotification('Debt marked as paid!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to update debt: ' + error.message);
    }
}

// Delete debt record
async function deleteDebtRecord(id) {
    if (!confirm('Are you sure you want to delete this debt record?')) return;

    try {
        await apiClient.deleteDebt(id);
        await reloadAllData();
        apiClient.showSuccessNotification('Debt deleted successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to delete debt: ' + error.message);
    }
}

// Clear all data (admin function)
document.getElementById('clearAll')?.addEventListener('click', async function () {
    if (!confirm('⚠️ WARNING: This will delete ALL data permanently! Are you absolutely sure?')) return;
    if (!confirm('This action cannot be undone. Continue?')) return;

    try {
        // Delete all records via API
        const deletePromises = [
            ...salesData.map(s => apiClient.deleteSale(s.id)),
            ...purchaseData.map(p => apiClient.deletePurchase(p.id)),
            ...debtData.map(d => apiClient.deleteDebt(d.id))
        ];

        await Promise.all(deletePromises);
        await reloadAllData();

        apiClient.showSuccessNotification('All data cleared successfully!');
    } catch (error) {
        apiClient.showErrorNotification('Failed to clear data: ' + error.message);
    }
});

// Update charts if analytics section is active
function updateChartsIfActive() {
    if (typeof renderAllCharts === 'function') {
        const analyticsSection = document.getElementById('analytics');
        if (analyticsSection && analyticsSection.classList.contains('active')) {
            const period = document.getElementById('chartPeriod')?.value || '30';
            renderAllCharts(period);
        }
    }
}

// ========== SETTINGS SECTION ==========

// Load user info in settings section
function loadUserSettings() {
    const username = localStorage.getItem('slc_user') || sessionStorage.getItem('slc_user');
    
    if (username) {
        const displayUsername = document.getElementById('displayUsername');
        const displayRole = document.getElementById('displayRole');
        
        if (displayUsername) {
            displayUsername.value = username;
        }
        
        if (displayRole) {
            // Set role based on username (this matches our default users)
            let role = 'User';
            if (username === 'admin') role = 'Administrator';
            else if (username === 'slc' || username === 'manager') role = 'Manager';
            
            displayRole.value = role;
        }
    }
}

// Handle password change form
const changePasswordForm = document.getElementById('changePasswordForm');
if (changePasswordForm) {
    changePasswordForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const username = localStorage.getItem('slc_user') || sessionStorage.getItem('slc_user');
        const currentPassword = document.getElementById('currentPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Validation
        if (!username) {
            apiClient.showErrorNotification('User session not found. Please login again.');
            return;
        }

        if (newPassword.length < 6) {
            apiClient.showErrorNotification('New password must be at least 6 characters long');
            return;
        }

        if (newPassword !== confirmPassword) {
            apiClient.showErrorNotification('New password and confirmation do not match');
            return;
        }

        if (currentPassword === newPassword) {
            apiClient.showErrorNotification('New password must be different from current password');
            return;
        }

        try {
            apiClient.showLoadingState();

            const result = await apiClient.changePassword(username, currentPassword, newPassword);

            apiClient.hideLoadingState();
            apiClient.showSuccessNotification(result.message || 'Password changed successfully!');

            // Clear the form
            changePasswordForm.reset();

            // Optional: Logout user after password change
            setTimeout(() => {
                const shouldLogout = confirm('Password changed successfully! Would you like to logout and login with your new password?');
                if (shouldLogout) {
                    localStorage.removeItem('slc_auth');
                    localStorage.removeItem('slc_user');
                    sessionStorage.removeItem('slc_auth');
                    sessionStorage.removeItem('slc_user');
                    window.location.href = 'login.html';
                }
            }, 500);

        } catch (error) {
            apiClient.hideLoadingState();
            apiClient.showErrorNotification(error.message || 'Failed to change password');
        }
    });
}

// Load user settings when settings section becomes active
document.addEventListener('DOMContentLoaded', function() {
    // Listen for navigation to settings section
    const settingsNavItem = document.querySelector('[data-section="settings"]');
    if (settingsNavItem) {
        settingsNavItem.addEventListener('click', loadUserSettings);
    }
    
    // Also load on initial page load if settings section exists
    const settingsSection = document.getElementById('settings');
    if (settingsSection && settingsSection.classList.contains('active')) {
        loadUserSettings();
    }
});

// Show error message in UI
function showErrorMessage(message) {
    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.innerHTML = `
            <div class="card">
                <div class="alert alert-danger">
                    <h3>⚠️ Connection Error</h3>
                    <p>${message}</p>
                    <p>Please ensure the server is running:</p>
                    <pre style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin: 15px 0;">
cd ${window.location.pathname.split('/').slice(0, -1).join('/')}
npm install
npm start
                    </pre>
                    <p>Then refresh this page.</p>
                </div>
            </div>
        `;
    }
}

// Export functions for global access
window.deletePurchaseRecord = deletePurchaseRecord;
window.deleteSaleRecord = deleteSaleRecord;
window.markDebtAsPaid = markDebtAsPaid;
window.deleteDebtRecord = deleteDebtRecord;
window.reloadAllData = reloadAllData;

console.log('✅ Database script loaded');
