import { ArrowLeft, User, Bell, Globe, Database, Shield, Info, ChevronRight, Mail, Lock, Phone, MapPin, Download, Upload, Trash2, Moon, Sun, AlertCircle, FileText, Calendar, DollarSign, Gauge, Save } from 'lucide-react';
import { useState } from 'react';

interface SettingsProps {
  onBack: () => void;
}

export function Settings({ onBack }: SettingsProps) {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  
  // Settings State
  const [accountSettings, setAccountSettings] = useState({
    name: 'Admin User',
    email: 'admin@fleetmanager.com',
    phone: '+1 234 567 8900',
    company: 'Fleet Management Inc.',
    address: '123 Business St, City, State 12345',
  });

  const [notificationSettings, setNotificationSettings] = useState({
    documentExpiry: true,
    maintenanceDue: true,
    fuelAlerts: true,
    driverAlerts: true,
    costAlerts: true,
    routeUpdates: false,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
  });

  const [alertSettings, setAlertSettings] = useState({
    documentExpiryDays: '30',
    maintenanceReminderKm: '1000',
    lowFuelThreshold: '20',
    speedLimitAlert: '80',
  });

  const [appSettings, setAppSettings] = useState({
    language: 'English',
    theme: 'light',
    currency: 'USD',
    distanceUnit: 'km',
    fuelUnit: 'liters',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
  });

  const [securitySettings, setSecuritySettings] = useState({
    autoLockTimeout: '5',
    biometricEnabled: false,
    twoFactorEnabled: false,
  });

  const handleSaveAccountSettings = () => {
    alert('Account settings saved successfully!');
    setActiveSection(null);
  };

  const handleSaveNotificationSettings = () => {
    alert('Notification preferences saved successfully!');
    setActiveSection(null);
  };

  const handleSaveAlertSettings = () => {
    alert('Alert settings saved successfully!');
    setActiveSection(null);
  };

  const handleSaveAppSettings = () => {
    alert('App preferences saved successfully!');
    setActiveSection(null);
  };

  const handleSaveSecuritySettings = () => {
    alert('Security settings saved successfully!');
    setActiveSection(null);
  };

  const handleExportData = () => {
    alert('Exporting data... This will download all vehicle, driver, and cost data in CSV format.');
  };

  const handleBackupData = () => {
    alert('Creating backup... Your data will be backed up to cloud storage.');
  };

  const handleImportData = () => {
    alert('Import data functionality - allows you to upload CSV files to import vehicles, drivers, and costs.');
  };

  const handleClearCache = () => {
    if (confirm('Are you sure you want to clear cache? This will free up storage space.')) {
      alert('Cache cleared successfully!');
    }
  };

  const handleResetSettings = () => {
    if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
      alert('Settings reset to default values.');
    }
  };

  if (activeSection === 'account') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Account Settings</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <div className="flex items-center justify-center mb-4">
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                <User size={48} className="text-blue-600" />
              </div>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={accountSettings.name}
                  onChange={(e) => setAccountSettings({...accountSettings, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Email Address</label>
                <input
                  type="email"
                  value={accountSettings.email}
                  onChange={(e) => setAccountSettings({...accountSettings, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={accountSettings.phone}
                  onChange={(e) => setAccountSettings({...accountSettings, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={accountSettings.company}
                  onChange={(e) => setAccountSettings({...accountSettings, company: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Address</label>
                <textarea
                  value={accountSettings.address}
                  onChange={(e) => setAccountSettings({...accountSettings, address: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                />
              </div>

              <div className="pt-2">
                <button
                  onClick={handleSaveAccountSettings}
                  className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
                >
                  <Save size={20} />
                  <span>Save Changes</span>
                </button>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <button className="w-full text-blue-600 py-2 flex items-center justify-center gap-2 hover:bg-blue-50 rounded-lg">
                  <Lock size={18} />
                  <span>Change Password</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'notifications') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Notification Preferences</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-3">Alert Types</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <FileText size={18} className="text-blue-600" />
                  <span className="text-sm">Document Expiry Alerts</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.documentExpiry}
                    onChange={(e) => setNotificationSettings({...notificationSettings, documentExpiry: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Gauge size={18} className="text-blue-600" />
                  <span className="text-sm">Maintenance Due Alerts</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.maintenanceDue}
                    onChange={(e) => setNotificationSettings({...notificationSettings, maintenanceDue: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <DollarSign size={18} className="text-blue-600" />
                  <span className="text-sm">Fuel & Cost Alerts</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.fuelAlerts}
                    onChange={(e) => setNotificationSettings({...notificationSettings, fuelAlerts: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <User size={18} className="text-blue-600" />
                  <span className="text-sm">Driver Alerts</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.driverAlerts}
                    onChange={(e) => setNotificationSettings({...notificationSettings, driverAlerts: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <AlertCircle size={18} className="text-blue-600" />
                  <span className="text-sm">Cost Threshold Alerts</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.costAlerts}
                    onChange={(e) => setNotificationSettings({...notificationSettings, costAlerts: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <MapPin size={18} className="text-blue-600" />
                  <span className="text-sm">Route Updates</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.routeUpdates}
                    onChange={(e) => setNotificationSettings({...notificationSettings, routeUpdates: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-3">Notification Channels</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-600" />
                  <span className="text-sm">Email Notifications</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.emailNotifications}
                    onChange={(e) => setNotificationSettings({...notificationSettings, emailNotifications: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Bell size={18} className="text-blue-600" />
                  <span className="text-sm">Push Notifications</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.pushNotifications}
                    onChange={(e) => setNotificationSettings({...notificationSettings, pushNotifications: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-600" />
                  <span className="text-sm">SMS Notifications</span>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={notificationSettings.smsNotifications}
                    onChange={(e) => setNotificationSettings({...notificationSettings, smsNotifications: e.target.checked})}
                    className="sr-only peer"
                  />
                  <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                </label>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveNotificationSettings}
            className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <Save size={20} />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    );
  }

  if (activeSection === 'alerts') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Alert Settings</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Configure Alert Thresholds</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Document Expiry Alert (days before)</label>
                <input
                  type="number"
                  value={alertSettings.documentExpiryDays}
                  onChange={(e) => setAlertSettings({...alertSettings, documentExpiryDays: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="30"
                />
                <p className="text-xs text-gray-500 mt-1">Get notified before documents expire</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Maintenance Reminder (kilometers)</label>
                <input
                  type="number"
                  value={alertSettings.maintenanceReminderKm}
                  onChange={(e) => setAlertSettings({...alertSettings, maintenanceReminderKm: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="1000"
                />
                <p className="text-xs text-gray-500 mt-1">Alert before scheduled maintenance is due</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Low Fuel Alert (%)</label>
                <input
                  type="number"
                  value={alertSettings.lowFuelThreshold}
                  onChange={(e) => setAlertSettings({...alertSettings, lowFuelThreshold: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="20"
                />
                <p className="text-xs text-gray-500 mt-1">Notify when fuel level drops below this percentage</p>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Speed Limit Alert (km/h)</label>
                <input
                  type="number"
                  value={alertSettings.speedLimitAlert}
                  onChange={(e) => setAlertSettings({...alertSettings, speedLimitAlert: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="80"
                />
                <p className="text-xs text-gray-500 mt-1">Alert when vehicle exceeds speed limit</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveAlertSettings}
            className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <Save size={20} />
            <span>Save Alert Settings</span>
          </button>
        </div>
      </div>
    );
  }

  if (activeSection === 'app') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">App Preferences</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Regional Settings</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Language</label>
                <select
                  value={appSettings.language}
                  onChange={(e) => setAppSettings({...appSettings, language: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish</option>
                  <option value="French">French</option>
                  <option value="German">German</option>
                  <option value="Hindi">Hindi</option>
                  <option value="Chinese">Chinese</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Currency</label>
                <select
                  value={appSettings.currency}
                  onChange={(e) => setAppSettings({...appSettings, currency: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="JPY">JPY - Japanese Yen</option>
                  <option value="CNY">CNY - Chinese Yuan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Date Format</label>
                <select
                  value={appSettings.dateFormat}
                  onChange={(e) => setAppSettings({...appSettings, dateFormat: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Time Format</label>
                <select
                  value={appSettings.timeFormat}
                  onChange={(e) => setAppSettings({...appSettings, timeFormat: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="24h">24-hour</option>
                  <option value="12h">12-hour (AM/PM)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Units & Measurements</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Distance Unit</label>
                <select
                  value={appSettings.distanceUnit}
                  onChange={(e) => setAppSettings({...appSettings, distanceUnit: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="km">Kilometers (km)</option>
                  <option value="miles">Miles</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Fuel Unit</label>
                <select
                  value={appSettings.fuelUnit}
                  onChange={(e) => setAppSettings({...appSettings, fuelUnit: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="liters">Liters</option>
                  <option value="gallons">Gallons</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Appearance</h3>
            
            <div>
              <label className="block text-sm text-gray-700 mb-1">Theme</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setAppSettings({...appSettings, theme: 'light'})}
                  className={`p-3 border-2 rounded-lg flex items-center justify-center gap-2 ${
                    appSettings.theme === 'light' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
                  }`}
                >
                  <Sun size={20} />
                  <span className="text-sm">Light</span>
                </button>
                <button
                  onClick={() => setAppSettings({...appSettings, theme: 'dark'})}
                  className={`p-3 border-2 rounded-lg flex items-center justify-center gap-2 ${
                    appSettings.theme === 'dark' ? 'border-blue-600 bg-blue-50' : 'border-gray-300'
                  }`}
                >
                  <Moon size={20} />
                  <span className="text-sm">Dark</span>
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveAppSettings}
            className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <Save size={20} />
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    );
  }

  if (activeSection === 'data') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Data Management</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Backup & Restore</h3>
            
            <div className="space-y-3">
              <button
                onClick={handleBackupData}
                className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
              >
                <Upload size={20} />
                <span>Backup Data to Cloud</span>
              </button>

              <button
                onClick={handleImportData}
                className="w-full bg-green-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-green-700"
              >
                <Download size={20} />
                <span>Import Data (CSV)</span>
              </button>

              <button
                onClick={handleExportData}
                className="w-full bg-purple-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-purple-700"
              >
                <Download size={20} />
                <span>Export All Data (CSV)</span>
              </button>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-start gap-2">
                <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-xs text-blue-900">
                  <p>Last backup: December 8, 2024 at 10:30 AM</p>
                  <p className="mt-1">Auto-backup is enabled (Daily at 2:00 AM)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Storage</h3>
            
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Storage Used</span>
                <span className="text-sm">245 MB / 1 GB</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '24.5%' }}></div>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Vehicle Data</span>
                <span>120 MB</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Documents & Images</span>
                <span>95 MB</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Route History</span>
                <span>30 MB</span>
              </div>
            </div>

            <button
              onClick={handleClearCache}
              className="w-full mt-4 bg-gray-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-gray-700"
            >
              <Trash2 size={20} />
              <span>Clear Cache</span>
            </button>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h3 className="text-sm text-red-900 mb-3">Danger Zone</h3>
            <button
              onClick={handleResetSettings}
              className="w-full bg-red-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-red-700"
            >
              <AlertCircle size={20} />
              <span>Reset All Settings</span>
            </button>
            <p className="text-xs text-red-700 mt-2 text-center">This action cannot be undone</p>
          </div>
        </div>
      </div>
    );
  }

  if (activeSection === 'security') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Security Settings</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Authentication</h3>
            
            <div className="space-y-4">
              <button className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Lock size={20} className="text-blue-600" />
                    <div>
                      <p className="text-sm">Change Password</p>
                      <p className="text-xs text-gray-500">Last changed 45 days ago</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </button>

              <div className="p-3 border border-gray-300 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Shield size={20} className="text-blue-600" />
                    <div>
                      <p className="text-sm">Two-Factor Authentication</p>
                      <p className="text-xs text-gray-500">Add extra security layer</p>
                    </div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={securitySettings.twoFactorEnabled}
                      onChange={(e) => setSecuritySettings({...securitySettings, twoFactorEnabled: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </div>

              <div className="p-3 border border-gray-300 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <User size={20} className="text-blue-600" />
                    <div>
                      <p className="text-sm">Biometric Authentication</p>
                      <p className="text-xs text-gray-500">Use fingerprint or face ID</p>
                    </div>
                  </div>
                  <label className="relative inline-block w-12 h-6">
                    <input
                      type="checkbox"
                      checked={securitySettings.biometricEnabled}
                      onChange={(e) => setSecuritySettings({...securitySettings, biometricEnabled: e.target.checked})}
                      className="sr-only peer"
                    />
                    <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-6 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">App Security</h3>
            
            <div>
              <label className="block text-sm text-gray-700 mb-1">Auto-Lock Timeout (minutes)</label>
              <select
                value={securitySettings.autoLockTimeout}
                onChange={(e) => setSecuritySettings({...securitySettings, autoLockTimeout: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="1">1 minute</option>
                <option value="5">5 minutes</option>
                <option value="10">10 minutes</option>
                <option value="15">15 minutes</option>
                <option value="30">30 minutes</option>
                <option value="never">Never</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">App will lock after this period of inactivity</p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Active Sessions</h3>
            
            <div className="space-y-2">
              <div className="p-3 border border-gray-300 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm">Android Device</p>
                    <p className="text-xs text-gray-500">Last active: Now</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Current</span>
                </div>
              </div>

              <div className="p-3 border border-gray-300 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm">Web Browser (Chrome)</p>
                    <p className="text-xs text-gray-500">Last active: 2 hours ago</p>
                  </div>
                  <button className="text-xs text-red-600">Revoke</button>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleSaveSecuritySettings}
            className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
          >
            <Save size={20} />
            <span>Save Security Settings</span>
          </button>
        </div>
      </div>
    );
  }

  if (activeSection === 'about') {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setActiveSection(null)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">About & Support</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-6 mb-4 text-center">
            <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">FM</span>
            </div>
            <h2 className="mb-2">Fleet Manager</h2>
            <p className="text-sm text-gray-600 mb-1">Version 1.0.0</p>
            <p className="text-xs text-gray-500">Build 2024.12.09</p>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-3">Support</h3>
            
            <div className="space-y-2">
              <button className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Info size={20} className="text-blue-600" />
                    <span className="text-sm">Help Center</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Mail size={20} className="text-blue-600" />
                    <span className="text-sm">Contact Support</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText size={20} className="text-blue-600" />
                    <span className="text-sm">Terms of Service</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </button>

              <button className="w-full text-left p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield size={20} className="text-blue-600" />
                    <span className="text-sm">Privacy Policy</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-3">System Information</h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">App Version</span>
                <span>1.0.0</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Platform</span>
                <span>Android 14</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Device Model</span>
                <span>Pixel 7 Pro</span>
              </div>
              <div className="flex items-center justify-between py-1">
                <span className="text-gray-600">Installation Date</span>
                <span>Nov 15, 2024</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 text-center">
            <p className="text-xs text-gray-500">© 2024 Fleet Manager</p>
            <p className="text-xs text-gray-400 mt-1">All rights reserved</p>
          </div>
        </div>
      </div>
    );
  }

  // Main Settings Menu
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl">Settings</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-white rounded-lg mb-4">
          <button
            onClick={() => setActiveSection('account')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <User size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">Account Settings</p>
                  <p className="text-xs text-gray-500">Profile, email, password</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('notifications')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">Notification Preferences</p>
                  <p className="text-xs text-gray-500">Alerts, email, push notifications</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('alerts')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertCircle size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">Alert Settings</p>
                  <p className="text-xs text-gray-500">Configure thresholds & reminders</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('app')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">App Preferences</p>
                  <p className="text-xs text-gray-500">Language, units, theme</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('data')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Database size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">Data Management</p>
                  <p className="text-xs text-gray-500">Backup, export, storage</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('security')}
            className="w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">Security Settings</p>
                  <p className="text-xs text-gray-500">Password, 2FA, biometric</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>

          <button
            onClick={() => setActiveSection('about')}
            className="w-full text-left p-4 hover:bg-gray-50"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Info size={20} className="text-blue-600" />
                <div>
                  <p className="text-sm">About & Support</p>
                  <p className="text-xs text-gray-500">Version, help, contact</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          </button>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
          <div className="flex items-start gap-2">
            <Info size={16} className="text-blue-600 mt-0.5 flex-shrink-0" />
            <div className="text-xs text-blue-900">
              <p>Keep your app up to date for the latest features and security improvements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
