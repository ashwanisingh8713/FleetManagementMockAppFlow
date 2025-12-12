import { ArrowLeft, Plus, Calendar, DollarSign, History, Edit2, Trash2, Eye } from 'lucide-react';
import { useState } from 'react';

interface VehicleCostEntryProps {
  onBack: () => void;
  vehicleId?: string;
}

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
  tripId: string;
  route: string;
  addedBy: string;
  addedOn: string;
}

type CostCategory = 
  | 'Insurance'
  | 'Permit'
  | 'Chalan'
  | 'Fine'
  | 'Diesel'
  | 'Puncture'
  | 'Tyre'
  | 'Oil Change'
  | 'Engine Repair'
  | 'Brake Service'
  | 'Battery'
  | 'AC Service'
  | 'Body Work'
  | 'Painting'
  | 'Cleaning'
  | 'Toll'
  | 'Parking'
  | 'Registration Renewal'
  | 'Fitness Certificate'
  | 'Pollution Check'
  | 'Other';

export function VehicleCostEntry({ onBack, vehicleId }: VehicleCostEntryProps) {
  const [activeTab, setActiveTab] = useState<'add' | 'history'>('add');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<CostEntry | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<string>(vehicleId || '');

  const [formData, setFormData] = useState<Omit<CostEntry, 'id' | 'addedBy' | 'addedOn'>>(({
    category: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    description: '',
    paymentMethod: 'Cash',
    invoiceNumber: '',
    vendor: '',
    tripId: '',
    route: '',
  }));

  // Mock cost entries
  const [costEntries, setCostEntries] = useState<CostEntry[]>([
    {
      id: '1',
      category: 'Diesel',
      amount: '1250',
      date: '2024-12-09',
      time: '08:30',
      description: 'Fuel refill - Full tank',
      paymentMethod: 'Card',
      invoiceNumber: 'INV-2024-001',
      vendor: 'Shell Gas Station',
      tripId: 'TRP-001',
      route: 'Delhi to Mumbai',
      addedBy: 'Admin User',
      addedOn: 'Dec 9, 2024 at 8:45 AM'
    },
    {
      id: '2',
      category: 'Tyre',
      amount: '850',
      date: '2024-12-08',
      time: '14:20',
      description: 'Front left tyre replacement',
      paymentMethod: 'Cash',
      invoiceNumber: 'INV-2024-002',
      vendor: 'MRF Tyres',
      tripId: 'TRP-002',
      route: 'Mumbai to Pune',
      addedBy: 'John Manager',
      addedOn: 'Dec 8, 2024 at 2:30 PM'
    },
    {
      id: '3',
      category: 'Insurance',
      amount: '4500',
      date: '2024-12-07',
      time: '10:15',
      description: 'Annual insurance premium payment',
      paymentMethod: 'Bank Transfer',
      invoiceNumber: 'INS-2024-5678',
      vendor: 'SafeDrive Insurance Co.',
      tripId: 'TRP-003',
      route: 'Pune to Bangalore',
      addedBy: 'Admin User',
      addedOn: 'Dec 7, 2024 at 10:20 AM'
    },
    {
      id: '4',
      category: 'Oil Change',
      amount: '350',
      date: '2024-12-05',
      time: '09:00',
      description: 'Engine oil change - Synthetic 5W-30',
      paymentMethod: 'Cash',
      invoiceNumber: 'SRV-2024-123',
      vendor: 'AutoCare Service Center',
      tripId: 'TRP-004',
      route: 'Bangalore to Chennai',
      addedBy: 'Admin User',
      addedOn: 'Dec 5, 2024 at 9:15 AM'
    },
    {
      id: '5',
      category: 'Chalan',
      amount: '500',
      date: '2024-12-03',
      time: '16:45',
      description: 'Traffic violation - Speed limit exceeded',
      paymentMethod: 'Cash',
      invoiceNumber: 'CH-2024-9876',
      vendor: 'Traffic Police Department',
      tripId: 'TRP-005',
      route: 'Chennai to Hyderabad',
      addedBy: 'Admin User',
      addedOn: 'Dec 3, 2024 at 5:00 PM'
    },
    {
      id: '6',
      category: 'Puncture',
      amount: '120',
      date: '2024-12-01',
      time: '11:30',
      description: 'Rear tyre puncture repair',
      paymentMethod: 'Cash',
      invoiceNumber: '',
      vendor: 'Roadside Service',
      tripId: 'TRP-006',
      route: 'Hyderabad to Delhi',
      addedBy: 'John Manager',
      addedOn: 'Dec 1, 2024 at 11:45 AM'
    },
  ]);

  const costCategories: CostCategory[] = [
    'Insurance',
    'Permit',
    'Chalan',
    'Fine',
    'Diesel',
    'Puncture',
    'Tyre',
    'Oil Change',
    'Engine Repair',
    'Brake Service',
    'Battery',
    'AC Service',
    'Body Work',
    'Painting',
    'Cleaning',
    'Toll',
    'Parking',
    'Registration Renewal',
    'Fitness Certificate',
    'Pollution Check',
    'Other'
  ];

  // Mock trips data for different vehicles
  const allTrips = {
    'VH-001': {
      active: [
        { id: 'T001', route: 'Warehouse A, Downtown → Client Site, Uptown', status: 'Active' },
        { id: 'T012', route: 'Depot Center → Business Park', status: 'Active' }
      ],
      scheduled: [
        { id: 'T023', route: 'Main Depot → Airport Cargo', status: 'Scheduled' },
        { id: 'T031', route: 'Factory → Port Terminal', status: 'Scheduled' }
      ],
      completed: [
        { id: 'T005', route: 'Warehouse B → Customer Location', status: 'Completed' },
        { id: 'T015', route: 'Store #5 → Warehouse C', status: 'Completed' }
      ]
    },
    'VH-002': {
      active: [
        { id: 'T008', route: 'Distribution Hub → Retail Store #8', status: 'Active' }
      ],
      scheduled: [
        { id: 'T003', route: 'Main Depot → Airport Cargo', status: 'Scheduled' },
        { id: 'T018', route: 'Warehouse A → City Center', status: 'Scheduled' }
      ],
      completed: [
        { id: 'T011', route: 'Downtown → Shopping Mall', status: 'Completed' }
      ]
    },
    'VH-003': {
      active: [
        { id: 'T002', route: 'Distribution Center → Store #12', status: 'Active' }
      ],
      scheduled: [
        { id: 'T019', route: 'Factory Site → Construction Zone', status: 'Scheduled' }
      ],
      completed: [
        { id: 'T009', route: 'Warehouse D → Client Office', status: 'Completed' },
        { id: 'T014', route: 'Supplier Location → Storage Facility', status: 'Completed' }
      ]
    }
  };

  // Get trips for selected vehicle
  const getTripsForVehicle = (vehicleId: string) => {
    return allTrips[vehicleId as keyof typeof allTrips] || { active: [], scheduled: [], completed: [] };
  };

  const vehicleTrips = getTripsForVehicle(selectedVehicle);

  const handleInputChange = (field: string, value: string) => {
    // If changing the route/trip, extract tripId and route
    if (field === 'tripSelection') {
      const [tripId, route] = value.split('|');
      setFormData({
        ...formData,
        tripId: tripId || '',
        route: route || '',
      });
    } else {
      setFormData({
        ...formData,
        [field]: value,
      });
    }
  };

  const handleAddCost = () => {
    if (!selectedVehicle) {
      alert('Please select a vehicle');
      return;
    }
    
    if (!formData.category || !formData.amount || !formData.date) {
      alert('Please fill in required fields (Category, Amount, Date)');
      return;
    }

    const newEntry: CostEntry = {
      id: Date.now().toString(),
      ...formData,
      addedBy: 'Admin User',
      addedOn: new Date().toLocaleString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
    };

    setCostEntries([newEntry, ...costEntries]);
    
    // Reset form
    setFormData({
      category: '',
      amount: '',
      date: new Date().toISOString().split('T')[0],
      time: new Date().toTimeString().slice(0, 5),
      description: '',
      paymentMethod: 'Cash',
      invoiceNumber: '',
      vendor: '',
      tripId: '',
      route: '',
    });
    
    setShowAddForm(false);
    setActiveTab('history');
  };

  const handleDeleteEntry = (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      setCostEntries(costEntries.filter(entry => entry.id !== id));
    }
  };

  const getTotalByCategory = (category: string) => {
    return costEntries
      .filter(entry => entry.category === category)
      .reduce((sum, entry) => sum + parseFloat(entry.amount), 0);
  };

  const getTotalCosts = () => {
    return costEntries.reduce((sum, entry) => sum + parseFloat(entry.amount), 0);
  };

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      'Diesel': '⛽',
      'Tyre': '🛞',
      'Insurance': '🛡️',
      'Permit': '📋',
      'Chalan': '🚨',
      'Fine': '⚠️',
      'Puncture': '🔧',
      'Oil Change': '🛢️',
      'Engine Repair': '⚙️',
      'Brake Service': '🔴',
      'Battery': '🔋',
      'Toll': '🛣️',
      'Parking': '🅿️',
    };
    return icons[category] || '💰';
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-xl">Vehicle Cost Entry</h1>
            <p className="text-blue-100 text-sm">
              {vehicleId ? `Managing costs for ${vehicleId}` : 'Record vehicle expenses'}
            </p>
          </div>
          {activeTab === 'history' && (
            <button 
              onClick={() => {
                setShowAddForm(true);
                setActiveTab('add');
              }}
              className="p-2 bg-green-500 hover:bg-green-600 rounded-lg"
            >
              <Plus size={20} />
            </button>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('add')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-2 ${
              activeTab === 'add'
                ? 'bg-white text-blue-600'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <Plus size={16} />
            Add Cost
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm flex items-center justify-center gap-2 ${
              activeTab === 'history'
                ? 'bg-white text-blue-600'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            <History size={16} />
            History ({costEntries.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'add' ? (
          <>
            {/* Add Cost Form */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-4">Add New Cost Entry</h2>
              <div className="space-y-3">
                {/* Vehicle Number Selection */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Vehicle Number *</label>
                  <select
                    value={selectedVehicle}
                    onChange={(e) => {
                      setSelectedVehicle(e.target.value);
                      // Reset trip selection when vehicle changes
                      setFormData({
                        ...formData,
                        tripId: '',
                        route: '',
                      });
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    disabled={!!vehicleId}
                  >
                    <option value="">Select Vehicle</option>
                    <option value="VH-001">VH-001 - Toyota Fortuner</option>
                    <option value="VH-002">VH-002 - Honda CR-V</option>
                    <option value="VH-003">VH-003 - Ford Transit</option>
                    <option value="VH-007">VH-007 - Toyota Hiace</option>
                    <option value="VH-012">VH-012 - Mercedes Sprinter</option>
                    <option value="VH-015">VH-015 - Nissan NV200</option>
                    <option value="VH-023">VH-023 - Isuzu D-Max</option>
                    <option value="VH-028">VH-028 - Hyundai H-100</option>
                    <option value="VH-034">VH-034 - Mitsubishi L300</option>
                    <option value="VH-041">VH-041 - Tata Ace</option>
                  </select>
                  {vehicleId && (
                    <p className="text-xs text-gray-500 mt-1">Vehicle is pre-selected</p>
                  )}
                </div>

                {/* Route/Trip Selection */}
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Route (Trip)</label>
                  <select
                    value={formData.tripId && formData.route ? `${formData.tripId}|${formData.route}` : ''}
                    onChange={(e) => handleInputChange('tripSelection', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    disabled={!selectedVehicle}
                  >
                    <option value="">Select Trip Route</option>
                    
                    {/* Active Trips Group */}
                    {vehicleTrips.active.length > 0 && (
                      <optgroup label="🟢 Active Trips">
                        {vehicleTrips.active.map((trip) => (
                          <option key={trip.id} value={`${trip.id}|${trip.route}`}>
                            {trip.id} - {trip.route}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    
                    {/* Scheduled Trips Group */}
                    {vehicleTrips.scheduled.length > 0 && (
                      <optgroup label="🔵 Scheduled Trips">
                        {vehicleTrips.scheduled.map((trip) => (
                          <option key={trip.id} value={`${trip.id}|${trip.route}`}>
                            {trip.id} - {trip.route}
                          </option>
                        ))}
                      </optgroup>
                    )}
                    
                    {/* Completed Trips Group */}
                    {vehicleTrips.completed.length > 0 && (
                      <optgroup label="✅ Completed Trips">
                        {vehicleTrips.completed.map((trip) => (
                          <option key={trip.id} value={`${trip.id}|${trip.route}`}>
                            {trip.id} - {trip.route}
                          </option>
                        ))}
                      </optgroup>
                    )}
                  </select>
                  {!selectedVehicle && (
                    <p className="text-xs text-gray-500 mt-1">Select a vehicle first to see trip routes</p>
                  )}
                  {selectedVehicle && vehicleTrips.active.length === 0 && vehicleTrips.scheduled.length === 0 && vehicleTrips.completed.length === 0 && (
                    <p className="text-xs text-orange-600 mt-1">No trips found for this vehicle</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Cost Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="">Select Category</option>
                    {costCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {getCategoryIcon(cat)} {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Amount ($) *</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Date *</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1">Time *</label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    rows={3}
                    placeholder="Enter details about this expense..."
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Payment Method</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  >
                    <option value="Cash">Cash</option>
                    <option value="Card">Card</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="UPI">UPI</option>
                    <option value="Cheque">Cheque</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Invoice/Receipt Number</label>
                  <input
                    type="text"
                    value={formData.invoiceNumber}
                    onChange={(e) => handleInputChange('invoiceNumber', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="INV-2024-001"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Vendor/Service Provider</label>
                  <input
                    type="text"
                    value={formData.vendor}
                    onChange={(e) => handleInputChange('vendor', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="Vendor name"
                  />
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleAddCost}
              className="w-full bg-green-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-green-700"
            >
              <Plus size={20} />
              Add Cost Entry
            </button>
          </>
        ) : (
          <>
            {/* Total Summary */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <h2>Total Costs</h2>
                <DollarSign size={24} />
              </div>
              <p className="text-3xl mb-1">${getTotalCosts().toLocaleString()}</p>
              <p className="text-sm opacity-90">{costEntries.length} entries recorded</p>
            </div>

            {/* Category Summary */}
            <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
              <h2 className="mb-3">Cost by Category</h2>
              <div className="space-y-2">
                {Array.from(new Set(costEntries.map(e => e.category))).map((category) => {
                  const total = getTotalByCategory(category);
                  const percentage = (total / getTotalCosts()) * 100;
                  return (
                    <div key={category} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getCategoryIcon(category)}</span>
                        <span className="text-sm">{category}</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm">${total.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">{percentage.toFixed(1)}%</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Cost Entries List */}
            <div className="space-y-3">
              <h2>All Cost Entries</h2>
              {costEntries.map((entry) => (
                <div key={entry.id} className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xl">{getCategoryIcon(entry.category)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-sm">{entry.category}</h3>
                          <span className="text-sm">${parseFloat(entry.amount).toLocaleString()}</span>
                        </div>
                        {entry.description && (
                          <p className="text-sm text-gray-600 mb-2">{entry.description}</p>
                        )}
                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500 mb-2">
                          <div className="flex items-center gap-1">
                            <Calendar size={12} />
                            <span>{entry.date} at {entry.time}</span>
                          </div>
                          <div>
                            <span>Payment: {entry.paymentMethod}</span>
                          </div>
                          {entry.vendor && (
                            <div className="col-span-2">
                              <span>Vendor: {entry.vendor}</span>
                            </div>
                          )}
                          {entry.invoiceNumber && (
                            <div className="col-span-2">
                              <span>Invoice: {entry.invoiceNumber}</span>
                            </div>
                          )}
                          {entry.tripId && (
                            <div className="col-span-2">
                              <span>Trip ID: {entry.tripId}</span>
                            </div>
                          )}
                          {entry.route && (
                            <div className="col-span-2">
                              <span>Route: {entry.route}</span>
                            </div>
                          )}
                        </div>
                        <p className="text-xs text-gray-400">
                          Added by {entry.addedBy} on {entry.addedOn}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => setSelectedEntry(entry)}
                      className="flex-1 bg-blue-100 text-blue-600 px-3 py-2 rounded-lg text-sm hover:bg-blue-200 flex items-center justify-center gap-1"
                    >
                      <Eye size={14} />
                      View
                    </button>
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="flex-1 bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm hover:bg-red-200 flex items-center justify-center gap-1"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <h2>Cost Entry Details</h2>
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <ArrowLeft size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-3xl">{getCategoryIcon(selectedEntry.category)}</span>
                </div>
                <h3 className="text-lg mb-1">{selectedEntry.category}</h3>
                <p className="text-2xl text-blue-600">${parseFloat(selectedEntry.amount).toLocaleString()}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Date & Time:</span>
                  <span>{selectedEntry.date} at {selectedEntry.time}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">Payment Method:</span>
                  <span>{selectedEntry.paymentMethod}</span>
                </div>
                {selectedEntry.invoiceNumber && (
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Invoice Number:</span>
                    <span>{selectedEntry.invoiceNumber}</span>
                  </div>
                )}
                {selectedEntry.vendor && (
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Vendor:</span>
                    <span>{selectedEntry.vendor}</span>
                  </div>
                )}
                {selectedEntry.description && (
                  <div className="py-2 border-b border-gray-100">
                    <span className="text-gray-600 block mb-1">Description:</span>
                    <p>{selectedEntry.description}</p>
                  </div>
                )}
                {selectedEntry.tripId && (
                  <div className="py-2 border-b border-gray-100">
                    <span className="text-gray-600 block mb-1">Trip ID:</span>
                    <p>{selectedEntry.tripId}</p>
                  </div>
                )}
                {selectedEntry.route && (
                  <div className="py-2 border-b border-gray-100">
                    <span className="text-gray-600 block mb-1">Route:</span>
                    <p>{selectedEntry.route}</p>
                  </div>
                )}
                <div className="py-2 bg-gray-50 rounded-lg px-3">
                  <p className="text-xs text-gray-500">
                    Added by {selectedEntry.addedBy}<br />
                    on {selectedEntry.addedOn}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedEntry(null)}
                className="w-full mt-4 bg-gray-100 text-gray-700 rounded-lg py-2 hover:bg-gray-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}