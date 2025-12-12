# 📚 Components Guide - Fleet Management App

Complete guide to all components in the application.

## 🗂️ File Structure

```
/
├── App.tsx                                    [Main Entry Point]
├── styles/
│   └── globals.css                            [Global Styles]
└── components/
    ├── Dashboard.tsx                          [Main Dashboard]
    ├── VehicleList.tsx                        [All Vehicles]
    ├── VehicleDetails.tsx                     [Vehicle Details]
    ├── VehicleRegistration.tsx                [Vehicle Registration]
    ├── VehicleCostEntry.tsx                   [Cost Entry System] ⭐
    ├── VehicleCostDetails.tsx                 [Vehicle Cost Analysis]
    ├── DriverList.tsx                         [Driver Management]
    ├── MapView.tsx                            [Live Tracking]
    ├── TripManagement.tsx                     [Trip Management] ⭐
    ├── TripDetails.tsx                        [Trip Cost Details] ⭐
    ├── MaintenanceScheduler.tsx               [Maintenance]
    ├── Reports.tsx                            [Reports & Analytics]
    ├── CostCategoryPL.tsx                     [P&L by Category]
    ├── Notifications.tsx                      [Notifications]
    ├── Settings.tsx                           [Settings]
    └── ui/                                    [Reusable UI Components]
```

⭐ = Components with recent cost tracking enhancements

---

## 📱 Main Components

### 1. App.tsx
**Purpose**: Main application entry point and routing manager

**Key Features**:
- Screen navigation management
- State management for selected vehicle/trip
- Route handling for all screens
- Navigation helper functions

**State**:
```typescript
- currentScreen: string
- selectedVehicleId: string | null
- selectedTripId: string | null
```

**Navigation Functions**:
- `navigateToVehicleDetails(vehicleId)`
- `navigateToCostEntry(vehicleId?)`
- `navigateToTripDetails(tripId)`
- `navigateBack()`
- `navigateBackToReports()`

---

### 2. Dashboard.tsx
**Purpose**: Main dashboard homepage with overview and quick actions

**Sections**:
1. **Header**: User greeting, menu button, notification bell
2. **Quick Stats Cards**: 
   - Total Vehicles (48)
   - Active Drivers (42)
   - Alerts (3)
   - On Route (38)
3. **Financial Overview** (Collapsible):
   - Total Revenue with trend
   - Total Costs with trend
   - Net Profit with trend
4. **Operational Metrics** (Collapsible):
   - Trips Completed
   - Average Trip Cost
   - Fuel Consumption
5. **Document Expiry Alerts**:
   - Expired Documents (red)
   - Expiring Soon (orange)
6. **Active Vehicles**: Real-time vehicle status
7. **Side Menu**: Navigation to all screens

**Props**:
```typescript
interface DashboardProps {
  onNavigate: (screen: string) => void;
  onViewVehicle: (vehicleId: string) => void;
}
```

**Key Functions**:
- `handleMenuItemClick(screen)`: Navigate to different screens
- Collapsible sections with chevron icons

---

### 3. VehicleList.tsx
**Purpose**: Display all vehicles in fleet with search and filter

**Features**:
- Search by vehicle number or model
- Filter by status (All, Active, Maintenance, Idle)
- Click vehicle to view details
- Color-coded status badges

**Props**:
```typescript
interface VehicleListProps {
  onBack: () => void;
  onSelectVehicle: (vehicleId: string) => void;
}
```

**Vehicle Card Shows**:
- Vehicle ID and model
- Status badge
- Driver name
- Current location
- Last updated time

---

### 4. VehicleDetails.tsx
**Purpose**: Detailed view of individual vehicle

**Tabs**:
1. **Overview**: Basic info, status, driver
2. **Documents**: All vehicle papers with expiry dates
3. **Maintenance**: Service history
4. **Costs**: Cost breakdown by category

**Features**:
- Edit mode for all information
- Document expiry tracking
- Version history
- Quick actions (costs, trips)

**Props**:
```typescript
interface VehicleDetailsProps {
  vehicleId: string | null;
  onBack: () => void;
}
```

---

### 5. VehicleRegistration.tsx
**Purpose**: Multi-step form for registering new vehicles

**Steps**:
1. **Basic Information**: Model, year, type, number plate
2. **Engine Details**: Engine number, chassis, capacity
3. **Documents**: All vehicle papers
4. **Additional Info**: Purchase date, price, insurance

