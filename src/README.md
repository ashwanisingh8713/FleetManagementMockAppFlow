# 🚗 Fleet Management Android App

A comprehensive Fleet Management System built with React, TypeScript, and Tailwind CSS, designed specifically for Android mobile devices.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Components Overview](#components-overview)
- [Usage Guide](#usage-guide)
- [Data Flow](#data-flow)
- [Customization](#customization)

## ✨ Features

### 🚙 Vehicle Management
- Complete fleet overview with real-time status
- Individual vehicle details and editing
- Vehicle registration with multi-step form
- Document management with expiry tracking
- Version history for all vehicle changes

### 💰 Cost Management
- **21+ Cost Categories**: Insurance, Permit, Diesel, Toll, Maintenance, etc.
- **Trip-Linked Costs**: Link every expense to specific trips
- **Smart Route Selection**: Choose from Active, Scheduled, or Completed trips
- **Grouped Trip Dropdown**: Trips organized by status with visual indicators
- **Complete Audit Trail**: Track who added costs and when
- **Cost History**: Full historical data with search and filter

### 🗺️ Trip Management
- **4-Tab System**: Active, Scheduled, Completed, Deleted
- **Financial Tracking**: Revenue, costs, and profit per trip
- **Cost Breakdown**: Detailed expense categories for each trip
- **Edit & Delete**: Full trip management with confirmation modals
- **Deleted Trip Audit**: Track deletion metadata (who, when, original status)
- **Trip Details View**: Comprehensive trip analysis with cost breakdown

### 🔧 Maintenance Scheduler
- Scheduled maintenance tasks
- Overdue maintenance alerts
- Complete service history
- Cost tracking per maintenance item

### 📊 Reports & Analytics
- **Time Periods**: Daily, Weekly, Monthly, Yearly views
- **Financial Reports**: P&L, Revenue vs Cost analysis
- **Vehicle Performance**: Individual vehicle analytics
- **Cost Category Breakdown**: Detailed P&L by category
- **Operational Metrics**: Trip statistics, fuel efficiency

### 🏠 Dashboard
- Quick stats overview (vehicles, drivers, alerts, routes)
- Financial overview with trends (revenue, costs, profit)
- Operational metrics (trips, costs, fuel)
- Document expiry alerts (expired and expiring soon)
- Active vehicle tracking

### ⚙️ Additional Features
- Driver management
- Live vehicle tracking (map view)
- Push notification center
- Comprehensive settings
- Mobile-optimized UI

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4.0
- **Icons**: Lucide React
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Vite
- **Target Platform**: Android Mobile (responsive design)

## 📦 Installation

### Prerequisites
```bash
Node.js 18 or higher
npm or yarn package manager
```

### Setup Steps

1. **Clone or download the project**
```bash
# If using git
git clone [your-repo-url]
cd fleet-management-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Install required packages** (if not included)
```bash
npm install react react-dom
npm install lucide-react
npm install typescript @types/react @types/react-dom
```

4. **Run development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:5173
```

For best mobile experience, open Chrome DevTools (F12) and toggle device toolbar (Ctrl+Shift+M) to simulate Android device.

## 📁 Project Structure

```
fleet-management-app/
├── App.tsx                              # Main application entry & routing
├── styles/
│   └── globals.css                      # Global styles & Tailwind config
├── components/
│   ├── Dashboard.tsx                    # Main dashboard
│   ├── VehicleList.tsx                  # All vehicles list
│   ├── VehicleDetails.tsx               # Individual vehicle details
│   ├── VehicleRegistration.tsx          # New vehicle registration
│   ├── VehicleCostEntry.tsx             # Cost entry with trip linking ⭐
│   ├── VehicleCostDetails.tsx           # Vehicle cost breakdown
│   ├── DriverList.tsx                   # Driver management
│   ├── MapView.tsx                      # Live tracking map
│   ├── TripManagement.tsx               # Trip management system ⭐
│   ├── TripDetails.tsx                  # Trip cost analysis ⭐
│   ├── MaintenanceScheduler.tsx         # Maintenance scheduling
│   ├── Reports.tsx                      # Reports & analytics
│   ├── CostCategoryPL.tsx               # P&L by category
│   ├── Notifications.tsx                # Notification center
│   └── Settings.tsx                     # App settings
└── components/ui/                       # Reusable UI components
    └── [various UI components]
```

⭐ = Recently enhanced with cost tracking features

## 🧩 Components Overview

### App.tsx
Main application component handling:
- Screen routing and navigation
- State management for selected vehicle/trip
- Screen transitions

### Dashboard.tsx
Homepage showing:
- Quick stats cards
- Financial overview (collapsible)
- Operational metrics (collapsible)
- Document expiry alerts
- Active vehicles
- Side menu navigation

### VehicleCostEntry.tsx
Cost entry system featuring:
- **2-Tab Interface**: Add Cost | History
- **Vehicle Selection**: Dropdown with all vehicles
- **Smart Route Selection**: 
  - Automatically loads trips for selected vehicle
  - Groups trips by status (🟢 Active, 🔵 Scheduled, ✅ Completed)
  - Shows Trip ID and full route in dropdown
- **21+ Cost Categories** with emoji icons
- **Complete Form Fields**:
  - Category, Amount, Date, Time
  - Description, Payment Method
  - Invoice Number, Vendor
  - Trip ID (auto-filled), Route (auto-filled)
- **Cost History** with summary and details

### TripManagement.tsx
Trip management featuring:
- **4 Tabs**: Active, Scheduled, Completed, Deleted
- **Trip Cards** showing:
  - Trip info (ID, vehicle, driver, route)
  - Progress tracking (for active trips)
  - **Financial Summary**: Revenue, Cost, Profit
- **Edit Mode**: Pre-filled forms for modifications
- **Delete Tracking**: Audit trail with deletion metadata
- **Search & Filter**: Find trips quickly

### TripDetails.tsx
Detailed trip view showing:
- **Financial Summary**: Revenue, Total Cost, Net Profit with margin %
- **Cost Breakdown by Category**: Visual bars with percentages
- **Detailed Transactions**: Individual cost entries with timestamps
- **Trip Information**: Complete trip details

## 📖 Usage Guide

### Adding a Cost Entry

1. Navigate to **Dashboard** → Click "Add Vehicle Costs" in menu
2. Select **Add Cost** tab
3. **Select Vehicle Number** from dropdown
4. **Select Route (Trip)** - dropdown automatically shows:
   - 🟢 Active Trips for this vehicle
   - 🔵 Scheduled Trips for this vehicle
   - ✅ Completed Trips for this vehicle
5. Select **Cost Category** (Diesel, Toll, Maintenance, etc.)
6. Enter **Amount**, **Date**, and **Time**
7. Add optional **Description**, **Vendor**, **Invoice Number**
8. Choose **Payment Method**
9. Click **"Add Cost Entry"**
10. View in **History** tab

### Managing Trips

1. Navigate to **Dashboard** → Click "Trip Management"
2. Use tabs to view **Active**, **Scheduled**, **Completed**, or **Deleted** trips
3. **View Financials** on each trip card:
   - Revenue (blue)
   - Total Cost (red)
   - Profit (green/orange)
4. Click **"View Details →"** to see complete cost breakdown
5. Click **Edit** icon to modify trip details
6. Click **Delete** icon to remove trip (moves to Deleted tab)

### Viewing Trip Costs

1. From **Trip Management**, click **"View Details →"** on any trip
2. See complete breakdown:
   - Financial Summary with profit margin
   - Cost by Category (visual bars)
   - Detailed Transactions with timestamps
   - Trip route and information

### Viewing Vehicle Costs

1. Navigate to **Dashboard** → Click "Reports & Analytics"
2. Scroll to **"Vehicle Cost Analysis"** section
3. Click on any vehicle card
4. View **cost categories** and click to see filtered details
5. See all transactions for that vehicle

## 🔄 Data Flow

```
User Action
    ↓
Component State Update
    ↓
UI Re-render
    ↓
Display Updated Data
```

### Cost Entry Flow
```
Select Vehicle
    ↓
Load Vehicle Trips (Active/Scheduled/Completed)
    ↓
Select Trip from Grouped Dropdown
    ↓
Trip ID & Route Auto-Fill
    ↓
Enter Cost Details
    ↓
Submit → Add to History
    ↓
Linked to Trip & Vehicle
```

### Trip Cost Tracking Flow
```
Trip Created
    ↓
Costs Added (linked to Trip ID)
    ↓
Revenue Entered
    ↓
Profit Calculated (Revenue - Total Costs)
    ↓
Displayed on Trip Card & Details View
```

## 🎨 Customization

### Adding New Cost Categories

Edit `VehicleCostEntry.tsx`:

```typescript
const costCategories: CostCategory[] = [
  // ... existing categories
  'Your New Category',
];

// Add icon
const getCategoryIcon = (category: string) => {
  const icons: { [key: string]: string } = {
    // ... existing icons
    'Your New Category': '🆕',
  };
  return icons[category] || '💰';
};
```

### Changing Color Scheme

Edit `styles/globals.css`:

```css
:root {
  --primary: #your-color;
  --secondary: #your-color;
  /* ... other colors */
}
```

### Adding New Screens

1. Create new component in `/components/`
2. Add route in `App.tsx`:

```typescript
case 'your-screen':
  return <YourScreen onBack={navigateBack} />;
```

3. Add menu item in `Dashboard.tsx`:

```typescript
{ 
  id: 'your-screen', 
  label: 'Your Screen', 
  icon: YourIcon, 
  screen: 'your-screen' 
}
```

## 📊 Data Models

### Trip Data Structure
```typescript
{
  id: string;                    // e.g., "T001"
  vehicleId: string;             // e.g., "VH-001"
  vehicleName: string;           // e.g., "Ford Transit"
  driverName: string;
  startLocation: string;
  endLocation: string;
  revenue: number;
  costs: {
    diesel: number;
    toll: number;
    driverAllowance: number;
    maintenance: number;
    other: number;
  };
  // ... additional fields
}
```

### Cost Entry Data Structure
```typescript
{
  id: string;
  category: string;              // Cost category
  amount: string;
  date: string;
  time: string;
  tripId: string;                // Linked trip
  route: string;                 // Trip route
  description: string;
  paymentMethod: string;
  invoiceNumber: string;
  vendor: string;
  addedBy: string;
  addedOn: string;
}
```

## 🔐 Security Notes

⚠️ **Important**: This is a UI prototype with mock data. For production:

1. Implement proper authentication
2. Add backend API integration
3. Secure all API endpoints
4. Implement data validation
5. Add error handling
6. Use environment variables for sensitive data
7. Implement role-based access control

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Output will be in `/dist` folder.

### Deploy to Hosting

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

#### Android WebView
Wrap the built app in Android WebView for native Android app.

## 📝 License

[Your License Here]

## 👥 Contributors

[Your Name/Team]

## 📧 Contact

For questions or support: [Your Contact Info]

---

**Made with ❤️ for Fleet Management**

*Current Version: 1.0.0*
*Last Updated: December 9, 2024*
