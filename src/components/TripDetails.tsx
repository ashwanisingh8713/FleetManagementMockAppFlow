import { ArrowLeft, MapPin, User, Package, Clock, Calendar, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';

interface TripDetailsProps {
  onBack: () => void;
  tripId: string;
}

export function TripDetails({ onBack, tripId }: TripDetailsProps) {
  // Mock trip data - in real app, fetch based on tripId
  const trip = {
    id: tripId,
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
    },
    costDetails: [
      {
        category: 'Diesel',
        amount: 180,
        date: '2024-12-09',
        time: '08:15 AM',
        vendor: 'Shell Gas Station',
        payment: 'Card',
        notes: 'Full tank - 45L'
      },
      {
        category: 'Toll',
        amount: 45,
        date: '2024-12-09',
        time: '09:30 AM',
        vendor: 'Highway Toll Plaza',
        payment: 'Cash',
        notes: 'Entry + Exit toll'
      },
      {
        category: 'Driver Allowance',
        amount: 50,
        date: '2024-12-09',
        time: '08:00 AM',
        vendor: 'Company',
        payment: 'Cash',
        notes: 'Daily allowance'
      },
      {
        category: 'Other',
        amount: 25,
        date: '2024-12-09',
        time: '10:00 AM',
        vendor: 'Roadside Cafe',
        payment: 'Cash',
        notes: 'Refreshments'
      }
    ]
  };

  const totalCost = Object.values(trip.costs).reduce((a, b) => a + b, 0);
  const profit = trip.revenue - totalCost;
  const profitMargin = ((profit / trip.revenue) * 100).toFixed(1);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl">Trip Details</h1>
            <p className="text-sm text-blue-100">{trip.id} - {trip.vehicleName}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Financial Summary */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200 shadow-sm">
          <h2 className="mb-3">Financial Summary</h2>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign size={16} className="text-blue-600" />
                <p className="text-xs text-gray-600">Total Revenue</p>
              </div>
              <p className="text-2xl text-blue-600">${trip.revenue}</p>
            </div>
            <div className="bg-red-50 rounded-lg p-3 border border-red-200">
              <div className="flex items-center gap-2 mb-1">
                <DollarSign size={16} className="text-red-600" />
                <p className="text-xs text-gray-600">Total Cost</p>
              </div>
              <p className="text-2xl text-red-600">${totalCost}</p>
            </div>
          </div>

          <div className={`rounded-lg p-4 ${profit >= 0 ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {profit >= 0 ? (
                  <TrendingUp size={20} className="text-green-600" />
                ) : (
                  <TrendingDown size={20} className="text-orange-600" />
                )}
                <p className="text-sm text-gray-600">Net Profit</p>
              </div>
              <p className={`text-xs px-2 py-1 rounded ${profit >= 0 ? 'bg-green-200 text-green-800' : 'bg-orange-200 text-orange-800'}`}>
                {profitMargin}% Margin
              </p>
            </div>
            <p className={`text-3xl ${profit >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
              ${Math.abs(profit)}
            </p>
          </div>
        </div>

        {/* Cost Breakdown by Category */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200 shadow-sm">
          <h2 className="mb-3">Cost Breakdown by Category</h2>
          
          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">⛽</span>
                  <span className="text-sm">Diesel</span>
                </div>
                <span className="text-sm">${trip.costs.diesel}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full" 
                  style={{ width: `${(trip.costs.diesel / totalCost) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{((trip.costs.diesel / totalCost) * 100).toFixed(1)}% of total cost</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">🛣️</span>
                  <span className="text-sm">Toll</span>
                </div>
                <span className="text-sm">${trip.costs.toll}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-purple-500 h-2 rounded-full" 
                  style={{ width: `${(trip.costs.toll / totalCost) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{((trip.costs.toll / totalCost) * 100).toFixed(1)}% of total cost</p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">👤</span>
                  <span className="text-sm">Driver Allowance</span>
                </div>
                <span className="text-sm">${trip.costs.driverAllowance}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full" 
                  style={{ width: `${(trip.costs.driverAllowance / totalCost) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{((trip.costs.driverAllowance / totalCost) * 100).toFixed(1)}% of total cost</p>
            </div>

            {trip.costs.maintenance > 0 && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">🔧</span>
                    <span className="text-sm">Maintenance</span>
                  </div>
                  <span className="text-sm">${trip.costs.maintenance}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(trip.costs.maintenance / totalCost) * 100}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{((trip.costs.maintenance / totalCost) * 100).toFixed(1)}% of total cost</p>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-xl">💰</span>
                  <span className="text-sm">Other</span>
                </div>
                <span className="text-sm">${trip.costs.other}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gray-500 h-2 rounded-full" 
                  style={{ width: `${(trip.costs.other / totalCost) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{((trip.costs.other / totalCost) * 100).toFixed(1)}% of total cost</p>
            </div>
          </div>
        </div>

        {/* Detailed Cost Transactions */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200 shadow-sm">
          <h2 className="mb-3">Detailed Cost Transactions</h2>
          
          <div className="space-y-3">
            {trip.costDetails.map((cost, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm">{cost.category}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-600">{cost.date}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-600">{cost.time}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                      <span>📍 {cost.vendor}</span>
                      <span>💳 {cost.payment}</span>
                    </div>
                    {cost.notes && (
                      <p className="text-xs text-gray-600 italic">{cost.notes}</p>
                    )}
                  </div>
                  <span className="text-sm ml-2">${cost.amount}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trip Information */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200 shadow-sm">
          <h2 className="mb-3">Trip Information</h2>
          
          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-green-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-sm">{trip.startLocation}</p>
              </div>
            </div>
            
            <div className="flex items-start gap-2">
              <MapPin size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-xs text-gray-500">To</p>
                <p className="text-sm">{trip.endLocation}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200">
              <div>
                <p className="text-xs text-gray-500 mb-1">Driver</p>
                <div className="flex items-center gap-1">
                  <User size={14} className="text-gray-600" />
                  <span className="text-sm">{trip.driverName}</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Vehicle</p>
                <div className="flex items-center gap-1">
                  <Package size={14} className="text-gray-600" />
                  <span className="text-sm">{trip.vehicleId}</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Distance</p>
                <span className="text-sm">{trip.distance}</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Stops</p>
                <span className="text-sm">{trip.stoppages} stops</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Start Time</p>
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-gray-600" />
                  <span className="text-sm">{trip.startTime}</span>
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Expected Arrival</p>
                <div className="flex items-center gap-1">
                  <Clock size={14} className="text-gray-600" />
                  <span className="text-sm">{trip.expectedArrival}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Cargo</p>
              <p className="text-sm">{trip.cargo}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
