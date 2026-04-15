# 📊 Analytics & Data Visualization

## Overview
The Analytics section provides comprehensive visual insights into your water sales business with 7 interactive charts powered by Chart.js.

## Features

### 1. **Sales Revenue Trend** 💰
- **Type**: Line Chart
- **Shows**: Daily revenue over time
- **Insights**: Track sales performance and identify peak sales days
- **Color**: Blue gradient fill

### 2. **Bottles Sold Over Time** 🍶
- **Type**: Bar Chart  
- **Shows**: Number of bottles sold per day
- **Insights**: Monitor sales volume trends
- **Color**: Cyan bars with blue borders

### 3. **Inventory Movement** 📦
- **Type**: Line Chart
- **Shows**: Stock levels over time (purchases - sales - debts)
- **Insights**: Track inventory flow and prevent stockouts
- **Color**: Teal gradient

### 4. **Revenue vs Investment** 📈
- **Type**: Dual Bar Chart
- **Shows**: Side-by-side comparison of revenue and costs
- **Insights**: Quickly identify profitable periods
- **Colors**: Green (revenue) vs Red (investment)

### 5. **Monthly Sales Comparison** 📅
- **Type**: Dual-Axis Line Chart
- **Shows**: Monthly revenue and bottles sold
- **Insights**: Long-term trends and seasonal patterns
- **Colors**: Blue (revenue) and Orange (bottles)
- **Special**: Two Y-axes for different metrics

### 6. **Debt Status Distribution** 💳
- **Type**: Doughnut Chart
- **Shows**: Paid vs unpaid customer debts
- **Insights**: Debt collection performance
- **Colors**: Green (paid), Yellow (unpaid), Gray (no debts)

### 7. **Average Sale Per Transaction** 🎯
- **Type**: Bar Chart
- **Shows**: Weekly average transaction value
- **Insights**: Customer purchasing behavior
- **Color**: Purple

## Time Period Filter

Choose from multiple time ranges:
- **Last 7 Days** - Weekly snapshot
- **Last 14 Days** - Two-week trends
- **Last 30 Days** - Monthly overview (default)
- **Last 60 Days** - Two-month analysis
- **Last 90 Days** - Quarterly review
- **All Time** - Complete history

## Usage

### Accessing Analytics
1. Click **Analytics** (📈) in the sidebar navigation
2. Charts will automatically load with the last 30 days of data
3. Use the period dropdown to change the time range
4. Click **🔄 Refresh Charts** to manually update

### Auto-Updates
- Charts automatically refresh when you:
  - Record a new purchase
  - Record a new sale
  - Record a new debt
  - Delete any record
  - Mark a debt as paid

### Responsive Design
- **Desktop**: 2-column grid layout
- **Tablet**: Adjusts to single column if needed
- **Mobile**: Full-width charts with optimized height
- Charts are touch-friendly and interactive

## Chart Interactions

### Hover Effects
- Hover over any data point to see detailed values
- Tooltips show formatted currency (VT) and quantities
- Card containers lift slightly on hover

### Legend
- Click legend items to show/hide datasets
- Useful for focusing on specific metrics

### Responsive Sizing
- Charts automatically resize with window
- Maintain aspect ratio for readability
- Optimized canvas heights for different screen sizes

## Technical Details

### Library
- **Chart.js v4.4.0** - Industry-standard charting library
- CDN hosted for fast loading
- Zero configuration required

### Performance
- Charts only render when Analytics section is active
- Efficient data aggregation algorithms
- Smooth 60fps animations
- Minimal memory footprint

### Color Scheme
Matches the SLC Water Management theme:
- Primary Blue: `#1e5aa8`
- Accent Cyan: `#00b4d8`
- Teal: `#38b2ac`
- Success Green: `#28a745`
- Danger Red: `#dc3545`
- Warning Yellow: `#ffc107`

### Data Processing
- **Aggregation**: Groups data by date/week/month
- **Filtering**: Efficiently filters by date range
- **Calculation**: Real-time stock levels, averages, totals
- **Sorting**: Chronological ordering

## Customization

### Adding More Charts
Edit `charts.js` and add your chart function:

```javascript
function renderMyChart(period) {
    const ctx = document.getElementById('myChart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (chartInstances.myChart) {
        chartInstances.myChart.destroy();
    }
    
    // Create new chart
    chartInstances.myChart = new Chart(ctx, {
        type: 'bar', // or 'line', 'pie', etc.
        data: { /* your data */ },
        options: { /* your options */ }
    });
}

// Add to renderAllCharts()
function renderAllCharts(period) {
    // ... existing charts ...
    renderMyChart(period);
}
```

### Changing Colors
Edit the `chartColors` object in `charts.js`:

```javascript
const chartColors = {
    primary: '#1e5aa8',  // Your custom color
    secondary: '#2874d6',
    // ... more colors
};
```

### Adjusting Chart Heights
Edit `.chart-container` in `styles.css`:

```css
.chart-container {
    min-height: 350px; /* Adjust this value */
}

canvas {
    max-height: 280px; /* Adjust this value */
}
```

## Troubleshooting

### Charts Not Showing
1. Check if you have data recorded (sales/purchases)
2. Ensure you're on the Analytics tab
3. Try clicking the Refresh Charts button
4. Check browser console for errors

### Charts Appear Small
- Charts automatically resize to container
- On mobile, ensure you're scrolling horizontally if needed
- Check that browser zoom is at 100%

### Data Not Updating
- Ensure records are being saved (check other tabs)
- Click Refresh Charts button
- Switch to another section and back to Analytics
- Clear browser cache if needed

## Best Practices

### For Accurate Trends
- Record sales daily for smooth trend lines
- Enter purchases when they occur
- Keep debt records updated
- Use consistent date formats

### For Better Insights
- Review monthly charts for long-term planning
- Compare revenue vs investment regularly
- Monitor inventory to prevent stockouts
- Track debt status weekly

### Performance Tips
- Use shorter time periods (7-30 days) for faster rendering
- Clear old data periodically if not needed
- Avoid having the Analytics tab open during bulk data entry

## Future Enhancements

Potential features to add:
- [ ] Export charts as images (PNG/PDF)
- [ ] Custom date range picker
- [ ] Profit margin charts
- [ ] Top customers by sales
- [ ] Supplier comparison
- [ ] Forecast predictions
- [ ] Email reports
- [ ] Print-friendly view

## Files Modified

- `dashboard.html` - Added Analytics section and chart containers
- `charts.js` - Chart rendering logic (NEW)
- `styles.css` - Chart styling and responsive design
- `script.js` - Auto-refresh integration

---

**Built with** ❤️ **using Chart.js**
