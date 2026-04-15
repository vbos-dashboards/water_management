# SLC Water Records Management System

A professional, secure web application for tracking water sales and inventory with a beautiful blue-themed interface matching the SLC brand.

## 🎨 Features

- 🏠 **Professional Landing Page** - Welcoming entry point with feature highlights
- 🔐 **Secure Login System** - Authentication required to access dashboard
- 📦 **Inventory Management** - Log carton purchases with supplier tracking
- 📝 **Sales Tracking** - Record sales with customer information
- 📊 **Real-time Analytics** - Live stock levels and profit calculations
- 💰 **Financial Dashboard** - Revenue, investment, and net profit at a glance
- 📋 **Complete History** - Separate purchase and sales tables
- ⚠️ **Stock Alerts** - Prevents overselling with inventory checks
- 💾 **Auto-Save** - Browser local storage for data persistence
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### 1. Access the Application
- Open `index.html` in your browser
- You'll see the SLC Water Records landing page
- Click "Get Started" to proceed

### 2. Login
**Demo Credentials:**
- Username: `admin` | Password: `admin123`
- Username: `slc` | Password: `water2026`
- Username: `manager` | Password: `manager123`

### 3. Use the Dashboard
- Record carton purchases to build inventory
- Make sales (system checks stock availability)
- View real-time analytics and reports
- Logout when done

## 📁 File Structure

```
water/
├── index.html          - Landing page
├── login.html          - Login page
├── dashboard.html      - Main dashboard
├── styles.css          - Blue-themed styles
├── auth.js            - Authentication logic
├── script.js          - Dashboard functionality
├── logo.svg           - Fallback logo
├── logo.png           - Your custom logo (optional)
└── README.md          - Documentation
```

## 🎨 Brand Colors

The app uses SLC brand colors:
- **Primary Blue**: #1e5aa8
- **Secondary Blue**: #2874d6  
- **Accent Cyan**: #00b4d8
- **Dark Blue**: #0d3d6b

### Custom Logo

To use your own SLC logo:
1. Save your logo as `logo.png`
2. Place it in the water folder
3. Recommended: 500x500px, transparent background
4. The app will fall back to SVG logo if PNG not found

## 💾 Data Storage

- All data stored in browser's localStorage
- No server required
- Completely private and offline
- Data persists across sessions
- Remember to backup important data

## 🔒 Security

- Login required for dashboard access
- Session management with "Remember me"
- Client-side auth (for demo - use server-side in production)

## 💡 Pro Tips

1. **First Time Setup**: Record purchases before making sales
2. **Quick Entry**: Date fields default to today
3. **Stock Management**: System auto-calculates inventory levels
4. **Profit Tracking**: Green = profit, Red = loss
5. **Offline Mode**: Works without internet once loaded
6. **Mobile Friendly**: Full functionality on phones/tablets

## 🛠️ Technical Details

- Pure HTML, CSS, and JavaScript
- No dependencies or frameworks
- Modern browser required (Chrome, Firefox, Edge, Safari)
- LocalStorage for data persistence
- Responsive CSS Grid layout

## 📊 Dashboard Features

### Purchase Recording
- Date selection
- Number of cartons
- Bottles per carton (default: 12)
- Cost per carton
- Supplier information

### Sales Recording  
- Date selection
- Quantity (bottles)
- Price per bottle
- Customer name (optional)
- Stock validation

### Analytics Display
- Current stock level
- Total bottles sold
- Total revenue
- Total cartons purchased
- Total investment
- Net profit/loss

## 🔄 Workflow

1. **Purchase** → Add cartons to inventory
2. **Stock** → System tracks available bottles
3. **Sell** → Record sales (checked against stock)
4. **Monitor** → View profit and performance
5. **Adjust** → Delete errors, clear data if needed

## 📱 Mobile Support

Fully responsive design:
- Touch-friendly buttons
- Readable on small screens
- Swipeable tables
- Mobile-optimized forms

## ⚙️ Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

---

**© 2026 SLC Water Records Management** | Built for efficient water sales tracking
# Water Sales Recording System

A simple, user-friendly web application for tracking sales of 1.5 liter water bottles.

## Features

- � **Record Purchases**: Log carton purchases with quantity, bottles per carton, cost, and supplier information
- 📝 **Record Sales**: Easily log each sale with date, quantity, price, and customer information
- 📊 **Inventory Tracking**: Real-time stock levels that automatically update with purchases and sales
- 💰 **Financial Summary**: View total bottles sold, revenue, investment, and net profit at a glance
- 📋 **Complete History**: Separate tables for purchases and sales with delete functionality
- ⚠️ **Stock Alerts**: Prevents overselling by checking available inventory before recording sales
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
