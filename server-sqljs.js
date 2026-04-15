// SLC Water Management - Express Server with sql.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const database = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ==================== PURCHASES API ====================

// Get all purchases
app.get('/api/purchases', (req, res) => {
    try {
        const purchases = database.all('SELECT * FROM purchases ORDER BY date DESC, id DESC');
        res.json(purchases);
    } catch (error) {
        console.error('Error fetching purchases:', error);
        res.status(500).json({ error: 'Failed to fetch purchases' });
    }
});

// Get single purchase
app.get('/api/purchases/:id', (req, res) => {
    try {
        const purchase = database.get('SELECT * FROM purchases WHERE id = ?', [req.params.id]);
        if (!purchase) {
            return res.status(404).json({ error: 'Purchase not found' });
        }
        res.json(purchase);
    } catch (error) {
        console.error('Error fetching purchase:', error);
        res.status(500).json({ error: 'Failed to fetch purchase' });
    }
});

// Create new purchase
app.post('/api/purchases', (req, res) => {
    try {
        const { date, cartons, bottlesPerCarton, costPerCarton, supplier } = req.body;
        
        // Validation
        if (!date || !cartons || !bottlesPerCarton || !costPerCarton) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const totalBottles = cartons * bottlesPerCarton;
        const totalCost = cartons * costPerCarton;

        const result = database.run(
            `INSERT INTO purchases (date, cartons, bottles_per_carton, total_bottles, cost_per_carton, total_cost, supplier)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [date, cartons, bottlesPerCarton, totalBottles, costPerCarton, totalCost, supplier || null]
        );
        
        res.status(201).json({ 
            id: result.lastInsertRowid,
            message: 'Purchase recorded successfully' 
        });
    } catch (error) {
        console.error('Error creating purchase:', error);
        res.status(500).json({ error: 'Failed to create purchase' });
    }
});

// Delete purchase
app.delete('/api/purchases/:id', (req, res) => {
    try {
        const existing = database.get('SELECT id FROM purchases WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Purchase not found' });
        }
        
        database.run('DELETE FROM purchases WHERE id = ?', [req.params.id]);
        res.json({ message: 'Purchase deleted successfully' });
    } catch (error) {
        console.error('Error deleting purchase:', error);
        res.status(500).json({ error: 'Failed to delete purchase' });
    }
});

// ==================== SALES API ====================

// Get all sales
app.get('/api/sales', (req, res) => {
    try {
        const sales = database.all('SELECT * FROM sales ORDER BY date DESC, id DESC');
        res.json(sales);
    } catch (error) {
        console.error('Error fetching sales:', error);
        res.status(500).json({ error: 'Failed to fetch sales' });
    }
});

// Get single sale
app.get('/api/sales/:id', (req, res) => {
    try {
        const sale = database.get('SELECT * FROM sales WHERE id = ?', [req.params.id]);
        if (!sale) {
            return res.status(404).json({ error: 'Sale not found' });
        }
        res.json(sale);
    } catch (error) {
        console.error('Error fetching sale:', error);
        res.status(500).json({ error: 'Failed to fetch sale' });
    }
});

// Create new sale
app.post('/api/sales', (req, res) => {
    try {
        const { date, quantity, pricePerBottle, customer } = req.body;
        
        // Validation
        if (!date || !quantity || !pricePerBottle) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const totalPrice = quantity * pricePerBottle;

        const result = database.run(
            `INSERT INTO sales (date, quantity, price_per_bottle, total_price, customer)
             VALUES (?, ?, ?, ?, ?)`,
            [date, quantity, pricePerBottle, totalPrice, customer || null]
        );
        
        res.status(201).json({ 
            id: result.lastInsertRowid,
            message: 'Sale recorded successfully' 
        });
    } catch (error) {
        console.error('Error creating sale:', error);
        res.status(500).json({ error: 'Failed to create sale' });
    }
});

// Delete sale
app.delete('/api/sales/:id', (req, res) => {
    try {
        const existing = database.get('SELECT id FROM sales WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Sale not found' });
        }
        
        database.run('DELETE FROM sales WHERE id = ?', [req.params.id]);
        res.json({ message: 'Sale deleted successfully' });
    } catch (error) {
        console.error('Error deleting sale:', error);
        res.status(500).json({ error: 'Failed to delete sale' });
    }
});

// ==================== DEBTS API ====================

// Get all debts
app.get('/api/debts', (req, res) => {
    try {
        const debts = database.all('SELECT * FROM debts ORDER BY date DESC, id DESC');
        res.json(debts);
    } catch (error) {
        console.error('Error fetching debts:', error);
        res.status(500).json({ error: 'Failed to fetch debts' });
    }
});

// Get single debt
app.get('/api/debts/:id', (req, res) => {
    try {
        const debt = database.get('SELECT * FROM debts WHERE id = ?', [req.params.id]);
        if (!debt) {
            return res.status(404).json({ error: 'Debt not found' });
        }
        res.json(debt);
    } catch (error) {
        console.error('Error fetching debt:', error);
        res.status(500).json({ error: 'Failed to fetch debt' });
    }
});

// Create new debt
app.post('/api/debts', (req, res) => {
    try {
        const { date, customerName, amount, quantity, notes } = req.body;
        
        // Validation
        if (!date || !customerName || !amount || !quantity) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const result = database.run(
            `INSERT INTO debts (date, customer_name, amount, quantity, notes, status)
             VALUES (?, ?, ?, ?, ?, 'unpaid')`,
            [date, customerName, amount, quantity, notes || null]
        );
        
        res.status(201).json({ 
            id: result.lastInsertRowid,
            message: 'Debt recorded successfully' 
        });
    } catch (error) {
        console.error('Error creating debt:', error);
        res.status(500).json({ error: 'Failed to create debt' });
    }
});

// Update debt status (mark as paid)
app.patch('/api/debts/:id/pay', (req, res) => {
    try {
        const paidDate = new Date().toISOString().split('T')[0];
        
        const existing = database.get('SELECT id FROM debts WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Debt not found' });
        }
        
        database.run(
            `UPDATE debts SET status = 'paid', paid_date = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
            [paidDate, req.params.id]
        );
        
        res.json({ message: 'Debt marked as paid successfully' });
    } catch (error) {
        console.error('Error updating debt:', error);
        res.status(500).json({ error: 'Failed to update debt' });
    }
});

