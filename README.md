# SLC Water Records Management System

A professional, full-stack web application for tracking water sales and inventory with a beautiful blue-themed interface and SQLite database backend.

## ✨ Latest Updates

🎉 **Database Backend Live!** - Now using SQLite for persistent data storage  
📊 **Analytics Dashboard** - 7 interactive charts for sales trends and insights  
🚀 **REST API** - Full CRUD operations via Express server  
💾 **Reliable Storage** - No more localStorage - production-ready database

## 🎨 Features

- 🏠 **Professional Landing Page** - Welcoming entry point with feature highlights
- 🔐 **Secure Login System** - Authentication required to access dashboard
- 📦 **Inventory Management** - Log carton purchases with supplier tracking
- 📝 **Sales Tracking** - Record sales with customer information
- 💳 **Debt Management** - Track customer debts with payment status
- 📊 **Real-time Analytics** - 7 interactive Chart.js visualizations
- 💰 **Financial Dashboard** - Revenue, investment, and net profit at a glance
- 📋 **Complete History** - Separate purchase, sales, and debt tables
- ⚠️ **Stock Alerts** - Prevents overselling with inventory checks
- 💾 **SQLite Database** - Persistent data storage with sql.js
- 🌐 **REST API** - Full backend with Express server
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### 1. Install Dependencies

```powershell
npm install
```

**✅ No build tools required!** Uses pure JavaScript sql.js

### 2. Initialize Database

```powershell
# Create database with sample data
npm run init-db -- --with-sample-data

# Or create empty database
npm run init-db
```

### 3. Start Server

```powershell
# Production mode
npm start

# Development mode (auto-reload)
npm run dev
```

Server runs at: **http://localhost:3000**

### 4. Access Application

Open in browser: **http://localhost:3000/dashboard.html**

**Demo Credentials:**
- Username: `admin` | Password: `admin123`
- Username: `slc` | Password: `water2026`
- Username: `manager` | Password: `manager123`

## 📁 File Structure

```
water/
├── index.html              - Landing page
├── login.html              - Login page
├── dashboard.html          - Main dashboard
├── styles.css              - Professional blue theme
├── auth.js                 - Authentication logic
├── server-sqljs.js         - Express API server ⭐
├── database.js             - sql.js database wrapper ⭐
├── init-database-sqljs.js  - Database initialization ⭐
├── api-client.js           - Frontend API layer ⭐
├── script-db.js            - Database-enabled logic ⭐
├── charts.js               - Analytics visualizations
├── water_management.db     - SQLite database file ⭐
├── package.json            - Node.js dependencies
├── logo.svg                - Fallback logo
├── logo.png                - Custom logo (optional)
└── README.md               - Documentation
```

⭐ = New database-related files

## 📊 Analytics Dashboard

### 7 Interactive Charts

1. **Sales Trend** - Daily revenue over time (line chart)
2. **Bottles Sold** - Weekly bottle quantities (bar chart)
3. **Inventory Movement** - Stock levels over time (line chart)
4. **Revenue vs Investment** - Profit comparison (dual bar chart)
5. **Monthly Comparison** - Sales vs purchases by month (dual-axis)
6. **Debt Status** - Paid vs unpaid distribution (doughnut chart)
7. **Average Sale** - Weekly transaction averages (bar chart)

**Time Period Filters:** 7, 14, 30, 60, 90 days, or all time

## 🌐 REST API Endpoints

### Purchases
```
GET    /api/purchases          - List all purchases
GET    /api/purchases/:id      - Get single purchase
POST   /api/purchases          - Create new purchase
DELETE /api/purchases/:id      - Delete purchase
```

### Sales
```
GET    /api/sales              - List all sales
GET    /api/sales/:id          - Get single sale
POST   /api/sales              - Create new sale
DELETE /api/sales/:id          - Delete sale
```

### Debts
```
GET    /api/debts              - List all debts
GET    /api/debts/:id          - Get single debt
POST   /api/debts              - Create new debt
PATCH  /api/debts/:id/pay      - Mark debt as paid
DELETE /api/debts/:id          - Delete debt
```

### Dashboard
```
GET    /api/summary            - Dashboard statistics
GET    /api/health             - Server health check
```

## 💾 Database Schema

### Purchases Table
- `id` - Auto-increment primary key
- `date` - Purchase date
- `cartons` - Number of cartons
- `bottles_per_carton` - Bottles per carton
- `total_bottles` - Calculated total
- `cost_per_carton` - Cost per carton (VT)
- `total_cost` - Calculated total cost
- `supplier` - Supplier name
- `created_at` - Timestamp

### Sales Table
- `id` - Auto-increment primary key
- `date` - Sale date
- `quantity` - Number of bottles
- `price_per_bottle` - Price per bottle (VT)
- `total_price` - Calculated total
- `customer` - Customer name
- `created_at` - Timestamp

### Debts Table
- `id` - Auto-increment primary key
- `date` - Debt date
- `customer_name` - Customer name
- `amount` - Debt amount (VT)
- `quantity` - Number of bottles
- `notes` - Additional notes
- `status` - 'paid' or 'unpaid'
- `paid_date` - Payment date
- `created_at` - Timestamp
- `updated_at` - Last update timestamp