**Features**:
- Step-by-step navigation
- Form validation
- Document upload placeholders
- Progress indicator

**Props**:
```typescript
interface VehicleRegistrationProps {
  onBack: () => void;
}
```

---

### 6. VehicleCostEntry.tsx ⭐
**Purpose**: Add and manage vehicle costs with trip linking

**Major Update**: Now supports linking costs to specific trips!

**Tabs**:
1. **Add Cost**: Entry form
2. **History**: All cost entries with summary

**Form Fields**:
```typescript
- Vehicle Number (dropdown) *required
- Route (Trip) (grouped dropdown) - NEW! ⭐
  └─ Auto-loads trips for selected vehicle
  └─ Grouped by: 🟢 Active | 🔵 Scheduled | ✅ Completed
- Cost Category (21+ categories) *required
- Amount *required
- Date & Time *required
- Description
- Payment Method
- Invoice Number
- Vendor
- Trip ID (auto-filled from route selection) ⭐
```

**Cost Categories** (21+):
- Insurance, Permit, Chalan, Fine
- Diesel, Puncture, Tyre, Oil Change
- Engine Repair, Brake Service, Battery
- AC Service, Body Work, Painting, Cleaning
- Toll, Parking
- Registration Renewal, Fitness Certificate
- Pollution Check, Other

**Smart Features**:
- **Vehicle Selection** → Automatically loads trips for that vehicle
- **Grouped Trip Dropdown**:
  - Shows trips organized by status
  - Format: "T001 - Warehouse A → Client Site"
  - Auto-fills Trip ID and Route when selected
- **Reset Logic**: Route resets when vehicle changes
- **Helper Messages**: Guides user through the process

**History Tab Shows**:
- Total costs summary
- Cost by category with percentages
- All entries with trip information
- View and Delete actions

**Props**:
```typescript
interface VehicleCostEntryProps {
  onBack: () => void;
  vehicleId?: string;  // Pre-select vehicle if provided
}
```

**Key Functions**:
```typescript
- handleInputChange(field, value)
- getTripsForVehicle(vehicleId)  // NEW! ⭐
- handleAddCost()
- handleDeleteEntry(id)
- getTotalByCategory(category)
- getCategoryIcon(category)
```

---

### 7. TripManagement.tsx ⭐
**Purpose**: Manage all trips with financial tracking

**Major Update**: Now tracks costs for every trip!

**4 Tabs**:
1. **Active**: Ongoing trips with progress
2. **Scheduled**: Upcoming trips
3. **Completed**: Finished trips
4. **Deleted**: Deleted trips with audit trail

**Trip Card Shows**:
- Trip ID, Vehicle, Driver
- Start → End locations
- Status badge
- **Financial Summary** (NEW! ⭐):
  ```
  ┌─────────────┬─────────────┬─────────────┐
  │  Revenue    │  Total Cost │   Profit    │
  │  (blue)     │   (red)     │ (green/red) │
  └─────────────┴─────────────┴─────────────┘
  ```
- "View Details →" button

**Financial Tracking**:
```typescript
costs: {
  diesel: number;
  toll: number;
  driverAllowance: number;
  maintenance: number;
  other: number;
}
```

**Features**:
- **Search**: Filter trips by ID, vehicle, or route
- **Edit Mode**: Pre-filled forms for modifications
- **Delete Tracking**: Audit trail with:
  - Deletion date and time
  - Deleted by user
  - Original status
- **Add New Trip**: Complete trip creation form

**Deleted Tab Special Features**:
- Red border on cards
- "Was: [Status]" badge
- Deletion information box
- Complete trip details preserved

**Props**:
```typescript
interface TripManagementProps {
  onBack: () => void;
  onViewTrip: (tripId: string) => void;
}
```

**Key Functions**:
```typescript
- handleSearch(query)
- handleAddTrip()
- handleEditTrip(trip)
- handleDeleteTrip(tripId)  // Now tracks deletion metadata ⭐
- getTotalCost(trip)  // NEW! ⭐
- getProfit(trip)  // NEW! ⭐
```

---

### 8. TripDetails.tsx ⭐
**Purpose**: Detailed trip analysis with complete cost breakdown

**NEW Component**: Created to show comprehensive trip financials!

**Sections**:

1. **Financial Summary**:
   ```
   ┌──────────────────────┐
   │  Total Revenue       │
   │  $1,500 (large blue) │
   └──────────────────────┘
   ┌──────────────────────┐
   │  Total Cost          │
   │  $300 (large red)    │
   └──────────────────────┘
   ┌──────────────────────┐
   │  Net Profit          │
   │  $1,200 (large green)│
   │  80.0% Margin        │
   └──────────────────────┘
   ```