// Delete debt
app.delete('/api/debts/:id', (req, res) => {
    try {
        const existing = database.get('SELECT id FROM debts WHERE id = ?', [req.params.id]);
        if (!existing) {
            return res.status(404).json({ error: 'Debt not found' });
        }
        
        database.run('DELETE FROM debts WHERE id = ?', [req.params.id]);
        res.json({ message: 'Debt deleted successfully' });
    } catch (error) {
        console.error('Error deleting debt:', error);
        res.status(500).json({ error: 'Failed to delete debt' });
    }
});

// ==================== SUMMARY/STATS API ====================

// Get dashboard summary
app.get('/api/summary', (req, res) => {
    try {
        const summary = {};

        // Total purchases
        const purchaseStats = database.get(`
            SELECT 
                COALESCE(SUM(total_bottles), 0) as total_bottles,
                COALESCE(SUM(cartons), 0) as total_cartons,
                COALESCE(SUM(total_cost), 0) as total_investment
            FROM purchases
        `) || { total_bottles: 0, total_cartons: 0, total_investment: 0 };

        // Total sales
        const salesStats = database.get(`
            SELECT 
                COALESCE(SUM(quantity), 0) as total_bottles,
                COALESCE(SUM(total_price), 0) as total_revenue
            FROM sales
        `) || { total_bottles: 0, total_revenue: 0 };

        // Debt stats
        const debtStats = database.get(`
            SELECT 
                COALESCE(SUM(CASE WHEN status = 'unpaid' THEN amount ELSE 0 END), 0) as outstanding_debts,
                COALESCE(COUNT(CASE WHEN status = 'unpaid' THEN 1 END), 0) as unpaid_count,
                COALESCE(SUM(CASE WHEN status = 'unpaid' THEN quantity ELSE 0 END), 0) as debt_bottles
            FROM debts
        `) || { outstanding_debts: 0, unpaid_count: 0, debt_bottles: 0 };

        // Calculate current stock
        const currentStock = purchaseStats.total_bottles - salesStats.total_bottles - debtStats.debt_bottles;

        // Calculate net profit
        const netProfit = salesStats.total_revenue - purchaseStats.total_investment;

        summary.currentStock = currentStock;
        summary.totalBottlesSold = salesStats.total_bottles;
        summary.totalRevenue = salesStats.total_revenue;
        summary.totalCartons = purchaseStats.total_cartons;
        summary.totalInvestment = purchaseStats.total_investment;
        summary.netProfit = netProfit;
        summary.outstandingDebts = debtStats.outstanding_debts;
        summary.debtCount = debtStats.unpaid_count;

        res.json(summary);
    } catch (error) {
        console.error('Error fetching summary:', error);
        res.status(500).json({ error: 'Failed to fetch summary' });
    }
});

