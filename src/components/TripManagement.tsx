import { ArrowLeft, Plus, MapPin, Calendar, Truck, User, Package, Clock, CheckCircle, AlertCircle, XCircle, Filter, Search, Navigation, Edit2, Trash2 } from 'lucide-react';
import { useState } from 'react';

interface TripManagementProps {
  onBack: () => void;
  onViewTrip: (tripId: string) => void;
}

export function TripManagement({ onBack, onViewTrip }: TripManagementProps) {
  const [activeTab, setActiveTab] = useState<'active' | 'scheduled' | 'completed' | 'deleted'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddTrip, setShowAddTrip] = useState(false);
  const [editingTrip, setEditingTrip] = useState<any>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [deletedTrips, setDeletedTrips] = useState<any[]>([]);

  const trips = {
    active: [
      {
        id: 'T001',
        vehicleId: 'VH-001',
        vehicleName: 'Ford Transit',
        driverName: 'John Smith',
        startLocation: 'Warehouse A, Downtown',
        endLocation: 'Client Site, Uptown',
        stoppages: 3,
        currentStatus: 'In Transit',
        startTime: '08:00 AM',
        expectedArrival: '11:30 AM',
        progress: 45,
        distance: '45 km',
        cargo: 'Electronics - 500kg',
        revenue: 1500,
        costs: {
          diesel: 180,
          toll: 45,
          driverAllowance: 50,
          maintenance: 0,
          other: 25
        }
      },
      {
        id: 'T002',
        vehicleId: 'VH-003',
        vehicleName: 'Mercedes Sprinter',
        driverName: 'Mike Johnson',
        startLocation: 'Distribution Center',
        endLocation: 'Store #12',
        stoppages: 5,
        currentStatus: 'Loading',
        startTime: '09:15 AM',
        expectedArrival: '02:00 PM',
        progress: 15,
        distance: '65 km',
        cargo: 'Mixed Goods - 750kg',
        revenue: 2200,
        costs: {
          diesel: 250,
          toll: 60,
          driverAllowance: 75,
          maintenance: 0,
          other: 35
        }
      },
    ],
    scheduled: [
      {
        id: 'T003',
        vehicleId: 'VH-002',
        vehicleName: 'Toyota Hiace',
        driverName: 'Sarah Williams',
        startLocation: 'Main Depot',
        endLocation: 'Airport Cargo',
        stoppages: 2,
        scheduledDate: 'Dec 10, 2024',
        startTime: '06:00 AM',
        distance: '32 km',
        cargo: 'Documents & Parcels',
        revenue: 800,
        costs: {
          diesel: 120,
          toll: 30,
          driverAllowance: 40,
          maintenance: 0,
          other: 15
        }
      },
      {
        id: 'T004',
        vehicleId: 'VH-005',
        vehicleName: 'Isuzu Truck',
        driverName: 'David Brown',
        startLocation: 'Factory',
        endLocation: 'Port Terminal',
        stoppages: 1,
        scheduledDate: 'Dec 10, 2024',
        startTime: '10:00 AM',
        distance: '85 km',
        cargo: 'Industrial Equipment - 2T',
        revenue: 3500,
        costs: {
          diesel: 340,
          toll: 85,
          driverAllowance: 100,
          maintenance: 50,
          other: 45
        }
      },
    ],
    completed: [
      {
        id: 'T005',
        vehicleId: 'VH-001',
        vehicleName: 'Ford Transit',
        driverName: 'John Smith',
        startLocation: 'Warehouse B',
        endLocation: 'Customer Location',
        completedDate: 'Dec 08, 2024',
        startTime: '07:00 AM',
        endTime: '12:30 PM',
        distance: '54 km',
        cargo: 'Furniture - 600kg',
        status: 'Success',
        revenue: 1800,
        costs: {
          diesel: 215,
          toll: 50,
          driverAllowance: 60,
          maintenance: 30,
          other: 20
        }
      },
      {
        id: 'T006',
        vehicleId: 'VH-004',
        vehicleName: 'Nissan NV200',
        driverName: 'Emily Davis',
        startLocation: 'Store #5',
        endLocation: 'Warehouse C',
        completedDate: 'Dec 08, 2024',
        startTime: '02:00 PM',
        endTime: '04:45 PM',
        distance: '38 km',
        cargo: 'Returns - 200kg',
        status: 'Success',
        revenue: 950,
        costs: {
          diesel: 145,
          toll: 35,
          driverAllowance: 45,
          maintenance: 0,
          other: 15
        }
      },
    ],
  };

  if (showAddTrip) {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => {
              setShowAddTrip(false);
              setEditingTrip(null);
            }} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">{editingTrip ? 'Edit Trip' : 'Create New Trip'}</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Trip Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Trip ID</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm bg-gray-100"
                  placeholder="Auto-generated"
                  value={editingTrip?.id || 'Auto-generated'}
                  disabled
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Scheduled Date *</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    defaultValue={editingTrip?.scheduledDate ? '2024-12-10' : ''}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Start Time *</label>
                  <input
                    type="time"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    defaultValue={editingTrip?.startTime ? '08:00' : ''}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Vehicle & Driver Assignment</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Select Vehicle *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" defaultValue={editingTrip?.vehicleId || ''}>
                  <option value="">Choose vehicle...</option>
                  <option value="VH-001">VH-001 - Ford Transit</option>
                  <option value="VH-002">VH-002 - Toyota Hiace</option>
                  <option value="VH-003">VH-003 - Mercedes Sprinter</option>
                  <option value="VH-004">VH-004 - Nissan NV200</option>
                  <option value="VH-005">VH-005 - Isuzu Truck</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Assign Driver *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" defaultValue={editingTrip?.driverName || ''}>
                  <option value="">Choose driver...</option>
                  <option value="John Smith">John Smith - DL: AB1234567</option>
                  <option value="Mike Johnson">Mike Johnson - DL: CD7654321</option>
                  <option value="Sarah Williams">Sarah Williams - DL: EF9876543</option>
                  <option value="David Brown">David Brown - DL: GH1122334</option>
                  <option value="Emily Davis">Emily Davis - DL: IJ5566778</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Route Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Start Location *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Enter pickup address"
                  defaultValue={editingTrip?.startLocation || ''}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Destination *</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Enter delivery address"
                  defaultValue={editingTrip?.endLocation || ''}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Number of Stops</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="0"
                  min="0"
                  defaultValue={editingTrip?.stoppages || ''}
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Estimated Distance (km)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="0"
                  min="0"
                  defaultValue={editingTrip?.distance ? editingTrip.distance.replace(' km', '') : ''}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Cargo Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Cargo Type *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Select type...</option>
                  <option value="general">General Goods</option>
                  <option value="electronics">Electronics</option>
                  <option value="furniture">Furniture</option>
                  <option value="food">Food & Beverages</option>
                  <option value="documents">Documents</option>
                  <option value="fragile">Fragile Items</option>
                  <option value="industrial">Industrial Equipment</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Cargo Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                  placeholder="Describe the cargo..."
                  defaultValue={editingTrip?.cargo || ''}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="0"
                    min="0"
                    defaultValue={editingTrip?.cargo ? editingTrip.cargo.match(/(\d+)kg/)?.[1] || '' : ''}
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Value ($)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Customer/Client Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Enter customer name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Customer Contact</label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Additional Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Priority Level</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="normal">Normal</option>
                  <option value="high">High Priority</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Special Instructions</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                  placeholder="Any special handling or delivery instructions..."
                />
              </div>
            </div>
          </div>

          {editingTrip && activeTab === 'active' && (
            <div className="bg-white rounded-lg p-4 mb-4">
              <h3 className="text-sm text-gray-500 mb-4">Trip Progress</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-1">Current Status</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" defaultValue={editingTrip?.currentStatus || ''}>
                    <option value="Loading">Loading</option>
                    <option value="In Transit">In Transit</option>
                    <option value="At Stop">At Stop</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Near Destination">Near Destination</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Progress (%)</label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="0"
                    min="0"
                    max="100"
                    defaultValue={editingTrip?.progress || ''}
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-1">Expected Arrival</label>
                  <input
                    type="time"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    defaultValue={editingTrip?.expectedArrival ? '11:30' : ''}
                  />
                </div>
              </div>
            </div>
          )}

          <button 
            onClick={() => {
              setShowAddTrip(false);
              setEditingTrip(null);
            }}
            className="w-full bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700"
          >
            {editingTrip ? 'Update Trip' : 'Create Trip'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Trip Management</h1>
          </div>
          <button 
            onClick={() => setShowAddTrip(true)}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-50"
          >
            <Plus size={20} />
            <span className="text-sm">New Trip</span>
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search trips, vehicles, drivers..."
            className="w-full pl-10 pr-4 py-2 rounded-lg text-gray-900 placeholder-gray-500"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('active')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'active'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Active ({trips.active.length})
          </button>
          <button
            onClick={() => setActiveTab('scheduled')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'scheduled'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Scheduled ({trips.scheduled.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'completed'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Completed ({trips.completed.length})
          </button>
          <button
            onClick={() => setActiveTab('deleted')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'deleted'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Deleted ({deletedTrips.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'active' && (
          <div className="space-y-3">
            {trips.active.map((trip) => (
              <div
                key={trip.id}
                className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow relative"
              >
                {/* Edit and Delete Buttons */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingTrip(trip);
                      setShowAddTrip(true);
                    }}
                    className="p-1.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDeleteConfirm(trip.id);
                    }}
                    className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-start justify-between mb-3 pr-20">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-blue-600">{trip.id}</span>
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">
                        {trip.currentStatus}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{trip.vehicleName}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.startLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.endLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                    <span>Progress: {trip.progress}%</span>
                    <span>ETA: {trip.expectedArrival}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all" 
                      style={{ width: `${trip.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{trip.driverName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package size={14} />
                    <span>{trip.cargo}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{trip.startTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{trip.distance} • {trip.stoppages} stops</span>
                  </div>
                </div>

                {/* Cost Summary */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">Estimated Costs</span>
                    <button 
                      onClick={() => onViewTrip(trip.id)}
                      className="text-xs text-blue-600 hover:text-blue-700"
                    >
                      View Details →
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded p-2">
                      <p className="text-xs text-gray-600">Revenue</p>
                      <p className="text-sm text-blue-600">${trip.revenue}</p>
                    </div>
                    <div className="bg-red-50 rounded p-2">
                      <p className="text-xs text-gray-600">Est. Cost</p>
                      <p className="text-sm text-red-600">${Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)}</p>
                    </div>
                    <div className={`rounded p-2 ${(trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)) >= 0 ? 'bg-green-50' : 'bg-orange-50'}`}>
                      <p className="text-xs text-gray-600">Est. Profit</p>
                      <p className={`text-sm ${(trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)) >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
                        ${trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'scheduled' && (
          <div className="space-y-3">
            {trips.scheduled.map((trip) => (
              <div
                key={trip.id}
                className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow relative"
              >
                {/* Edit and Delete Buttons */}
                <div className="absolute top-3 right-3 flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingTrip(trip);
                      setShowAddTrip(true);
                    }}
                    className="p-1.5 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowDeleteConfirm(trip.id);
                    }}
                    className="p-1.5 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="flex items-start justify-between mb-3 pr-20">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-blue-600">{trip.id}</span>
                      <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full">
                        Scheduled
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{trip.vehicleName}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.startLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.endLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{trip.driverName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package size={14} />
                    <span>{trip.cargo}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{trip.scheduledDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{trip.startTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="space-y-3">
            {trips.completed.map((trip) => (
              <div
                key={trip.id}
                onClick={() => onViewTrip(trip.id)}
                className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm text-blue-600">{trip.id}</span>
                      <span className="bg-gray-100 text-gray-700 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                        <CheckCircle size={12} />
                        Completed
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">{trip.vehicleName}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.startLocation}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{trip.endLocation}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    <span>{trip.driverName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Package size={14} />
                    <span>{trip.cargo}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{trip.completedDate}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{trip.startTime} - {trip.endTime}</span>
                  </div>
                </div>

                {/* Cost Summary */}
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">Trip Financials</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-blue-50 rounded p-2">
                      <p className="text-xs text-gray-600">Revenue</p>
                      <p className="text-sm text-blue-600">${trip.revenue}</p>
                    </div>
                    <div className="bg-red-50 rounded p-2">
                      <p className="text-xs text-gray-600">Total Cost</p>
                      <p className="text-sm text-red-600">${Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)}</p>
                    </div>
                    <div className={`rounded p-2 ${(trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)) >= 0 ? 'bg-green-50' : 'bg-orange-50'}`}>
                      <p className="text-xs text-gray-600">Profit</p>
                      <p className={`text-sm ${(trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)) >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
                        ${trip.revenue - Object.values(trip.costs).reduce((a: number, b: number) => a + b, 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'deleted' && (
          <div className="space-y-3">
            {deletedTrips.length === 0 ? (
              <div className="text-center py-12">
                <XCircle size={48} className="mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500">No deleted trips</p>
                <p className="text-xs text-gray-400 mt-1">Deleted trips will appear here</p>
              </div>
            ) : (
              deletedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="bg-white rounded-lg p-4 border-2 border-red-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm text-blue-600">{trip.id}</span>
                        <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                          <XCircle size={12} />
                          Deleted
                        </span>
                        <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                          Was: {trip.originalStatus}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">{trip.vehicleName}</p>
                    </div>
                  </div>

                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <AlertCircle size={14} className="text-red-600" />
                      <p className="text-xs text-red-700">Deletion Information</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mt-2">
                      <div>
                        <span className="text-gray-500">Deleted on:</span> {trip.deletedDate}
                      </div>
                      <div>
                        <span className="text-gray-500">Time:</span> {trip.deletedTime}
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-500">Deleted by:</span> {trip.deletedBy}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm">{trip.startLocation}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm">{trip.endLocation}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <User size={14} />
                      <span>{trip.driverName}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Package size={14} />
                      <span>{trip.cargo}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{trip.scheduledDate || trip.completedDate}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{trip.startTime}{trip.endTime ? ` - ${trip.endTime}` : ''}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-sm w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <h3 className="text-center mb-2">Delete Trip?</h3>
            <p className="text-sm text-gray-600 text-center mb-6">
              Are you sure you want to delete trip {showDeleteConfirm}? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  // Find the trip to delete
                  const tripToDelete = [...trips.active, ...trips.scheduled].find(t => t.id === showDeleteConfirm);
                  
                  if (tripToDelete) {
                    // Add deletion metadata
                    const deletedTrip = {
                      ...tripToDelete,
                      deletedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                      deletedTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                      deletedBy: 'Admin', // Could be dynamic based on logged in user
                      originalStatus: tripToDelete.currentStatus || 'Scheduled'
                    };
                    
                    // Add to deleted trips
                    setDeletedTrips([...deletedTrips, deletedTrip]);
                  }
                  
                  setShowDeleteConfirm(null);
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}