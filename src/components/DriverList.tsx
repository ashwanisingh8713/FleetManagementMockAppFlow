import { ArrowLeft, Search, Phone, MapPin, Star } from 'lucide-react';

interface DriverListProps {
  onBack: () => void;
}

export function DriverList({ onBack }: DriverListProps) {
  const drivers = [
    { id: '1', name: 'John Smith', vehicle: 'VH-001', status: 'active', rating: 4.8, trips: 342, location: 'Downtown', phone: '+1 234 567 8900' },
    { id: '2', name: 'Sarah Johnson', vehicle: 'VH-002', status: 'active', rating: 4.9, trips: 298, location: 'Northside', phone: '+1 234 567 8901' },
    { id: '3', name: 'Mike Davis', vehicle: 'VH-003', status: 'idle', rating: 4.7, trips: 421, location: 'Warehouse A', phone: '+1 234 567 8902' },
    { id: '4', name: 'Emily Brown', vehicle: 'VH-004', status: 'active', rating: 4.9, trips: 256, location: 'Eastside', phone: '+1 234 567 8903' },
    { id: '5', name: 'Robert Wilson', vehicle: 'VH-005', status: 'offline', rating: 4.6, trips: 389, location: 'N/A', phone: '+1 234 567 8904' },
    { id: '6', name: 'Lisa Anderson', vehicle: 'VH-006', status: 'active', rating: 4.8, trips: 312, location: 'Southside', phone: '+1 234 567 8905' },
    { id: '7', name: 'David Martinez', vehicle: 'VH-007', status: 'idle', rating: 4.5, trips: 267, location: 'Warehouse B', phone: '+1 234 567 8906' },
    { id: '8', name: 'Jennifer Lee', vehicle: 'VH-008', status: 'active', rating: 5.0, trips: 445, location: 'Downtown', phone: '+1 234 567 8907' },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl">Drivers</h1>
            <p className="text-blue-100 text-sm">{drivers.length} total drivers</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search drivers..."
            className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 placeholder-gray-500"
          />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <p className="text-2xl text-green-600">{drivers.filter(d => d.status === 'active').length}</p>
            <p className="text-xs text-gray-600">Active</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-yellow-600">{drivers.filter(d => d.status === 'idle').length}</p>
            <p className="text-xs text-gray-600">Idle</p>
          </div>
          <div className="text-center">
            <p className="text-2xl text-gray-600">{drivers.filter(d => d.status === 'offline').length}</p>
            <p className="text-xs text-gray-600">Offline</p>
          </div>
        </div>
      </div>

      {/* Driver List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {drivers.map((driver) => (
            <div
              key={driver.id}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600">
                    {driver.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm">{driver.name}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      driver.status === 'active' ? 'bg-green-100 text-green-700' :
                      driver.status === 'idle' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {driver.status.charAt(0).toUpperCase() + driver.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mb-1">Vehicle: {driver.vehicle}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin size={12} />
                    <span>{driver.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{driver.rating}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">{driver.trips} trips</span>
                  </div>
                </div>
                <button className="p-2 bg-green-100 rounded-full hover:bg-green-200">
                  <Phone size={16} className="text-green-600" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
