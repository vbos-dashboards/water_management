// Chart.js Configuration and Rendering
// Global chart instances
let chartInstances = {
    salesTrend: null,
    bottlesSold: null,
    inventory: null,
    profit: null,
    monthly: null,
    debtPie: null,
    avgSale: null
};

// Chart color scheme matching the app theme
const chartColors = {
    primary: '#1e5aa8',
    secondary: '#2874d6',
    accent: '#00b4d8',
    teal: '#38b2ac',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    purple: '#8b5cf6',
    orange: '#f97316',
    gradient: function (ctx, color1, color2) {
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        return gradient;
    }
};

// Initialize all charts when analytics section is opened
function initializeCharts() {
    const period = document.getElementById('chartPeriod')?.value || '30';
    renderAllCharts(period);
}

// Refresh charts button handler
document.addEventListener('DOMContentLoaded', function () {
    const refreshBtn = document.getElementById('refreshCharts');
    const periodSelect = document.getElementById('chartPeriod');

    if (refreshBtn) {
        refreshBtn.addEventListener('click', function () {
            const period = periodSelect?.value || '30';
            renderAllCharts(period);
        });
    }

    if (periodSelect) {
        periodSelect.addEventListener('change', function () {
            renderAllCharts(this.value);
        });
    }
});

// Filter data based on selected period
function filterDataByPeriod(data, period) {
    if (period === 'all') return data;

    const days = parseInt(period);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    return data.filter(item => new Date(item.date) >= cutoffDate);
}

// Aggregate data by date
function aggregateByDate(data, valueKey) {
    const aggregated = {};

    data.forEach(item => {
        const date = item.date;
        if (!aggregated[date]) {
            aggregated[date] = 0;
        }
        aggregated[date] += item[valueKey] || 0;
    });

    // Sort by date
    const sorted = Object.keys(aggregated).sort();
    return {
        labels: sorted,
        values: sorted.map(date => aggregated[date])
    };
}

// Render Sales Trend Chart
function renderSalesTrendChart(period) {
    const ctx = document.getElementById('salesTrendChart');
    if (!ctx) return;

    const filteredSales = filterDataByPeriod(salesData, period);
    const aggregated = aggregateByDate(filteredSales, 'totalPrice');

    // Destroy existing chart
    if (chartInstances.salesTrend) {
        chartInstances.salesTrend.destroy();
    }

    chartInstances.salesTrend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: aggregated.labels.map(date => new Date(date).toLocaleDateString()),
            datasets: [{
                label: 'Revenue (VT)',
                data: aggregated.values,
                borderColor: chartColors.primary,
                backgroundColor: 'rgba(30, 90, 168, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: { size: 14, weight: 'bold' },
                    bodyFont: { size: 13 },
                    callbacks: {
                        label: function (context) {
                            return 'Revenue: VT ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return 'VT ' + value;
                        }
                    }
                }
            }
        }
    });
}

// Render Bottles Sold Chart
function renderBottlesSoldChart(period) {
    const ctx = document.getElementById('bottlesSoldChart');
    if (!ctx) return;

    const filteredSales = filterDataByPeriod(salesData, period);
    const aggregated = aggregateByDate(filteredSales, 'quantity');

    if (chartInstances.bottlesSold) {
        chartInstances.bottlesSold.destroy();
    }

    chartInstances.bottlesSold = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: aggregated.labels.map(date => new Date(date).toLocaleDateString()),
            datasets: [{
                label: 'Bottles Sold',
                data: aggregated.values,
                backgroundColor: chartColors.accent,
                borderColor: chartColors.primary,
                borderWidth: 2,
                borderRadius: 8,
                barPercentage: 0.7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            }
        }
    });
}

// Render Inventory Movement Chart
function renderInventoryChart(period) {
    const ctx = document.getElementById('inventoryChart');
    if (!ctx) return;

    const filteredPurchases = filterDataByPeriod(purchaseData, period);
    const filteredSales = filterDataByPeriod(salesData, period);
    const filteredDebts = filterDataByPeriod(debtData, period);

    // Combine all dates
    const allDates = [...new Set([
        ...filteredPurchases.map(p => p.date),
        ...filteredSales.map(s => s.date),
        ...filteredDebts.map(d => d.date)
    ])].sort();

    // Calculate cumulative stock
    let stock = 0;
    const stockData = allDates.map(date => {
        const purchased = filteredPurchases
            .filter(p => p.date === date)
            .reduce((sum, p) => sum + p.totalBottles, 0);

        const sold = filteredSales
            .filter(s => s.date === date)
            .reduce((sum, s) => sum + s.quantity, 0);

        const debt = filteredDebts
            .filter(d => d.date === date)
            .reduce((sum, d) => sum + d.quantity, 0);

        stock += purchased - sold - debt;
        return stock;
    });

    if (chartInstances.inventory) {
        chartInstances.inventory.destroy();
    }

    chartInstances.inventory = new Chart(ctx, {
        type: 'line',
        data: {
            labels: allDates.map(date => new Date(date).toLocaleDateString()),
            datasets: [{
                label: 'Stock Level',
                data: stockData,
                borderColor: chartColors.teal,
                backgroundColor: 'rgba(56, 178, 172, 0.2)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return value + ' bottles';
                        }
                    }
                }
            }
        }
    });
}