2. **Cost Breakdown by Category**:
   - Visual progress bars
   - Percentage of total cost
   - Categories: Diesel, Toll, Driver Allowance, Maintenance, Other
   - Each with emoji icon

3. **Detailed Cost Transactions**:
   - Individual cost entries
   - Date, time, vendor
   - Payment method
   - Notes/description
   - Amount

4. **Trip Information**:
   - Start/end locations
   - Driver, vehicle, distance
   - Cargo details
   - Start/end times

**Props**:
```typescript
interface TripDetailsProps {
  onBack: () => void;
  tripId: string;
}
```

**Calculations**:
```typescript
- totalCost = sum of all cost categories
- profit = revenue - totalCost
- profitMargin = (profit / revenue) * 100
- categoryPercentage = (categoryAmount / totalCost) * 100
```

---

### 9. VehicleCostDetails.tsx
**Purpose**: Vehicle-specific cost analysis

**Features**:
- Total cost summary
- Cost by category with clickable cards
- Filtered transaction view
- Trip information for each cost

**Clickable Category Cards Show**:
- Category name with icon
- Total amount
- Number of transactions
- Click to see filtered details

**Props**:
```typescript
interface VehicleCostDetailsProps {
  onBack: () => void;
  vehicleId: string;
}
```

---

### 10. DriverList.tsx
**Purpose**: Manage all drivers

**Features**:
- Search drivers by name/ID
- Filter by status (Active, On Leave, Inactive)
- Driver cards with contact info
- Performance metrics
- Assign to vehicles

**Driver Card Shows**:
- Photo, name, ID
- License number
- Phone, email
- Current vehicle
- Status badge

**Props**:
```typescript
interface DriverListProps {
  onBack: () => void;
}
```

---

### 11. MapView.tsx
**Purpose**: Live vehicle tracking on map

**Features**:
- Interactive map placeholder
- Vehicle markers
- Real-time location updates
- Route visualization
- Filter vehicles
- Click vehicle to view details

**Props**:
```typescript
interface MapViewProps {
  onBack: () => void;
  onSelectVehicle: (vehicleId: string) => void;
}
```

---

### 12. MaintenanceScheduler.tsx
**Purpose**: Schedule and track vehicle maintenance

**3 Tabs**:
1. **Scheduled**: Upcoming maintenance
2. **Overdue**: Overdue maintenance (red alerts)
3. **History**: Completed maintenance

**Features**:
- Add new maintenance tasks
- Set reminders
- Cost tracking per maintenance
- Service history

**Maintenance Card Shows**:
- Vehicle, service type
- Scheduled date
- Estimated cost
- Service provider
- Priority level

**Props**:
```typescript
interface MaintenanceSchedulerProps {
  onBack: () => void;
}
```

---

### 13. Reports.tsx (ReportsAnalytics.tsx)
**Purpose**: Comprehensive analytics and reporting

**Sections**:
1. **Time Period Selector**: Daily, Weekly, Monthly, Yearly
2. **Financial Summary**:
   - Total Revenue, Costs, Profit
   - Trend indicators
3. **Operational Metrics**:
   - Total trips, distance
   - Average cost per trip
   - Fuel efficiency
4. **Vehicle Cost Analysis**:
   - Clickable vehicle cards
   - Shows top cost categories
   - Links to VehicleCostDetails
5. **Cost Category Breakdown**:
   - Links to CostCategoryPL

**Props**:
```typescript
interface ReportsProps {
  onBack: () => void;
  onNavigate: (screen: string) => void;
}
```

---

### 14. CostCategoryPL.tsx
**Purpose**: Profit & Loss analysis by cost category

**Features**:
- Category-wise breakdown
- Visual progress bars
- Percentage calculations
- Trend analysis
- Detailed transaction view per category

**Shows for Each Category**:
- Total amount
- Percentage of total
- Number of transactions
- Trend (up/down)

**Props**:
```typescript
interface CostCategoryPLProps {
  onBack: () => void;
}
```

---

### 15. Notifications.tsx
**Purpose**: Notification center

**3 Tabs**:
1. **All**: All notifications
2. **Unread**: Unread only
3. **Important**: High priority

**Notification Types**:
- Document expiry alerts
- Maintenance due
- Cost alerts
- Trip updates
- System notifications

