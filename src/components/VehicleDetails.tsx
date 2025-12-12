import { ArrowLeft, Truck, MapPin, Fuel, Activity, Calendar, Wrench, Phone, Navigation, FileText, Upload, DollarSign, TrendingUp, TrendingDown, Flag, Clock, Edit2, Save, X } from 'lucide-react';
import { useState } from 'react';

interface VehicleDetailsProps {
  vehicleId: string | null;
  onBack: () => void;
}

export function VehicleDetails({ vehicleId, onBack }: VehicleDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'route' | 'documents' | 'costs'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [vehicle, setVehicle] = useState({
    id: vehicleId || 'VH-001',
    type: 'Delivery Van',
    model: 'Ford Transit 2022',
    driver: 'John Smith',
    status: 'active',
    fuel: 75,
    speed: 65,
    mileage: '45,230 km',
    location: 'Downtown, Main St',
    lastUpdate: '2 min ago',
    phone: '+1 234 567 8900',
    licensePlate: 'ABC-1234',
    nextService: 'In 15 days',
    lastService: '15 days ago',
  });

  // Route Information
  const currentRoute = {
    startPoint: 'Warehouse A, Industrial Zone',
    endPoint: 'Customer Hub, Downtown Plaza',
    startTime: 'Today, 08:30 AM',
    estimatedArrival: 'Today, 02:45 PM',
    actualDistance: '145 km',
    estimatedDistance: '152 km',
    stoppages: [
      { id: '1', name: 'Northside Distribution Center', address: '123 North Ave', arrivalTime: '09:45 AM', departureTime: '10:15 AM', status: 'completed', duration: '30 min' },
      { id: '2', name: 'Eastside Retail Store', address: '456 East Blvd', arrivalTime: '11:30 AM', departureTime: '12:00 PM', status: 'completed', duration: '30 min' },
      { id: '3', name: 'Westside Shopping Mall', address: '789 West Street', arrivalTime: '01:15 PM', departureTime: '01:45 PM', status: 'in-progress', duration: '30 min' },
      { id: '4', name: 'Southside Warehouse', address: '321 South Road', arrivalTime: '02:30 PM', departureTime: '02:45 PM', status: 'pending', duration: '15 min' },
    ]
  };

  // Documents
  const documents = [
    { id: '1', name: 'Vehicle Registration', type: 'PDF', uploadDate: 'Jan 15, 2024', expiryDate: 'Jan 15, 2025', status: 'valid', size: '2.3 MB' },
    { id: '2', name: 'Insurance Certificate', type: 'PDF', uploadDate: 'Feb 20, 2024', expiryDate: 'Feb 20, 2025', status: 'valid', size: '1.8 MB' },
    { id: '3', name: 'Pollution Certificate', type: 'PDF', uploadDate: 'Mar 10, 2024', expiryDate: 'Sep 10, 2024', status: 'expiring-soon', size: '1.2 MB' },
    { id: '4', name: 'Fitness Certificate', type: 'PDF', uploadDate: 'Jan 05, 2024', expiryDate: 'Jan 05, 2025', status: 'valid', size: '1.5 MB' },
    { id: '5', name: 'Road Tax Receipt', type: 'PDF', uploadDate: 'Apr 12, 2024', expiryDate: 'Apr 12, 2025', status: 'valid', size: '890 KB' },
    { id: '6', name: 'Driver License', type: 'PDF', uploadDate: 'May 08, 2024', expiryDate: 'May 08, 2027', status: 'valid', size: '1.1 MB' },
  ];

  // Cost Breakdown
  const monthlyStats = {
    diesel: { amount: 3250, trips: 45, avgPerTrip: 72.22, change: 8 },
    driverCost: { amount: 2800, overtime: 150, bonus: 200, change: 0 },
    maintenance: { amount: 850, scheduled: 600, unscheduled: 250, change: -12 },
    tolls: { amount: 320, change: 5 },
    insurance: { amount: 450, change: 0 },
    other: { amount: 180, change: -3 },
    revenue: { amount: 9200, trips: 45, avgPerTrip: 204.44, change: 12 },
  };

  const totalCosts = monthlyStats.diesel.amount + monthlyStats.driverCost.amount + 
                    monthlyStats.maintenance.amount + monthlyStats.tolls.amount + 
                    monthlyStats.insurance.amount + monthlyStats.other.amount;
  const profitLoss = monthlyStats.revenue.amount - totalCosts;
  const profitMargin = ((profitLoss / monthlyStats.revenue.amount) * 100).toFixed(1);

  const tripHistory = [
    { id: '1', date: 'Today, 08:30 AM', from: 'Warehouse A', to: 'Downtown Hub', distance: '25 km', status: 'completed' },
    { id: '2', date: 'Today, 11:45 AM', from: 'Downtown Hub', to: 'Northside Mall', distance: '18 km', status: 'in-progress' },
    { id: '3', date: 'Yesterday, 02:15 PM', from: 'Warehouse B', to: 'Airport', distance: '42 km', status: 'completed' },
  ];

  const maintenanceHistory = [
    { id: '1', date: 'Nov 24, 2024', type: 'Oil Change', status: 'completed' },
    { id: '2', date: 'Oct 10, 2024', type: 'Tire Rotation', status: 'completed' },
    { id: '3', date: 'Sep 15, 2024', type: 'Brake Inspection', status: 'completed' },
  ];

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const handleSave = () => {
    // Save the changes to the vehicle object
    // This is a placeholder for actual save logic
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditFormData({
      ...editFormData,
      [field]: value,
    });
  };

  const [editFormData, setEditFormData] = useState({
    id: vehicle.id,
    type: vehicle.type,
    model: vehicle.model,
    licensePlate: vehicle.licensePlate,
    year: '2022',
    color: 'White',
    engineNumber: 'EN-123456789',
    chassisNumber: 'CH-987654321',
    capacity: '10 tons',
    fuelType: 'Diesel',
    phone: vehicle.phone,
  });

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">{vehicle.id}</h1>
            <p className="text-blue-100 text-sm">{vehicle.model}</p>
          </div>
          {!isEditing ? (
            <button 
              onClick={handleEditToggle}
              className="p-2 bg-white/20 hover:bg-white/30 rounded-lg"
            >
              <Edit2 size={20} />
            </button>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={handleSave}
                className="p-2 bg-green-500 hover:bg-green-600 rounded-lg"
              >
                <Save size={20} />
              </button>
              <button 
                onClick={handleEditToggle}
                className="p-2 bg-red-500 hover:bg-red-600 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Fuel size={16} />
              <span className="text-xl">{vehicle.fuel}%</span>
            </div>
            <p className="text-blue-100 text-xs">Fuel Level</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Activity size={16} />
              <span className="text-xl">{vehicle.speed}</span>
            </div>
            <p className="text-blue-100 text-xs">km/h</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Navigation size={16} />
              <span className="text-xl">25</span>
            </div>
            <p className="text-blue-100 text-xs">km to dest.</p>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200 px-2 py-2 flex gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
            activeTab === 'overview' 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('route')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
            activeTab === 'route' 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Route & Stops
        </button>
        <button
          onClick={() => setActiveTab('documents')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
            activeTab === 'documents' 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Documents
        </button>
        <button
          onClick={() => setActiveTab('costs')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
            activeTab === 'costs' 
              ? 'bg-blue-600 text-white' 
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          Costs & P/L
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' && (
          <>
            {/* Editable Vehicle Information */}
            {isEditing && (
              <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Edit2 size={18} className="text-blue-600" />
                  <h2>Edit Vehicle Information</h2>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Vehicle ID</label>
                    <input
                      type="text"
                      value={editFormData.id}
                      onChange={(e) => handleInputChange('id', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Vehicle Type</label>
                      <input
                        type="text"
                        value={editFormData.type}
                        onChange={(e) => handleInputChange('type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Model</label>
                      <input
                        type="text"
                        value={editFormData.model}
                        onChange={(e) => handleInputChange('model', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">License Plate</label>
                    <input
                      type="text"
                      value={editFormData.licensePlate}
                      onChange={(e) => handleInputChange('licensePlate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Year</label>
                      <input
                        type="text"
                        value={editFormData.year}
                        onChange={(e) => handleInputChange('year', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Color</label>
                      <input
                        type="text"
                        value={editFormData.color}
                        onChange={(e) => handleInputChange('color', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Engine Number</label>
                    <input
                      type="text"
                      value={editFormData.engineNumber}
                      onChange={(e) => handleInputChange('engineNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Chassis Number</label>
                    <input
                      type="text"
                      value={editFormData.chassisNumber}
                      onChange={(e) => handleInputChange('chassisNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Capacity</label>
                      <input
                        type="text"
                        value={editFormData.capacity}
                        onChange={(e) => handleInputChange('capacity', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-gray-600 mb-1">Fuel Type</label>
                      <select
                        value={editFormData.fuelType}
                        onChange={(e) => handleInputChange('fuelType', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      >
                        <option value="Diesel">Diesel</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Electric">Electric</option>
                        <option value="Hybrid">Hybrid</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-600 mb-1">Driver Phone</label>
                    <input
                      type="text"
                      value={editFormData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Current Location */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Current Location</h2>
              <div className="bg-gray-200 rounded-lg h-40 mb-3 flex items-center justify-center">
                <MapPin size={48} className="text-gray-400" />
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm">{vehicle.location}</p>
                  <p className="text-xs text-gray-500">{vehicle.lastUpdate}</p>
                </div>
              </div>
            </div>

            {/* Driver Info */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Driver Information</h2>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 text-lg">JS</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm">{vehicle.driver}</p>
                  <p className="text-xs text-gray-500">License: {vehicle.licensePlate}</p>
                </div>
                <button className="p-2 bg-green-100 rounded-full hover:bg-green-200">
                  <Phone size={20} className="text-green-600" />
                </button>
              </div>
            </div>

            {/* Vehicle Details */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Vehicle Details</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Vehicle ID</span>
                  <span className="text-sm">{vehicle.id}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Vehicle Type</span>
                  <span className="text-sm">{vehicle.type}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Model</span>
                  <span className="text-sm">{vehicle.model}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">License Plate</span>
                  <span className="text-sm">{vehicle.licensePlate}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Year</span>
                  <span className="text-sm">{vehicle.year}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Color</span>
                  <span className="text-sm">{vehicle.color}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Engine Number</span>
                  <span className="text-sm text-xs">{vehicle.engineNumber}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Chassis Number</span>
                  <span className="text-sm text-xs">{vehicle.chassisNumber}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Capacity</span>
                  <span className="text-sm">{vehicle.capacity}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Fuel Type</span>
                  <span className="text-sm">{vehicle.fuelType}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Total Mileage</span>
                  <span className="text-sm">{vehicle.mileage}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">Fuel Level</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full" 
                        style={{ width: `${vehicle.fuel}%` }}
                      ></div>
                    </div>
                    <span className="text-sm">{vehicle.fuel}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Maintenance */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h2>Maintenance</h2>
                <Wrench size={18} className="text-gray-400" />
              </div>
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Last Service</span>
                  <span className="text-sm">{vehicle.lastService}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Next Service</span>
                  <span className="text-sm text-orange-600">{vehicle.nextService}</span>
                </div>
              </div>
              <button className="w-full bg-blue-600 text-white rounded-lg py-2 text-sm hover:bg-blue-700">
                Schedule Maintenance
              </button>
            </div>

            {/* Trip History */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Recent Trips</h2>
              <div className="space-y-3">
                {tripHistory.map((trip) => (
                  <div key={trip.id} className="border-l-2 border-blue-600 pl-3 py-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-xs text-gray-500">{trip.date}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        trip.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {trip.status === 'completed' ? 'Completed' : 'In Progress'}
                      </span>
                    </div>
                    <p className="text-sm mb-1">{trip.from} → {trip.to}</p>
                    <p className="text-xs text-gray-600">{trip.distance}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Maintenance History */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Maintenance History</h2>
              <div className="space-y-2">
                {maintenanceHistory.map((item) => (
                  <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <div>
                      <p className="text-sm">{item.type}</p>
                      <p className="text-xs text-gray-500">{item.date}</p>
                    </div>
                    <span className="text-xs text-green-600">✓ Completed</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'route' && (
          <>
            {/* Route Summary */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-4">Current Route</h2>
              
              {/* Start Point */}
              <div className="flex gap-3 mb-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="w-0.5 h-full bg-gray-300"></div>
                </div>
                <div className="flex-1 pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <Flag size={16} className="text-green-600" />
                    <span className="text-xs text-gray-500">Start Point</span>
                  </div>
                  <p className="text-sm mb-1">{currentRoute.startPoint}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>{currentRoute.startTime}</span>
                  </div>
                </div>
              </div>

              {/* Stoppages */}
              {currentRoute.stoppages.map((stop, index) => (
                <div key={stop.id} className="flex gap-3 mb-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-3 h-3 rounded-full ${
                      stop.status === 'completed' ? 'bg-blue-500' :
                      stop.status === 'in-progress' ? 'bg-yellow-500' :
                      'bg-gray-300'
                    }`}></div>
                    {index < currentRoute.stoppages.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-300"></div>
                    )}
                  </div>
                  <div className="flex-1 pb-4">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className={
                          stop.status === 'completed' ? 'text-blue-600' :
                          stop.status === 'in-progress' ? 'text-yellow-600' :
                          'text-gray-400'
                        } />
                        <span className="text-xs text-gray-500">Stop #{index + 1}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        stop.status === 'completed' ? 'bg-green-100 text-green-700' :
                        stop.status === 'in-progress' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {stop.status === 'completed' ? 'Completed' :
                         stop.status === 'in-progress' ? 'In Progress' : 'Pending'}
                      </span>
                    </div>
                    <p className="text-sm mb-1">{stop.name}</p>
                    <p className="text-xs text-gray-500 mb-2">{stop.address}</p>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <span className="text-gray-500">Arrival: </span>
                        <span>{stop.arrivalTime}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Departure: </span>
                        <span>{stop.departureTime}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-500">Duration: </span>
                        <span>{stop.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* End Point */}
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Flag size={16} className="text-red-600" />
                    <span className="text-xs text-gray-500">End Point</span>
                  </div>
                  <p className="text-sm mb-1">{currentRoute.endPoint}</p>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span>ETA: {currentRoute.estimatedArrival}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Route Stats */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Route Statistics</h2>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Total Distance</p>
                  <p className="text-lg text-blue-600">{currentRoute.actualDistance}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Est. Distance</p>
                  <p className="text-lg text-green-600">{currentRoute.estimatedDistance}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Total Stops</p>
                  <p className="text-lg text-purple-600">{currentRoute.stoppages.length}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600 mb-1">Completed</p>
                  <p className="text-lg text-orange-600">
                    {currentRoute.stoppages.filter(s => s.status === 'completed').length}
                  </p>
                </div>
              </div>
            </div>

            {/* Map View */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h2>Route Map</h2>
                <button className="text-blue-600 text-sm">View Full Map</button>
              </div>
              <div className="bg-gray-200 rounded-lg h-48 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <Navigation size={48} className="mx-auto mb-2" />
                  <p className="text-sm">Map visualization</p>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'documents' && (
          <>
            {/* Upload Button */}
            <div className="bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg p-6 mb-4 text-center">
              <Upload size={32} className="text-blue-600 mx-auto mb-2" />
              <h2 className="mb-1">Upload Vehicle Documents</h2>
              <p className="text-sm text-gray-600 mb-3">PDF, JPG, PNG - Max 10MB</p>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-blue-700">
                Choose Files
              </button>
            </div>

            {/* Documents List */}
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start gap-3">
                    <div className={`p-3 rounded-lg ${
                      doc.status === 'valid' ? 'bg-green-100' :
                      doc.status === 'expiring-soon' ? 'bg-yellow-100' :
                      'bg-red-100'
                    }`}>
                      <FileText size={24} className={
                        doc.status === 'valid' ? 'text-green-600' :
                        doc.status === 'expiring-soon' ? 'text-yellow-600' :
                        'text-red-600'
                      } />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex-1">
                          <p className="text-sm mb-1">{doc.name}</p>
                          <p className="text-xs text-gray-500">
                            {doc.type} • {doc.size}
                          </p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ml-2 ${
                          doc.status === 'valid' ? 'bg-green-100 text-green-700' :
                          doc.status === 'expiring-soon' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {doc.status === 'valid' ? 'Valid' :
                           doc.status === 'expiring-soon' ? 'Expiring Soon' : 'Expired'}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                        <div>
                          <span className="text-gray-500">Uploaded: </span>
                          <span>{doc.uploadDate}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Expires: </span>
                          <span className={doc.status === 'expiring-soon' ? 'text-yellow-600' : ''}>
                            {doc.expiryDate}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                          View
                        </button>
                        <button className="flex-1 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-200">
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Document Status Summary */}
            <div className="bg-white rounded-lg p-4 mt-4 border border-gray-200">
              <h2 className="mb-3">Document Summary</h2>
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-2xl text-green-600">
                    {documents.filter(d => d.status === 'valid').length}
                  </p>
                  <p className="text-xs text-gray-600">Valid</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl text-yellow-600">
                    {documents.filter(d => d.status === 'expiring-soon').length}
                  </p>
                  <p className="text-xs text-gray-600">Expiring Soon</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl text-red-600">
                    {documents.filter(d => d.status === 'expired').length}
                  </p>
                  <p className="text-xs text-gray-600">Expired</p>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'costs' && (
          <>
            {/* Profit/Loss Summary */}
            <div className={`rounded-lg p-6 mb-4 ${
              profitLoss >= 0 ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-red-600'
            } text-white`}>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm opacity-90">This Month P&L</p>
                  <div className="flex items-center gap-2">
                    <h1 className="text-3xl">${profitLoss.toLocaleString()}</h1>
                    {profitLoss >= 0 ? (
                      <TrendingUp size={24} />
                    ) : (
                      <TrendingDown size={24} />
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm opacity-90">Margin</p>
                  <p className="text-2xl">{profitMargin}%</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm opacity-90">
                <span>Revenue: ${monthlyStats.revenue.amount.toLocaleString()}</span>
                <span>Costs: ${totalCosts.toLocaleString()}</span>
              </div>
            </div>

            {/* Revenue Details */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <div className="flex items-center gap-2 mb-3">
                <DollarSign size={18} className="text-green-600" />
                <h2>Revenue</h2>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Total Revenue</span>
                  <span className="text-sm">${monthlyStats.revenue.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Total Trips</span>
                  <span className="text-sm">{monthlyStats.revenue.trips}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-600">Avg. per Trip</span>
                  <span className="text-sm">${monthlyStats.revenue.avgPerTrip.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-green-600">
                  <TrendingUp size={12} />
                  <span>+{monthlyStats.revenue.change}% vs last month</span>
                </div>
              </div>
            </div>

            {/* Cost Breakdown */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <h2>Cost Breakdown</h2>
                <span className="text-sm text-gray-600">This Month</span>
              </div>

              {/* Diesel Costs */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Fuel size={16} className="text-orange-600" />
                    <span className="text-sm">Diesel/Fuel</span>
                  </div>
                  <span className="text-sm">${monthlyStats.diesel.amount.toLocaleString()}</span>
                </div>
                <div className="ml-6 space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Total Trips:</span>
                    <span>{monthlyStats.diesel.trips}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg. per Trip:</span>
                    <span>${monthlyStats.diesel.avgPerTrip.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center gap-1 text-red-600">
                    <TrendingUp size={10} />
                    <span>+{monthlyStats.diesel.change}% vs last month</span>
                  </div>
                </div>
              </div>

              {/* Driver Costs */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign size={16} className="text-blue-600" />
                    <span className="text-sm">Driver Cost</span>
                  </div>
                  <span className="text-sm">${monthlyStats.driverCost.amount.toLocaleString()}</span>
                </div>
                <div className="ml-6 space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Base Salary:</span>
                    <span>${(monthlyStats.driverCost.amount - monthlyStats.driverCost.overtime - monthlyStats.driverCost.bonus).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Overtime:</span>
                    <span>${monthlyStats.driverCost.overtime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Bonus:</span>
                    <span>${monthlyStats.driverCost.bonus}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <span>{monthlyStats.driverCost.change}% vs last month</span>
                  </div>
                </div>
              </div>

              {/* Maintenance Costs */}
              <div className="mb-4 pb-4 border-b border-gray-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Wrench size={16} className="text-purple-600" />
                    <span className="text-sm">Maintenance</span>
                  </div>
                  <span className="text-sm">${monthlyStats.maintenance.amount.toLocaleString()}</span>
                </div>
                <div className="ml-6 space-y-1 text-xs text-gray-600">
                  <div className="flex justify-between">
                    <span>Scheduled:</span>
                    <span>${monthlyStats.maintenance.scheduled}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Unscheduled:</span>
                    <span>${monthlyStats.maintenance.unscheduled}</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingDown size={10} />
                    <span>{monthlyStats.maintenance.change}% vs last month</span>
                  </div>
                </div>
              </div>

              {/* Other Costs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tolls & Parking</span>
                  <span className="text-sm">${monthlyStats.tolls.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Insurance</span>
                  <span className="text-sm">${monthlyStats.insurance.amount.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Other Expenses</span>
                  <span className="text-sm">${monthlyStats.other.amount.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Total Costs */}
            <div className="bg-gray-50 rounded-lg p-4 mb-4 border-2 border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm">Total Operating Costs</span>
                <span className="text-xl">${totalCosts.toLocaleString()}</span>
              </div>
            </div>

            {/* Cost Distribution Chart */}
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <h2 className="mb-4">Cost Distribution</h2>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Diesel ({((monthlyStats.diesel.amount / totalCosts) * 100).toFixed(1)}%)</span>
                    <span>${monthlyStats.diesel.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-orange-500 h-2 rounded-full" 
                      style={{ width: `${(monthlyStats.diesel.amount / totalCosts) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Driver ({((monthlyStats.driverCost.amount / totalCosts) * 100).toFixed(1)}%)</span>
                    <span>${monthlyStats.driverCost.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full" 
                      style={{ width: `${(monthlyStats.driverCost.amount / totalCosts) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Maintenance ({((monthlyStats.maintenance.amount / totalCosts) * 100).toFixed(1)}%)</span>
                    <span>${monthlyStats.maintenance.amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full" 
                      style={{ width: `${(monthlyStats.maintenance.amount / totalCosts) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span>Others ({(((monthlyStats.tolls.amount + monthlyStats.insurance.amount + monthlyStats.other.amount) / totalCosts) * 100).toFixed(1)}%)</span>
                    <span>${(monthlyStats.tolls.amount + monthlyStats.insurance.amount + monthlyStats.other.amount).toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gray-500 h-2 rounded-full" 
                      style={{ width: `${((monthlyStats.tolls.amount + monthlyStats.insurance.amount + monthlyStats.other.amount) / totalCosts) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}