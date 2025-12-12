import { Truck, Users, AlertTriangle, MapPin, Bell, BarChart3, Menu, FileText, Calendar, Plus, X, Home, Navigation, Settings, LogOut, UserCircle, TrendingUp, TrendingDown, DollarSign, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface DashboardProps {
  onNavigate: (screen: string) => void;
  onViewVehicle: (vehicleId: string) => void;
}

export function Dashboard({ onNavigate, onViewVehicle }: DashboardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFinancialCollapsed, setIsFinancialCollapsed] = useState(false);
  const [isOperationalCollapsed, setIsOperationalCollapsed] = useState(false);

  const stats = [
    { label: 'Total Vehicles', value: '48', icon: Truck, color: 'bg-blue-500' },
    { label: 'Active Drivers', value: '42', icon: Users, color: 'bg-green-500' },
    { label: 'Alerts', value: '3', icon: AlertTriangle, color: 'bg-red-500' },
    { label: 'On Route', value: '38', icon: MapPin, color: 'bg-purple-500' },
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, screen: 'dashboard' },
    { id: 'vehicles', label: 'All Vehicles', icon: Truck, screen: 'vehicles' },
    { id: 'trips', label: 'Trip Management', icon: Navigation, screen: 'trips' },
    { id: 'drivers', label: 'Drivers', icon: Users, screen: 'drivers' },
    { id: 'maintenance', label: 'Maintenance Scheduler', icon: Calendar, screen: 'maintenance' },
    { id: 'map', label: 'Live Tracking', icon: MapPin, screen: 'map' },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3, screen: 'reports' },
    { id: 'notifications', label: 'Notifications', icon: Bell, screen: 'notifications' },
    { id: 'register', label: 'Register Vehicle', icon: Plus, screen: 'vehicle-registration' },
    { id: 'costs', label: 'Add Vehicle Costs', icon: FileText, screen: 'vehicle-cost-entry' },
  ];

  const handleMenuItemClick = (screen: string) => {
    setIsMenuOpen(false);
    if (screen !== 'dashboard') {
      onNavigate(screen);
    }
  };

  const recentAlerts = [
    { id: '1', vehicle: 'VH-001', type: 'Maintenance Due', time: '2h ago', severity: 'warning' },
    { id: '2', vehicle: 'VH-015', type: 'Low Fuel', time: '4h ago', severity: 'info' },
    { id: '3', vehicle: 'VH-023', type: 'Engine Alert', time: '5h ago', severity: 'critical' },
  ];

  // Document Expiry Alerts
  const documentAlerts = [
    { 
      id: '1', 
      vehicleId: 'VH-003', 
      vehicle: 'VH-003 (Ford Transit)', 
      title: 'Pollution Certificate',
      date: 'Sep 10, 2024', 
      status: 'expired', 
      daysRemaining: 'Expired 90 days ago',
      icon: FileText
    },
    { 
      id: '2', 
      vehicleId: 'VH-007', 
      vehicle: 'VH-007 (Toyota Hiace)', 
      title: 'Insurance Certificate',
      date: 'Dec 15, 2024', 
      status: 'expiring-soon', 
      daysRemaining: 'Expires in 6 days',
      icon: FileText
    },
    { 
      id: '3', 
      vehicleId: 'VH-012', 
      vehicle: 'VH-012 (Mercedes Sprinter)', 
      title: 'Fitness Certificate',
      date: 'Dec 20, 2024', 
      status: 'expiring-soon', 
      daysRemaining: 'Expires in 11 days',
      icon: FileText
    },
    { 
      id: '4', 
      vehicleId: 'VH-015', 
      vehicle: 'VH-015 (Nissan NV200)', 
      title: 'Vehicle Registration',
      date: 'Dec 18, 2024', 
      status: 'expiring-soon', 
      daysRemaining: 'Expires in 9 days',
      icon: FileText
    },
    { 
      id: '5', 
      vehicleId: 'VH-023', 
      vehicle: 'VH-023 (Isuzu D-Max)', 
      title: 'Road Tax Receipt',
      date: 'Nov 28, 2024', 
      status: 'expired', 
      daysRemaining: 'Expired 11 days ago',
      icon: FileText
    },
  ];

  const expiredDocs = documentAlerts.filter(d => d.status === 'expired');
  const expiringSoonDocs = documentAlerts.filter(d => d.status === 'expiring-soon');

  const activeVehicles = [
    { id: 'VH-001', driver: 'John Smith', status: 'En Route', location: 'Downtown', progress: 75 },
    { id: 'VH-002', driver: 'Sarah Johnson', status: 'En Route', location: 'Northside', progress: 45 },
    { id: 'VH-003', driver: 'Mike Davis', status: 'Idle', location: 'Warehouse A', progress: 0 },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="p-2 hover:bg-blue-700 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-xl">Fleet Manager</h1>
              <p className="text-blue-100 text-sm">Welcome back, Admin</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('notifications')}
            className="p-2 hover:bg-blue-700 rounded-lg relative"
          >
            <Bell size={24} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <div className={`${stat.color} p-1.5 rounded-lg`}>
                  <stat.icon size={16} />
                </div>
                <span className="text-2xl">{stat.value}</span>
              </div>
              <p className="text-blue-100 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Side Menu Drawer */}
      {isMenuOpen && (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          
          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 w-80 bg-white z-50 shadow-2xl transform transition-transform">
            {/* Drawer Header */}
            <div className="bg-blue-600 text-white p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <UserCircle size={32} />
                  </div>
                  <div>
                    <p className="text-lg">Admin User</p>
                    <p className="text-blue-100 text-sm">admin@fleetmanager.com</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 hover:bg-blue-700 rounded-lg"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Menu Items */}
            <div className="overflow-y-auto h-[calc(100vh-180px)]">
              <div className="p-2">
                <p className="text-xs text-gray-500 px-4 py-2 uppercase tracking-wide">Navigation</p>
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleMenuItemClick(item.screen)}
                    className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <item.icon size={20} className="text-blue-600" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>

              <div className="border-t border-gray-200 mt-2 pt-2 p-2">
                <p className="text-xs text-gray-500 px-4 py-2 uppercase tracking-wide">Account</p>
                <button 
                  onClick={() => {
                    setIsMenuOpen(false);
                    onNavigate('settings');
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Settings size={20} className="text-blue-600" />
                  <span>Settings</span>
                </button>
                <button className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">Fleet Manager v1.0</p>
              <p className="text-xs text-gray-400 text-center">© 2024 All rights reserved</p>
            </div>
          </div>
        </>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Financial Overview */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <button 
            onClick={() => setIsFinancialCollapsed(!isFinancialCollapsed)}
            className="w-full flex items-center justify-between mb-4"
          >
            <h2>Financial Overview</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">This Month</span>
              {isFinancialCollapsed ? (
                <ChevronDown size={20} className="text-gray-600" />
              ) : (
                <ChevronUp size={20} className="text-gray-600" />
              )}
            </div>
          </button>
          
          {!isFinancialCollapsed && (
            <>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp size={16} className="text-green-600" />
                    <span className="text-xs text-green-700">Revenue</span>
                  </div>
                  <p className="text-2xl text-green-900 mb-0.5">$124,500</p>
                  <p className="text-xs text-green-600">+12.5% from last month</p>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown size={16} className="text-red-600" />
                    <span className="text-xs text-red-700">Expenses</span>
                  </div>
                  <p className="text-2xl text-red-900 mb-0.5">$89,200</p>
                  <p className="text-xs text-red-600">+5.2% from last month</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-blue-600" />
                    <span className="text-xs text-blue-700">Net Profit</span>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    +28.3%
                  </span>
                </div>
                <p className="text-2xl text-blue-900">$35,300</p>
              </div>
            </>
          )}
        </div>

        {/* Operational Metrics */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <button 
            onClick={() => setIsOperationalCollapsed(!isOperationalCollapsed)}
            className="w-full flex items-center justify-between mb-4"
          >
            <h2>Operational Metrics</h2>
            {isOperationalCollapsed ? (
              <ChevronDown size={20} className="text-gray-600" />
            ) : (
              <ChevronUp size={20} className="text-gray-600" />
            )}
          </button>
          
          {!isOperationalCollapsed && (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Trips Completed</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>
                <div className="text-right">
                  <p className="text-lg">342</p>
                  <p className="text-xs text-green-600">+18 from last month</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Avg. Fuel Efficiency</p>
                  <p className="text-xs text-gray-500">Fleet average</p>
                </div>
                <div className="text-right">
                  <p className="text-lg">11.8 km/L</p>
                  <p className="text-xs text-blue-600">+0.4 km/L</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Total Distance</p>
                  <p className="text-xs text-gray-500">This month</p>
                </div>
                <div className="text-right">
                  <p className="text-lg">12,450 km</p>
                  <p className="text-xs text-gray-500">Across all vehicles</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-700">Revenue per Vehicle</p>
                  <p className="text-xs text-gray-500">Average</p>
                </div>
                <div className="text-right">
                  <p className="text-lg">$2,594</p>
                  <p className="text-xs text-green-600">+$180</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Document Expiry Alerts */}
        <div className="bg-white rounded-lg p-4 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2>Document Alerts</h2>
            <button 
              onClick={() => onNavigate('notifications')}
              className="text-xs text-blue-600"
            >
              View All
            </button>
          </div>
          
          <div className="space-y-3">
            {documentAlerts.map((alert) => (
              <div
                key={alert.id}
                onClick={() => onViewVehicle(alert.vehicleId)}
                className={`p-3 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition-shadow ${
                  alert.status === 'expired'
                    ? 'bg-red-50 border-red-500'
                    : alert.status === 'expiring-soon'
                    ? 'bg-yellow-50 border-yellow-500'
                    : 'bg-blue-50 border-blue-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    alert.status === 'expired'
                      ? 'bg-red-100'
                      : alert.status === 'expiring-soon'
                      ? 'bg-yellow-100'
                      : 'bg-blue-100'
                  }`}>
                    <alert.icon size={16} className={
                      alert.status === 'expired'
                        ? 'text-red-600'
                        : alert.status === 'expiring-soon'
                        ? 'text-yellow-600'
                        : 'text-blue-600'
                    } />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm">{alert.title}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        alert.status === 'expired'
                          ? 'bg-red-100 text-red-700'
                          : alert.status === 'expiring-soon'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {alert.status === 'expired' ? 'Expired' : alert.status === 'expiring-soon' ? 'Expiring Soon' : 'Upcoming'}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 mb-1">{alert.vehicle}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Expiry: {alert.date}</span>
                    </div>
                    <p className={`text-xs mt-1 ${
                      alert.status === 'expired' ? 'text-red-600' : 'text-yellow-600'
                    }`}>
                      {alert.daysRemaining}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h2 className="mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => onNavigate('vehicles')}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-gray-50"
            >
              <div className="bg-blue-100 p-3 rounded-full">
                <Truck size={24} className="text-blue-600" />
              </div>
              <span className="text-xs text-center">Vehicles</span>
            </button>
            <button
              onClick={() => onNavigate('drivers')}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-gray-50"
            >
              <div className="bg-green-100 p-3 rounded-full">
                <Users size={24} className="text-green-600" />
              </div>
              <span className="text-xs text-center">Drivers</span>
            </button>
            <button
              onClick={() => onNavigate('map')}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center gap-2 hover:bg-gray-50"
            >
              <div className="bg-purple-100 p-3 rounded-full">
                <MapPin size={24} className="text-purple-600" />
              </div>
              <span className="text-xs text-center">Track</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => onNavigate('vehicle-registration')}
            className="bg-green-600 text-white rounded-lg p-4 flex items-center justify-center gap-2 hover:bg-green-700"
          >
            <Plus size={20} />
            <span>Register Vehicle</span>
          </button>
          <button
            onClick={() => onNavigate('vehicle-cost-entry')}
            className="bg-orange-600 text-white rounded-lg p-4 flex items-center justify-center gap-2 hover:bg-orange-700"
          >
            <FileText size={20} />
            <span>Add Costs</span>
          </button>
        </div>

        {/* Recent Alerts */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2>Recent Alerts</h2>
            <button 
              onClick={() => onNavigate('notifications')}
              className="text-blue-600 text-sm"
            >
              View All
            </button>
          </div>
          <div className="space-y-2">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="bg-white border border-gray-200 rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${
                    alert.severity === 'critical' ? 'bg-red-100' :
                    alert.severity === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'
                  }`}>
                    <AlertTriangle size={16} className={
                      alert.severity === 'critical' ? 'text-red-600' :
                      alert.severity === 'warning' ? 'text-yellow-600' : 'text-blue-600'
                    } />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{alert.vehicle}</span>
                      <span className="text-xs text-gray-500">{alert.time}</span>
                    </div>
                    <p className="text-sm text-gray-600">{alert.type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Vehicles */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2>Active Vehicles</h2>
            <button 
              onClick={() => onNavigate('vehicles')}
              className="text-blue-600 text-sm"
            >
              View All
            </button>
          </div>
          <div className="space-y-3">
            {activeVehicles.map((vehicle) => (
              <div 
                key={vehicle.id} 
                onClick={() => onViewVehicle(vehicle.id)}
                className="bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:bg-gray-50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-sm">{vehicle.id}</p>
                    <p className="text-xs text-gray-600">{vehicle.driver}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    vehicle.status === 'En Route' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {vehicle.status}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                  <MapPin size={12} />
                  <span>{vehicle.location}</span>
                </div>
                {vehicle.progress > 0 && (
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className="bg-blue-600 h-1.5 rounded-full" 
                      style={{ width: `${vehicle.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Reports Button */}
        <button
          onClick={() => onNavigate('reports')}
          className="w-full bg-blue-600 text-white rounded-lg p-4 flex items-center justify-center gap-2 hover:bg-blue-700"
        >
          <BarChart3 size={20} />
          <span>View Reports & Analytics</span>
        </button>
      </div>
    </div>
  );
}