// Render Revenue vs Investment Chart
function renderProfitChart(period) {
    const ctx = document.getElementById('profitChart');
    if (!ctx) return;

    const filteredSales = filterDataByPeriod(salesData, period);
    const filteredPurchases = filterDataByPeriod(purchaseData, period);

    const salesByDate = aggregateByDate(filteredSales, 'totalPrice');
    const purchasesByDate = aggregateByDate(filteredPurchases, 'totalCost');

    // Merge dates
    const allDates = [...new Set([...salesByDate.labels, ...purchasesByDate.labels])].sort();

    const revenueData = allDates.map(date => {
        const idx = salesByDate.labels.indexOf(date);
        return idx >= 0 ? salesByDate.values[idx] : 0;
    });

    const costData = allDates.map(date => {
        const idx = purchasesByDate.labels.indexOf(date);
        return idx >= 0 ? purchasesByDate.values[idx] : 0;
    });

    if (chartInstances.profit) {
        chartInstances.profit.destroy();
    }

    chartInstances.profit = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: allDates.map(date => new Date(date).toLocaleDateString()),
            datasets: [
                {
                    label: 'Revenue',
                    data: revenueData,
                    backgroundColor: 'rgba(40, 167, 69, 0.7)',
                    borderColor: chartColors.success,
                    borderWidth: 2,
                    borderRadius: 6
                },
                {
                    label: 'Investment',
                    data: costData,
                    backgroundColor: 'rgba(220, 53, 69, 0.7)',
                    borderColor: chartColors.danger,
                    borderWidth: 2,
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.dataset.label + ': VT ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return 'VT ' + value;
                        }
                    }
                }
            }
        }
    });
}

// Render Monthly Comparison Chart
function renderMonthlyChart() {
    const ctx = document.getElementById('monthlyChart');
    if (!ctx) return;

    // Group sales by month
    const monthlyData = {};

    salesData.forEach(sale => {
        const date = new Date(sale.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = { revenue: 0, bottles: 0 };
        }

        monthlyData[monthKey].revenue += sale.totalPrice;
        monthlyData[monthKey].bottles += sale.quantity;
    });

    const months = Object.keys(monthlyData).sort();
    const monthLabels = months.map(m => {
        const [year, month] = m.split('-');
        return new Date(year, month - 1).toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
    });

    if (chartInstances.monthly) {
        chartInstances.monthly.destroy();
    }

    chartInstances.monthly = new Chart(ctx, {
        type: 'line',
        data: {
            labels: monthLabels,
            datasets: [
                {
                    label: 'Monthly Revenue (VT)',
                    data: months.map(m => monthlyData[m].revenue),
                    borderColor: chartColors.primary,
                    backgroundColor: 'rgba(30, 90, 168, 0.1)',
                    yAxisID: 'y',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 6,
                    pointHoverRadius: 8
                },
                {
                    label: 'Bottles Sold',
                    data: months.map(m => monthlyData[m].bottles),
                    borderColor: chartColors.orange,
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    yAxisID: 'y1',
                    tension: 0.4,
                    fill: true,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            interaction: {
                mode: 'index',
                intersect: false
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Revenue (VT)'
                    },
                    ticks: {
                        callback: function (value) {
                            return 'VT ' + value;
                        }
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Bottles'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
}

// Render Debt Pie Chart
function renderDebtPieChart() {
    const ctx = document.getElementById('debtPieChart');
    if (!ctx) return;

    const paidDebts = debtData.filter(d => d.status === 'paid').length;
    const unpaidDebts = debtData.filter(d => d.status === 'unpaid').length;

    if (chartInstances.debtPie) {
        chartInstances.debtPie.destroy();
    }

    chartInstances.debtPie = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Paid', 'Unpaid', 'No Debts'],
            datasets: [{
                data: paidDebts || unpaidDebts ? [paidDebts, unpaidDebts, 0] : [0, 0, 1],
                backgroundColor: [
                    chartColors.success,
                    chartColors.warning,
                    '#e0e0e0'
                ],
                borderColor: '#fff',
                borderWidth: 3
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            return label + ': ' + value + ' customer' + (value !== 1 ? 's' : '');
                        }
                    }
                }
            }
        }
    });
}

// Render Average Sale Chart
function renderAvgSaleChart(period) {
    const ctx = document.getElementById('avgSaleChart');
    if (!ctx) return;

    const filteredSales = filterDataByPeriod(salesData, period);

    // Calculate weekly averages
    const weeklyData = {};

    filteredSales.forEach(sale => {
        const date = new Date(sale.date);
        const weekStart = new Date(date);
        weekStart.setDate(date.getDate() - date.getDay()); // Start of week
        const weekKey = weekStart.toISOString().split('T')[0];

        if (!weeklyData[weekKey]) {
            weeklyData[weekKey] = { total: 0, count: 0 };
        }

        weeklyData[weekKey].total += sale.totalPrice;
        weeklyData[weekKey].count += 1;
    });

    const weeks = Object.keys(weeklyData).sort();
    const avgData = weeks.map(w => weeklyData[w].total / weeklyData[w].count);

    if (chartInstances.avgSale) {
        chartInstances.avgSale.destroy();
    }

    chartInstances.avgSale = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: weeks.map(w => 'Week of ' + new Date(w).toLocaleDateString()),
            datasets: [{
                label: 'Avg Sale per Transaction (VT)',
                data: avgData,
                backgroundColor: chartColors.purple,
                borderColor: '#7c3aed',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return 'Average: VT ' + context.parsed.y.toFixed(2);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function (value) {
                            return 'VT ' + value.toFixed(2);
                        }
                    }
                }
            }
        }
    });
}

// Render all charts
function renderAllCharts(period = '30') {
    // Check if we have data
    if (salesData.length === 0 && purchaseData.length === 0) {
        console.log('No data available for charts');
        return;
    }

    renderSalesTrendChart(period);
    renderBottlesSoldChart(period);
    renderInventoryChart(period);
    renderProfitChart(period);
    renderMonthlyChart();
    renderDebtPieChart();
    renderAvgSaleChart(period);
}

// Export function for use in other scripts
window.initializeCharts = initializeCharts;
window.renderAllCharts = renderAllCharts;
