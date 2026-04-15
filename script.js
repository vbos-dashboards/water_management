// Data storage
let salesData = [];
let purchaseData = [];
let debtData = [];

// Load data from localStorage on page load
document.addEventListener('DOMContentLoaded', function () {
    loadData();
    setTodayDate();
    updateSummary();
    renderTables();
});

// Set today's date as default
function setTodayDate() {
    const dateInput = document.getElementById('date');
    const purchaseDateInput = document.getElementById('purchaseDate');
    const debtDateInput = document.getElementById('debtDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    purchaseDateInput.value = today;
    debtDateInput.value = today;
}

// Load data from localStorage
function loadData() {
    const storedSales = localStorage.getItem('waterSalesData');
    const storedPurchases = localStorage.getItem('waterPurchaseData');
    const storedDebts = localStorage.getItem('waterDebtData');

    if (storedSales) {
        salesData = JSON.parse(storedSales);
    }
    if (storedPurchases) {
        purchaseData = JSON.parse(storedPurchases);
    }
    if (storedDebts) {
        debtData = JSON.parse(storedDebts);
    }
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('waterSalesData', JSON.stringify(salesData));
    localStorage.setItem('waterPurchaseData', JSON.stringify(purchaseData));
    localStorage.setItem('waterDebtData', JSON.stringify(debtData));

    // Update charts if analytics section is active
    if (typeof renderAllCharts === 'function') {
        const analyticsSection = document.getElementById('analytics');
        if (analyticsSection && analyticsSection.classList.contains('active')) {
            const period = document.getElementById('chartPeriod')?.value || '30';
            renderAllCharts(period);
        }
    }
}

// Handle purchase form submission
document.getElementById('purchaseForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const date = document.getElementById('purchaseDate').value;
    const cartons = parseInt(document.getElementById('cartons').value);
    const bottlesPerCarton = parseInt(document.getElementById('bottlesPerCarton').value);
    const costPerCarton = parseFloat(document.getElementById('costPerCarton').value);
    const supplier = document.getElementById('supplier').value;

    const purchase = {
        id: Date.now(),
        date: date,
        cartons: cartons,
        bottlesPerCarton: bottlesPerCarton,
        totalBottles: cartons * bottlesPerCarton,
        costPerCarton: costPerCarton,
        totalCost: cartons * costPerCarton,
        supplier: supplier || 'N/A'
    };

    purchaseData.unshift(purchase);
    saveData();
    updateSummary();
    renderTables();

    // Reset form except date
    document.getElementById('cartons').value = '1';
    document.getElementById('supplier').value = '';

    showNotification('Purchase recorded successfully!');
});

// Handle sale form submission
document.getElementById('saleForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const date = document.getElementById('date').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const pricePerBottle = parseFloat(document.getElementById('pricePerBottle').value);
    const customer = document.getElementById('customer').value;

    // Check if we have enough stock
    const currentStock = calculateCurrentStock();
    if (quantity > currentStock) {
        alert(`Not enough stock! Current stock: ${currentStock} bottles`);
        return;
    }

    const sale = {
        id: Date.now(),
        date: date,
        quantity: quantity,
        pricePerBottle: pricePerBottle,
        total: quantity * pricePerBottle,
        customer: customer || 'N/A'
    };

    salesData.unshift(sale);
    saveData();
    updateSummary();
    renderTables();

    // Reset form except date
    document.getElementById('quantity').value = '1';
    document.getElementById('customer').value = '';

    showNotification('Sale recorded successfully!');
});

// Handle debt form submission
document.getElementById('debtForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const date = document.getElementById('debtDate').value;
    const customer = document.getElementById('debtCustomer').value;
    const amount = parseFloat(document.getElementById('debtAmount').value);
    const quantity = parseInt(document.getElementById('debtQuantity').value);
    const notes = document.getElementById('debtNotes').value;

    // Check if we have enough stock
    const currentStock = calculateCurrentStock();
    if (quantity > currentStock) {
        alert(`Not enough stock! Current stock: ${currentStock} bottles`);
        return;
    }

    const debt = {
        id: Date.now(),
        date: date,
        customer: customer,
        amount: amount,
        quantity: quantity,
        notes: notes || 'N/A',
        status: 'unpaid',
        paidDate: null
    };

    debtData.unshift(debt);
    saveData();
    updateSummary();
    renderTables();

    // Reset form except date
    document.getElementById('debtCustomer').value = '';
    document.getElementById('debtAmount').value = '0.00';
    document.getElementById('debtQuantity').value = '1';
    document.getElementById('debtNotes').value = '';

    showNotification('Debt recorded successfully!');
});

// Calculate current stock
function calculateCurrentStock() {
    const totalPurchased = purchaseData.reduce((sum, purchase) => sum + purchase.totalBottles, 0);
    const totalSold = salesData.reduce((sum, sale) => sum + sale.quantity, 0);
    const totalDebt = debtData.reduce((sum, debt) => sum + debt.quantity, 0);
    return totalPurchased - totalSold - totalDebt;
}