// ==================== AUTHENTICATION API ====================

// Login endpoint
app.post('/api/auth/login', (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password required' });
        }

        const user = database.get(
            'SELECT id, username, role FROM users WHERE username = ? AND password = ?',
            [username, password]
        );

        if (!user) {
            return res.status(401).json({ error: 'Invalid username or password' });
        }

        res.json({ 
            success: true,
            user: {
                id: user.id,
                username: user.username,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Error during login:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Change password endpoint
app.post('/api/auth/change-password', (req, res) => {
    try {
        const { username, currentPassword, newPassword } = req.body;
        
        if (!username || !currentPassword || !newPassword) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ error: 'New password must be at least 6 characters' });
        }

        // Verify current password
        const user = database.get(
            'SELECT id FROM users WHERE username = ? AND password = ?',
            [username, currentPassword]
        );

        if (!user) {
            return res.status(401).json({ error: 'Current password is incorrect' });
        }

        // Update password
        database.run(
            'UPDATE users SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
            [newPassword, user.id]
        );

        res.json({ 
            success: true,
            message: 'Password changed successfully' 
        });
    } catch (error) {
        console.error('Error changing password:', error);
        res.status(500).json({ error: 'Failed to change password' });
    }
});

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
    try {
        // Test database connection
        database.all('SELECT 1');
        res.json({ 
            status: 'healthy', 
            database: 'connected',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(503).json({ 
            status: 'unhealthy', 
            error: error.message 
        });
    }
});

// ==================== ERROR HANDLING ====================

// 404 handler for API routes
app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// ==================== START SERVER ====================

// Initialize database and start server
async function startServer() {
    try {
        await database.initDatabase();
        console.log('✅ Database initialized');

        // Graceful shutdown
        process.on('SIGINT', () => {
            console.log('\n🛑 Shutting down gracefully...');
            database.close();
            process.exit(0);
        });

        process.on('SIGTERM', () => {
            console.log('\n🛑 Shutting down gracefully...');
            database.close();
            process.exit(0);
        });

        // Start server
        app.listen(PORT, () => {
            console.log('\n╔════════════════════════════════════════════════════╗');
            console.log('║   🌊 SLC Water Records Management System          ║');
            console.log('╚════════════════════════════════════════════════════╝\n');
            console.log(`✅ Server running on: http://localhost:${PORT}`);
            console.log(`📁 Database: water_management.db`);
            console.log(`\n📋 Available API Endpoints:`);
            console.log('   GET    /api/purchases');
            console.log('   POST   /api/purchases');
            console.log('   DELETE /api/purchases/:id');
            console.log('   GET    /api/sales');
            console.log('   POST   /api/sales');
            console.log('   DELETE /api/sales/:id');
            console.log('   GET    /api/debts');
            console.log('   POST   /api/debts');
            console.log('   PATCH  /api/debts/:id/pay');
            console.log('   DELETE /api/debts/:id');
            console.log('   GET    /api/summary');
            console.log('   GET    /api/health\n');
            console.log('💡 Press Ctrl+C to stop the server\n');
        });
    } catch (error) {
        console.error('❌ Failed to start server:', error);
        process.exit(1);
    }
}

startServer();