## 🎨 Brand Colors

The app uses SLC brand colors:
- **Primary Blue**: #1e5aa8
- **Secondary Blue**: #2874d6  
- **Accent Cyan**: #00b4d8
- **Dark Blue**: #0d3d6b
- **Teal Accent**: #38b2ac

## 🔒 Technology Stack

**Frontend:**
- HTML5, CSS3, JavaScript (vanilla)
- Chart.js v4.4.0 for data visualization
- Responsive design with CSS Grid & Flexbox

**Backend:**
- Node.js with Express.js
- sql.js (pure JavaScript SQLite)
- CORS enabled for API access
- Body-parser for JSON handling

**Database:**
- SQLite via sql.js
- No build tools required
- Persistent file storage
- ACID compliance

## 💡 Pro Tips

1. **First Time**: Initialize database with sample data: `npm run init-db -- --with-sample-data`
2. **Development**: Use `npm run dev` for auto-reload on code changes
3. **Backup**: Copy `water_management.db` file regularly
4. **Reset**: Delete database file and run `npm run init-db` to start fresh
5. **API Testing**: Use PowerShell `Invoke-RestMethod` or Postman
6. **Charts**: Click period filter (7/14/30/60/90 days) to change time range
7. **Production**: Keep server running with PM2 or similar process manager

## 🛠️ Development

### Start Development Server

```powershell
npm run dev
```

Server auto-restarts on file changes.

### Database Management

```powershell
# View database location
dir water_management.db

# Backup database
Copy-Item water_management.db backup_$(Get-Date -Format 'yyyy-MM-dd').db

# Reset database
Remove-Item water_management.db
npm run init-db
```

### Testing API

```powershell
# Get all sales
Invoke-RestMethod http://localhost:3000/api/sales | ConvertTo-Json

# Create new sale
$sale = @{
    date = "2026-04-16"
    quantity = 10
    pricePerBottle = 1.50
    customer = "Test Customer"
} | ConvertTo-Json

Invoke-RestMethod -Uri http://localhost:3000/api/sales -Method POST -Body $sale -ContentType "application/json"
```

## 📱 Mobile Support

Fully responsive design:
- Touch-friendly buttons
- Readable on small screens
- Horizontal scrollable sidebar on mobile
- Mobile-optimized charts
- Responsive tables

## ⚙️ Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

## 📚 Documentation

- [DATABASE_SETUP.md](DATABASE_SETUP.md) - Complete database setup guide
- [ROUTES.md](ROUTES.md) - Navigation and routing details
- [ANALYTICS.md](ANALYTICS.md) - Charts and analytics documentation
- [SUCCESS.md](SUCCESS.md) - Installation success confirmation

## 🔧 Troubleshooting

### Server won't start
```powershell
# Check port 3000
netstat -ano | findstr :3000
# Kill if needed
taskkill /PID <PID> /F
```

### Database errors
```powershell
# Reset database
Remove-Item water_management.db
npm run init-db
```

### Frontend not loading data
1. Ensure server is running: `npm start`
2. Check console for errors (F12)
3. Test API: `Invoke-RestMethod http://localhost:3000/api/health`

## 📄 License

MIT License - Free to use and modify

---

**© 2026 SLC Water Records Management** | Built for efficient water sales tracking with professional database backend
- 💾 **Auto-Save**: All data is automatically saved to your browser's local storage
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## How to Use

1. **Open the Application**
   - Simply open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
   - No server or installation required!

2. **Record Carton Purchases**
   - Select the date (defaults to today)
   - Enter the number of cartons purchased
   - Enter bottles per carton (defaults to 12)
   - Enter the cost per carton
   - Optionally add supplier name
   - Click "Record Purchase"

3. **Record a Sale**
   - Select the date (defaults to today)
   - Enter the quantity of bottles sold
   - Enter the price per bottle
   - Optionally add a customer name
   - Click "Record Sale"
   - System will alert you if stock is insufficient

4. **View Your Data**
   - The summary shows current stock, sales totals, revenue, investment, and net profit
   - Two tables show purchase and sales history
   - Click "Delete" to remove a specific entry
   - Click "Clear All Data" to start fresh

## Data Storage

AlAlways record purchases first to build up your inventory
- The date fields default to today for quick entry
- The system automatically calculates total bottles from cartons × bottles per carton
- Stock levels update automatically when you record purchases and sales
- Net profit is color-coded: green for profit, red for loss
- You can adjust bottles per carton and cost per carton for different suppliers
- Use the customer and supplier fields to track business relationships
- The application works completelydata never leaves your device
- ⚠️ Data is browser-specific (clearing browser data will erase sales records)
- ⚠️ Data is not backed up automatically (consider exporting regularly)

## Tips

- The date field defaults to today for quick entry
- You can edit price per bottle for different pricing scenarios
- Use the customer field to track who purchased (optional)
- The application works offline once loaded

## Technical Details

- Pure HTML, CSS, and JavaScript - no dependencies
- Works in all modern browsers
- Lightweight and fast
- Mobile-responsive design

Enjoy tracking your water sales! 💧