**Props**:
```typescript
interface NotificationsProps {
  onBack: () => void;
}
```

---

### 16. Settings.tsx
**Purpose**: App configuration and preferences

**Sections**:
1. **Profile**: User account settings
2. **Notifications**: Alert preferences
3. **App Settings**: Theme, language, units
4. **Data Management**: Backup, export
5. **Security**: Password, privacy
6. **About**: App version, terms

**Props**:
```typescript
interface SettingsProps {
  onBack: () => void;
}
```

---

## 🔗 Component Relationships

```
App.tsx (Root)
    │
    ├─→ Dashboard.tsx
    │       ├─→ VehicleList.tsx → VehicleDetails.tsx
    │       ├─→ TripManagement.tsx → TripDetails.tsx ⭐
    │       ├─→ DriverList.tsx
    │       ├─→ MapView.tsx
    │       ├─→ Reports.tsx
    │       │       ├─→ VehicleCostDetails.tsx
    │       │       └─→ CostCategoryPL.tsx
    │       ├─→ MaintenanceScheduler.tsx
    │       ├─→ VehicleRegistration.tsx
    │       ├─→ VehicleCostEntry.tsx ⭐
    │       ├─→ Notifications.tsx
    │       └─→ Settings.tsx
    │
    └─→ [Navigation State Management]
```

---

## 🔄 Data Flow: Cost Tracking

```
VehicleCostEntry.tsx (Add Cost)
    │
    ├─ Select Vehicle
    │   └─→ Load trips for vehicle
    │       └─→ Group by status (Active/Scheduled/Completed)
    │
    ├─ Select Route (Trip)
    │   └─→ Auto-fill Trip ID
    │   └─→ Auto-fill Route
    │
    ├─ Enter Cost Details
    │   └─→ Category, Amount, Date, Time, etc.
    │
    └─ Submit
        │
        ├─→ Add to VehicleCostEntry.history
        ├─→ Link to TripManagement.trip.costs ⭐
        └─→ Display in TripDetails.tsx ⭐
```

---

## 📊 Key Interfaces

### Trip Interface
```typescript
interface Trip {
  id: string;
  vehicleId: string;
  vehicleName: string;
  driverName: string;
  startLocation: string;
  endLocation: string;
  stoppages: number;
  currentStatus?: string;
  scheduledDate?: string;
  completedDate?: string;
  startTime: string;
  endTime?: string;
  expectedArrival?: string;
  progress?: number;
  distance: string;
  cargo: string;
  revenue: number;  // NEW! ⭐
  costs: {         // NEW! ⭐
    diesel: number;
    toll: number;
    driverAllowance: number;
    maintenance: number;
    other: number;
  };
  deletedDate?: string;
  deletedTime?: string;
  deletedBy?: string;
  originalStatus?: string;
}
```

### Cost Entry Interface
```typescript
interface CostEntry {
  id: string;
  category: string;
  amount: string;
  date: string;
  time: string;
  description: string;
  paymentMethod: string;
  invoiceNumber: string;
  vendor: string;
  tripId: string;      // NEW! ⭐
  route: string;       // NEW! ⭐
  addedBy: string;
  addedOn: string;
}
```

---

## 🎨 UI Components (components/ui/)

Reusable UI components for consistent design:

- `button.tsx` - Button variants
- `card.tsx` - Card layouts
- `input.tsx` - Form inputs
- `select.tsx` - Dropdown selects
- `dialog.tsx` - Modal dialogs
- `tabs.tsx` - Tab navigation
- `badge.tsx` - Status badges
- `alert.tsx` - Alert messages
- And many more...

---

## 🚀 Recent Enhancements

### ⭐ Cost Tracking Features (Dec 9, 2024)

1. **VehicleCostEntry.tsx**:
   - Added Trip ID and Route fields
   - Smart trip dropdown with vehicle filtering
   - Grouped trips by status (Active/Scheduled/Completed)
   - Auto-fill Trip ID and Route from selection

2. **TripManagement.tsx**:
   - Added financial tracking to all trips
   - Revenue, costs, and profit display
   - "View Details" button for cost breakdown
   - Enhanced deleted trip tracking with metadata

3. **TripDetails.tsx** (NEW):
   - Complete financial summary
   - Cost breakdown by category with visual bars
   - Detailed transaction list
   - Profit margin calculation

These enhancements enable complete cost-to-trip tracking for better profitability analysis! 💰📊✨

---

**Last Updated**: December 9, 2024
