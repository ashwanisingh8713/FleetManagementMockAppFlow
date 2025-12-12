import { ArrowLeft, MapPin, Truck, Navigation, Locate } from 'lucide-react';

interface MapViewProps {
  onBack: () => void;
  onSelectVehicle: (vehicleId: string) => void;
}

export function MapView({ onBack, onSelectVehicle }: MapViewProps) {
  const activeVehicles = [
    { id: 'VH-001', driver: 'John Smith', lat: 40.7589, lng: -73.9851, status: 'moving', speed: 65 },
    { id: 'VH-002', driver: 'Sarah Johnson', lat: 40.7489, lng: -73.9881, status: 'moving', speed: 45 },
    { id: 'VH-003', driver: 'Mike Davis', lat: 40.7689, lng: -73.9821, status: 'idle', speed: 0 },
    { id: 'VH-004', driver: 'Emily Brown', lat: 40.7389, lng: -73.9951, status: 'moving', speed: 55 },
    { id: 'VH-006', driver: 'Lisa Anderson', lat: 40.7789, lng: -73.9751, status: 'moving', speed: 70 },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-xl">Live Tracking</h1>
              <p className="text-blue-100 text-sm">{activeVehicles.length} vehicles active</p>
            </div>
          </div>
          <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30">
            <Locate size={24} />
          </button>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-gray-200">
        {/* Mock Map Background */}
        <div className="w-full h-full relative overflow-hidden">
          {/* Grid pattern to simulate map */}
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{
              backgroundImage: 'linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px)',
              backgroundSize: '30px 30px'
            }}></div>
          </div>

          {/* Mock Roads */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-400 opacity-40"></div>
          <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-gray-400 opacity-40"></div>

          {/* Vehicle Markers */}
          {activeVehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
              style={{
                left: `${30 + (index * 15)}%`,
                top: `${35 + (index * 10)}%`
              }}
              onClick={() => onSelectVehicle(vehicle.id)}
            >
              <div className={`relative p-2 rounded-full ${
                vehicle.status === 'moving' ? 'bg-green-500' : 'bg-yellow-500'
              } shadow-lg`}>
                <Truck size={20} className="text-white" />
                {vehicle.status === 'moving' && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full animate-ping"></div>
                )}
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-white px-2 py-1 rounded shadow-lg whitespace-nowrap">
                <p className="text-xs">{vehicle.id}</p>
                {vehicle.status === 'moving' && (
                  <p className="text-xs text-gray-600">{vehicle.speed} km/h</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="bg-white p-3 rounded-lg shadow-lg hover:bg-gray-50">
            <Navigation size={20} className="text-gray-700" />
          </button>
          <button className="bg-white p-3 rounded-lg shadow-lg hover:bg-gray-50">
            <span className="text-lg">+</span>
          </button>
          <button className="bg-white p-3 rounded-lg shadow-lg hover:bg-gray-50">
            <span className="text-lg">−</span>
          </button>
        </div>
      </div>

      {/* Bottom Sheet with Vehicle List */}
      <div className="bg-white rounded-t-2xl shadow-2xl max-h-64 overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b border-gray-200">
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-2"></div>
          <h2>Active Vehicles</h2>
        </div>
        <div className="p-4 space-y-2">
          {activeVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              onClick={() => onSelectVehicle(vehicle.id)}
              className="bg-gray-50 rounded-lg p-3 cursor-pointer hover:bg-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    vehicle.status === 'moving' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    <Truck size={20} className={
                      vehicle.status === 'moving' ? 'text-green-600' : 'text-yellow-600'
                    } />
                  </div>
                  <div>
                    <p className="text-sm">{vehicle.id}</p>
                    <p className="text-xs text-gray-600">{vehicle.driver}</p>
                  </div>
                </div>
                <div className="text-right">
                  {vehicle.status === 'moving' ? (
                    <>
                      <p className="text-sm">{vehicle.speed} km/h</p>
                      <p className="text-xs text-green-600">Moving</p>
                    </>
                  ) : (
                    <p className="text-xs text-yellow-600">Idle</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
