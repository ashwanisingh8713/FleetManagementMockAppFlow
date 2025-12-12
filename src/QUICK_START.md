# 🚀 Quick Start Guide - Fleet Management App

Get up and running in 5 minutes!

## 📋 Prerequisites Checklist

- [ ] Node.js 18+ installed
- [ ] npm or yarn installed
- [ ] Code editor (VS Code recommended)
- [ ] Chrome browser for testing

## ⚡ Quick Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run the App
```bash
npm run dev
```

### Step 3: Open in Browser
```
http://localhost:5173
```

### Step 4: View on Mobile Screen
Press `F12` in Chrome → Click mobile icon (or `Ctrl+Shift+M`) → Select any Android device

## 🎯 Quick Tour

### 1. Dashboard (Homepage)
- See fleet overview with 48 vehicles, 42 drivers
- Check financial metrics (revenue, costs, profit)
- View document alerts (expired/expiring)
- Click menu icon (☰) to navigate

### 2. Add a Cost Entry
```
Menu → Add Vehicle Costs
    ↓
Select Vehicle: VH-001
    ↓
Select Route: T001 - Warehouse A → Client Site (from dropdown)
    ↓
Cost Category: Diesel
Amount: 150
Date: Today
    ↓
Click "Add Cost Entry"
```

### 3. View Trip Costs
```
Menu → Trip Management
    ↓
Click "View Details →" on any trip
    ↓
See complete cost breakdown
```

### 4. Check Vehicle Details
```
Dashboard → Click any vehicle card
    ↓
View tabs: Overview | Documents | Maintenance | Costs
```

## 📱 Test Scenarios

### Scenario 1: Add Diesel Cost to Active Trip
1. Go to "Add Vehicle Costs"
2. Select "VH-001 - Toyota Fortuner"
3. Route dropdown shows trips grouped by status:
   - 🟢 Active Trips (2 trips)
   - 🔵 Scheduled Trips (2 trips)
   - ✅ Completed Trips (2 trips)
4. Select: "T001 - Warehouse A, Downtown → Client Site, Uptown"
5. Trip ID auto-fills: "T001"
6. Route auto-fills: "Warehouse A, Downtown → Client Site, Uptown"
7. Select Category: "⛽ Diesel"
8. Enter Amount: "180"
9. Submit
10. Go to Trip Management → Active tab → Find T001
11. See updated cost in financial summary!

### Scenario 2: View Profit on Completed Trip
1. Menu → Trip Management
2. Switch to "Completed" tab
3. Look at any trip card
4. See financial boxes:
   - Revenue: $1,800 (blue)
   - Total Cost: $375 (red)
   - Profit: $1,425 (green) ✅
5. Click "View Details →"
6. See profit margin: "79.2%"
7. View cost breakdown by category

### Scenario 3: Track Deleted Trip
1. Menu → Trip Management
2. Active tab → Click edit icon on any trip
3. Click delete icon
4. Confirm deletion
5. Switch to "Deleted" tab
6. See deleted trip with:
   - Red border
   - "Was: Active" badge
   - Deletion date, time, and user

## 🗂️ Key Screens to Explore

| Screen | What to Check |
|--------|---------------|
| **Dashboard** | Stats, financial overview, alerts |
| **Trip Management** | 4 tabs (Active/Scheduled/Completed/Deleted) |
| **Trip Details** | Cost breakdown with visual bars |
| **Vehicle Cost Entry** | Smart trip dropdown with grouping |
| **Reports & Analytics** | Time period reports, vehicle analysis |
| **Vehicle Details** | Documents, maintenance, costs |
| **Maintenance Scheduler** | Scheduled/overdue/history |

## 💡 Key Features to Test

### ✅ Cost-to-Trip Linking
- Add cost → Select vehicle → See trips dropdown
- Trips grouped by status (Active/Scheduled/Completed)
- Trip ID auto-fills from selection
- View cost in trip details

### ✅ Financial Tracking
- Every trip shows revenue, cost, profit
- Color-coded (blue/red/green)
- Profit margin percentage
- Cost breakdown by category

### ✅ Deleted Trip Audit
- Delete a trip
- Check "Deleted" tab
- See deletion metadata (date, time, user)
- Original status preserved

### ✅ Document Alerts
- Dashboard shows expired documents (red)
- Dashboard shows expiring soon (orange)
- Click to view vehicle details

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173

# Or use different port
npm run dev -- --port 3000
```

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### App Not Loading
```bash
# Check Node version (should be 18+)
node --version

# Update npm
npm install -g npm@latest
```

## 📚 Next Steps

1. **Read Full Documentation**:
   - `/README.md` - Complete overview
   - `/COMPONENTS_GUIDE.md` - Component details
   - `/SOURCE_CODE_DOCUMENTATION.md` - Architecture

2. **Customize the App**:
   - Edit colors in `/styles/globals.css`
   - Add new cost categories in `VehicleCostEntry.tsx`
   - Create custom reports

3. **Add Backend**:
   - Connect to API
   - Add authentication
   - Implement real-time updates

## 🎓 Learning Path

### Beginner
1. Navigate through all screens
2. Add cost entries
3. View trip financials
4. Check vehicle details

### Intermediate
1. Understand component structure
2. Modify existing components
3. Add new cost categories
4. Customize styling

### Advanced
1. Add new screens
2. Implement API integration
3. Add authentication
4. Deploy to production

## 📞 Need Help?

- Check `/COMPONENTS_GUIDE.md` for component details
- Review `/README.md` for features
- Look at component source code with comments
- Search for similar patterns in existing code

## 🎉 You're Ready!

Start exploring the app and testing features. The entire codebase is available for you to study and customize!

**Happy Coding! 🚗💨**

---

*Quick Start Guide - Fleet Management App v1.0*
*Last Updated: December 9, 2024*
