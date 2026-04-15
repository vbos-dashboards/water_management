# SQLite Database Setup

## Overview

The SLC Water Records Management System now uses a **SQLite database** backend instead of browser localStorage for better data persistence, scalability, and multi-user support.

## Architecture

```
┌─────────────────┐
│   Frontend      │
│  (HTML/CSS/JS)  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   API Client    │
│  (api-client.js)│
└────────┬────────┘
         │ HTTP/JSON
         ▼
┌─────────────────┐
│  Express Server │
│   (server.js)   │
└────────┬────────┘
         │ SQL
         ▼
┌─────────────────┐
│ SQLite Database │
│(water_mgmt.db)  │
└─────────────────┘
```

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation

### Step 1: Install Dependencies

```powershell
npm install
```

This installs:
- `express` - Web server framework
- `better-sqlite3` - SQLite database driver
- `cors` - Cross-origin resource sharing
- `body-parser` - JSON request parsing
- `nodemon` - Development auto-reload

### Step 2: Initialize Database

Create the database with schema:

```powershell
npm run init-db
```

**With sample data:**

```powershell
npm run init-db -- --with-sample-data
```

This creates:
- `water_management.db` file
- Tables: `purchases`, `sales`, `debts`
- Indexes for optimized queries
- Optional sample records for testing

## Running the Application

### Development Mode (with auto-reload)

```powershell
npm run dev
```

Server will restart automatically when you edit files.

### Production Mode

```powershell
npm start
```

Server runs at: **http://localhost:3000**

## Database Schema

### Purchases Table

```sql
CREATE TABLE purchases (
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
```

### Sales Table

```sql
CREATE TABLE sales (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    price_per_bottle REAL NOT NULL,
    total_price REAL NOT NULL,
    customer TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Debts Table

```sql
CREATE TABLE debts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    amount REAL NOT NULL,
    quantity INTEGER NOT NULL,
    notes TEXT,
    status TEXT DEFAULT 'unpaid' CHECK(status IN ('paid', 'unpaid')),
    paid_date TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## API Endpoints

### Purchases

- `GET /api/purchases` - List all purchases
- `GET /api/purchases/:id` - Get single purchase
- `POST /api/purchases` - Create new purchase
- `DELETE /api/purchases/:id` - Delete purchase

### Sales

- `GET /api/sales` - List all sales
- `GET /api/sales/:id` - Get single sale
- `POST /api/sales` - Create new sale
- `DELETE /api/sales/:id` - Delete sale

### Debts

- `GET /api/debts` - List all debts
- `GET /api/debts/:id` - Get single debt
- `POST /api/debts` - Create new debt
- `PATCH /api/debts/:id/pay` - Mark debt as paid
- `DELETE /api/debts/:id` - Delete debt

### Dashboard

- `GET /api/summary` - Get dashboard statistics
- `GET /api/health` - Check server health

## Example API Usage

### Create a Sale (JavaScript)

```javascript
const saleData = {
    date: '2025-02-01',
    quantity: 12,
    pricePerBottle: 1.50,
    customer: 'John Doe'
};

const response = await fetch('http://localhost:3000/api/sales', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(saleData)
});

const result = await response.json();
console.log(result); // { id: 123, message: 'Sale recorded successfully' }
```

### Get All Debts

```javascript
const response = await fetch('http://localhost:3000/api/debts');
const debts = await response.json();
console.log(debts); // Array of debt records
```

## File Structure

```
water/
├── server.js               # Express API server
├── init-database.js        # Database initialization script
├── api-client.js          # Frontend API communication layer
├── script-db.js           # Database-enabled frontend logic
├── dashboard.html         # Updated to use database
├── charts.js              # Analytics (works with database)
├── water_management.db    # SQLite database file (created by init-db)
├── package.json           # Node.js dependencies
└── node_modules/          # Installed packages
```

## Migration from localStorage

The application now uses:
- **api-client.js** - Handles all HTTP requests to server
- **script-db.js** - Replaces localStorage with API calls
- **server.js** - RESTful API backend
- **SQLite database** - Persistent data storage

Old localStorage data is **not migrated automatically**. You can:
1. Export old data manually if needed
2. Start fresh with the database
3. Use sample data for testing: `npm run init-db -- --with-sample-data`

## Troubleshooting

### Server won't start

```powershell
# Check if port 3000 is already in use
netstat -ano | findstr :3000

# Kill the process if needed (replace PID with actual number)
taskkill /PID <PID> /F

# Try starting again
npm start
```

### Database locked error

- Close the server (Ctrl+C)
- Delete `water_management.db`
- Run `npm run init-db` again

### Cannot connect to database

- Ensure server is running: `npm start`
- Check console for error messages
- Verify database file exists: `dir water_management.db`

### API returns 404

- Check API endpoint URL matches server.js routes
- Ensure `/api/` prefix is included
- Verify HTTP method (GET/POST/PATCH/DELETE)

## Database Management

### View database contents (using sqlite3)

```powershell
# Install sqlite3 CLI
npm install -g sqlite3

# Open database
sqlite3 water_management.db

# List tables
.tables

# Query data
SELECT * FROM sales;
SELECT * FROM purchases;
SELECT * FROM debts WHERE status = 'unpaid';

# Exit
.quit
```

### Backup database

```powershell
# Create backup
Copy-Item water_management.db -Destination "backup_$(Get-Date -Format 'yyyy-MM-dd').db"
```

### Reset database

```powershell
# Delete database
Remove-Item water_management.db

# Recreate with fresh schema
npm run init-db
```

## Production Deployment

For production environments:

1. **Environment Variables**: Use `.env` file for configuration
2. **Port Configuration**: Set custom port via `PORT` environment variable
3. **CORS**: Update CORS settings in `server.js` for your domain
4. **HTTPS**: Use reverse proxy (nginx/Apache) for SSL
5. **Process Manager**: Use PM2 or similar to keep server running

## Benefits of Database Backend

✅ **Persistent Storage** - Data survives browser cache clears  
✅ **Multi-User Support** - Multiple users can access same data  
✅ **Data Integrity** - ACID compliance ensures consistency  
✅ **Better Performance** - Indexed queries for faster searches  
✅ **Scalability** - Can handle thousands of records  
✅ **Backup/Restore** - Easy database file management  
✅ **API Access** - External apps can integrate via REST API  
✅ **Security** - Server-side validation and authentication

## Next Steps

- [ ] Implement user authentication API
- [ ] Add data export (CSV/Excel)
- [ ] Add data import functionality
- [ ] Implement audit logging
- [ ] Add user roles and permissions
- [ ] Deploy to production server