// Update summary statistics
function updateSummary() {
    const totalBottlesSold = salesData.reduce((sum, sale) => sum + sale.quantity, 0);
    const totalRevenue = salesData.reduce((sum, sale) => sum + sale.total, 0);
    const totalCartons = purchaseData.reduce((sum, purchase) => sum + purchase.cartons, 0);
    const totalInvestment = purchaseData.reduce((sum, purchase) => sum + purchase.totalCost, 0);
    const currentStock = calculateCurrentStock();
    const netProfit = totalRevenue - totalInvestment;

    // Calculate debt statistics
    const outstandingDebts = debtData.filter(debt => debt.status === 'unpaid');
    const totalDebtAmount = outstandingDebts.reduce((sum, debt) => sum + debt.amount, 0);
    const debtCount = outstandingDebts.length;

    document.getElementById('currentStock').textContent = currentStock;
    document.getElementById('totalBottles').textContent = totalBottlesSold;
    document.getElementById('totalRevenue').textContent = `VT ${totalRevenue.toFixed(2)}`;
    document.getElementById('totalCartons').textContent = totalCartons;
    document.getElementById('totalInvestment').textContent = `VT ${totalInvestment.toFixed(2)}`;
    document.getElementById('netProfit').textContent = `VT ${netProfit.toFixed(2)}`;
    document.getElementById('totalDebts').textContent = `VT ${totalDebtAmount.toFixed(2)}`;
    document.getElementById('debtCount').textContent = debtCount;

    // Color code profit
    const profitElement = document.getElementById('netProfit');
    if (netProfit > 0) {
        profitElement.parentElement.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    } else if (netProfit < 0) {
        profitElement.parentElement.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    }

    // Color code debts
    const debtElement = document.getElementById('totalDebts');
    if (totalDebtAmount > 0) {
        debtElement.parentElement.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
    }
}

// Render tables
function renderTables() {
    renderPurchaseTable();
    renderSalesTable();
    renderDebtTable();
}

// Render purchase table
function renderPurchaseTable() {
    const tbody = document.getElementById('purchaseTableBody');

    if (purchaseData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No purchases recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = purchaseData.map(purchase => `
        <tr>
            <td>${formatDate(purchase.date)}</td>
            <td>${purchase.cartons}</td>
            <td>${purchase.bottlesPerCarton}</td>
            <td>${purchase.totalBottles}</td>
            <td>VT ${purchase.costPerCarton.toFixed(2)}</td>
            <td>VT ${purchase.totalCost.toFixed(2)}</td>
            <td>${purchase.supplier}</td>
            <td>
                <button class="btn btn-delete" onclick="deletePurchase(${purchase.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}
// Render debt table
function renderDebtTable() {
    const tbody = document.getElementById('debtTableBody');

    if (debtData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="8">No debts recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = debtData.map(debt => `
        <tr class="${debt.status === 'paid' ? 'debt-paid' : 'debt-unpaid'}">
            <td>${formatDate(debt.date)}</td>
            <td>${debt.customer}</td>
            <td>VT ${debt.amount.toFixed(2)}</td>
            <td>${debt.quantity} bottles</td>
            <td><span class="badge ${debt.status === 'paid' ? 'badge-success' : 'badge-warning'}">${debt.status.toUpperCase()}</span></td>
            <td>${debt.paidDate ? formatDate(debt.paidDate) : '-'}</td>
            <td>${debt.notes}</td>
            <td>
                ${debt.status === 'unpaid' ? `<button class="btn btn-success btn-sm" onclick="markDebtPaid(${debt.id})">Mark Paid</button>` : ''}
                <button class="btn btn-delete btn-sm" onclick="deleteDebt(${debt.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}
// Render sales table
function renderSalesTable() {
    const tbody = document.getElementById('salesTableBody');

    if (salesData.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="6">No sales recorded yet</td></tr>';
        return;
    }

    tbody.innerHTML = salesData.map(sale => `
        <tr>
            <td>${formatDate(sale.date)}</td>
            <td>${sale.quantity}</td>
            <td>VT ${sale.pricePerBottle.toFixed(2)}</td>
            <td>VT ${sale.total.toFixed(2)}</td>
            <td>${sale.customer}</td>
            <td>
                <button class="btn btn-delete" onclick="deleteSale(${sale.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Delete a purchase
function deletePurchase(id) {
    if (confirm('Are you sure you want to delete this purchase?')) {
        purchaseData = purchaseData.filter(purchase => purchase.id !== id);
        saveData();
        updateSummary();
        renderTables();
        showNotification('Purchase deleted successfully!');
    }
}

// Delete a sale
function deleteSale(id) {
    if (confirm('Are you sure you want to delete this sale?')) {
        salesData = salesData.filter(sale => sale.id !== id);
        saveData();
        updateSummary();
        renderTables();
        showNotification('Sale deleted successfully!');
    }
}

// Mark debt as paid
function markDebtPaid(id) {
    if (confirm('Mark this debt as paid?')) {
        const debt = debtData.find(d => d.id === id);
        if (debt) {
            debt.status = 'paid';
            debt.paidDate = new Date().toISOString().split('T')[0];
            saveData();
            updateSummary();
            renderTables();
            showNotification('Debt marked as paid!');
        }
    }
}

// Delete a debt
function deleteDebt(id) {
    if (confirm('Are you sure you want to delete this debt record?')) {
        debtData = debtData.filter(debt => debt.id !== id);
        saveData();
        updateSummary();
        renderTables();
        showNotification('Debt deleted successfully!');
    }
}

// Clear all data
document.getElementById('clearAll').addEventListener('click', function () {
    if (confirm('Are you sure you want to delete all purchases, sales, and debts? This cannot be undone.')) {
        salesData = [];
        purchaseData = [];
        debtData = [];
        saveData();
        updateSummary();
        renderTables();
        showNotification('All data cleared!');
    }
});

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 6px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    // Add animation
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
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
