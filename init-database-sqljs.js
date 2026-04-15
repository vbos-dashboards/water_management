// Database Initialization Script - Using sql.js
const database = require('./database');

console.log('🗄️  Initializing SLC Water Management Database...\n');

async function initDb() {
    try {
        // Initialize database
        await database.initDatabase();

        // Create tables
        console.log('Creating tables...');
        
        const schema = `
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                role TEXT DEFAULT 'user',
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS purchases (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL,
                cartons INTEGER NOT NULL,
                bottles_per_carton INTEGER NOT NULL,
                total_bottles INTEGER NOT NULL,
                cost_per_carton REAL NOT NULL,
                total_cost REAL NOT NULL,
                supplier TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS sales (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL,
                quantity INTEGER NOT NULL,
                price_per_bottle REAL NOT NULL,
                total_price REAL NOT NULL,
                customer TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS debts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                date TEXT NOT NULL,
                customer_name TEXT NOT NULL,
                amount REAL NOT NULL,
                quantity INTEGER NOT NULL,
                notes TEXT,
                status TEXT DEFAULT 'unpaid',
                paid_date TEXT,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
            );

            CREATE INDEX IF NOT EXISTS idx_purchases_date ON purchases(date);
            CREATE INDEX IF NOT EXISTS idx_sales_date ON sales(date);
            CREATE INDEX IF NOT EXISTS idx_debts_date ON debts(date);
            CREATE INDEX IF NOT EXISTS idx_debts_status ON debts(status);
            CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
        `;

        database.execBatch(schema);
        
        // Insert default users if table is empty
        const userCount = database.get('SELECT COUNT(*) as count FROM users');
        if (userCount.count === 0) {
            console.log('Creating default user accounts...');
            // Simple password storage (in production, use bcrypt or similar)
            database.run(
                'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
                ['admin', 'admin123', 'admin']
            );
            database.run(
                'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
                ['slc', 'water2026', 'manager']
            );
            database.run(
                'INSERT INTO users (username, password, role) VALUES (?, ?, ?)',
                ['manager', 'manager123', 'manager']
            );
            console.log('✅ Created default users: admin, slc, manager');
        }
        
        console.log('✅ Created tables: users, purchases, sales, debts');
        console.log('✅ Created indexes for optimized queries');

        // Check if we should insert sample data
        const args = process.argv.slice(2);
        if (args.includes('--with-sample-data')) {
            console.log('\n📊 Inserting sample data...');
            insertSampleData();
        } else {
            console.log('\n💡 Tip: Run with --with-sample-data flag to insert sample records');
        }

        console.log('\n✨ Database initialization complete!');
        console.log(`📁 Database location: ${require('path').join(__dirname, 'water_management.db')}\n`);

        // Display table info
        const tables = database.all("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'");
        console.log('📋 Available tables:');
        tables.forEach(table => {
            const count = database.get(`SELECT COUNT(*) as count FROM ${table.name}`);
            console.log(`   - ${table.name} (${count.count} records)`);
        });

        database.close();
    } catch (error) {
        console.error('❌ Error initializing database:', error.message);
        process.exit(1);
    }
}

function insertSampleData() {
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    const lastWeek = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0];

    // Sample purchases
    database.run(
        `INSERT INTO purchases (date, cartons, bottles_per_carton, total_bottles, cost_per_carton, total_cost, supplier)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [lastWeek, 10, 12, 120, 10.00, 100.00, 'Water Supplier Co.']
    );
    database.run(
        `INSERT INTO purchases (date, cartons, bottles_per_carton, total_bottles, cost_per_carton, total_cost, supplier)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [yesterday, 5, 12, 60, 10.00, 50.00, 'Fresh Water Ltd.']
    );
    console.log('✅ Inserted sample purchases');

    // Sample sales
    database.run(
        `INSERT INTO sales (date, quantity, price_per_bottle, total_price, customer)
         VALUES (?, ?, ?, ?, ?)`,
        [lastWeek, 20, 1.50, 30.00, 'John Doe']
    );
    database.run(
        `INSERT INTO sales (date, quantity, price_per_bottle, total_price, customer)
         VALUES (?, ?, ?, ?, ?)`,
        [yesterday, 15, 1.50, 22.50, 'Jane Smith']
    );
    database.run(
        `INSERT INTO sales (date, quantity, price_per_bottle, total_price, customer)
         VALUES (?, ?, ?, ?, ?)`,
        [today, 10, 1.50, 15.00, 'Bob Johnson']
    );
    console.log('✅ Inserted sample sales');

    // Sample debts
    database.run(
        `INSERT INTO debts (date, customer_name, amount, quantity, notes, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [lastWeek, 'Alice Brown', 15.00, 10, 'Will pay next week', 'unpaid']
    );
    database.run(
        `INSERT INTO debts (date, customer_name, amount, quantity, notes, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [yesterday, 'Charlie Wilson', 22.50, 15, 'Paid in cash', 'paid']
    );
    console.log('✅ Inserted sample debts');
}

// Run initialization
initDb();
