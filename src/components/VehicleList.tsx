import { ArrowLeft, Search, Filter, Truck, Fuel, Activity } from 'lucide-react';
import { useState } from 'react';

interface VehicleListProps {
  onBack: () => void;
  onSelectVehicle: (vehicleId: string) => void;
}

export function VehicleList({ onBack, onSelectVehicle }: VehicleListProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const vehicles = [
    { id: 'VH-001', type: 'Delivery Van', driver: 'John Smith', status: 'active', fuel: 75, mileage: '45,230 km', lastService: '15 days ago' },
    { id: 'VH-002', type: 'Truck', driver: 'Sarah Johnson', status: 'active', fuel: 45, mileage: '82,100 km', lastService: '8 days ago' },
    { id: 'VH-003', type: 'Delivery Van', driver: 'Mike Davis', status: 'idle', fuel: 90, mileage: '32,450 km', lastService: '22 days ago' },
    { id: 'VH-004', type: 'SUV', driver: 'Emily Brown', status: 'active', fuel: 60, mileage: '28,900 km', lastService: '5 days ago' },
    { id: 'VH-005', type: 'Truck', driver: 'Robert Wilson', status: 'maintenance', fuel: 20, mileage: '95,700 km', lastService: 'In progress' },
    { id: 'VH-006', type: 'Delivery Van', driver: 'Lisa Anderson', status: 'active', fuel: 85, mileage: '41,200 km', lastService: '12 days ago' },
    { id: 'VH-007', type: 'SUV', driver: 'David Martinez', status: 'idle', fuel: 55, mileage: '35,600 km', lastService: '18 days ago' },
    { id: 'VH-008', type: 'Truck', driver: 'Jennifer Lee', status: 'active', fuel: 70, mileage: '67,800 km', lastService: '3 days ago' },
  ];

  const filteredVehicles = filterStatus === 'all' 
    ? vehicles 
    : vehicles.filter(v => v.status === filterStatus);

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl">All Vehicles</h1>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search vehicles..."
            className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setFilterStatus('all')}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
            filterStatus === 'all' 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          All ({vehicles.length})
        </button>
        <button
          onClick={() => setFilterStatus('active')}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
            filterStatus === 'active' 
              ? 'bg-green-600 text-white' 
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          Active ({vehicles.filter(v => v.status === 'active').length})
        </button>
        <button
          onClick={() => setFilterStatus('idle')}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
            filterStatus === 'idle' 
              ? 'bg-yellow-600 text-white' 
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          Idle ({vehicles.filter(v => v.status === 'idle').length})
        </button>
        <button
          onClick={() => setFilterStatus('maintenance')}
          className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
            filterStatus === 'maintenance' 
              ? 'bg-red-600 text-white' 
              : 'bg-gray-100 text-gray-700'
          }`}
        >
          Maintenance ({vehicles.filter(v => v.status === 'maintenance').length})
        </button>
      </div>

      {/* Vehicle List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => onSelectVehicle(vehicle.id)}
              className="bg-white border border-gray-200 rounded-lg p-4 cursor-pointer hover:bg-gray-50"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Truck size={24} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm mb-1">{vehicle.id}</p>
                    <p className="text-xs text-gray-600 mb-1">{vehicle.type}</p>
                    <p className="text-xs text-gray-500">Driver: {vehicle.driver}</p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${
                  vehicle.status === 'active' ? 'bg-green-100 text-green-700' :
                  vehicle.status === 'idle' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <Fuel size={12} />
                    <span>Fuel</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          vehicle.fuel > 50 ? 'bg-green-500' :
                          vehicle.fuel > 25 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${vehicle.fuel}%` }}
                      ></div>
                    </div>
                    <span className="text-xs">{vehicle.fuel}%</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                    <Activity size={12} />
                    <span>Mileage</span>
                  </div>
                  <p className="text-xs">{vehicle.mileage}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-1">Last Service</p>
                  <p className="text-xs">{vehicle.lastService}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
