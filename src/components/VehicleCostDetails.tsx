import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface VehicleCostDetailsProps {
  onBack: () => void;
  vehicleId: string;
}

export function VehicleCostDetails({ onBack, vehicleId }: VehicleCostDetailsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Mock vehicle cost data
  const vehicleCostByCategory = [
    { vehicle: 'VH-001', diesel: 2450, insurance: 850, maintenance: 720, tyre: 480, other: 380, total: 4880 },
    { vehicle: 'VH-002', diesel: 2180, insurance: 850, maintenance: 650, tyre: 420, other: 340, total: 4440 },
    { vehicle: 'VH-003', diesel: 1980, insurance: 720, maintenance: 580, tyre: 380, other: 290, total: 3950 },
    { vehicle: 'VH-007', diesel: 2320, insurance: 820, maintenance: 690, tyre: 450, other: 350, total: 4630 },
    { vehicle: 'VH-012', diesel: 2580, insurance: 920, maintenance: 780, tyre: 520, other: 420, total: 5220 },
  ];

  const vehicleData = vehicleCostByCategory.find(v => v.vehicle === vehicleId);

  // Mock detailed cost entries with journey information
  const detailedCosts = [
    { 
      date: '2024-12-09', 
      time: '08:30 AM',
      category: 'Diesel', 
      amount: 450, 
      description: 'Full tank refill', 
      vendor: 'Shell Gas Station', 
      payment: 'Card',
      journey: { from: 'Mumbai Central', to: 'Pune Station', distance: '148 km', duration: '3h 20m' }
    },
    { 
      date: '2024-12-08', 
      time: '02:15 PM',
      category: 'Maintenance', 
      amount: 280, 
      description: 'Oil filter replacement', 
      vendor: 'AutoCare Center', 
      payment: 'Cash',
      journey: null
    },
    { 
      date: '2024-12-07', 
      time: '09:45 AM',
      category: 'Diesel', 
      amount: 520, 
      description: 'Fuel refill', 
      vendor: 'HP Petrol Pump', 
      payment: 'Card',
      journey: { from: 'Pune Station', to: 'Nashik Road', distance: '210 km', duration: '4h 15m' }
    },
    { 
      date: '2024-12-06', 
      time: '11:00 AM',
      category: 'Tyre', 
      amount: 480, 
      description: 'Front left tyre replacement', 
      vendor: 'MRF Tyres', 
      payment: 'Bank Transfer',
      journey: null
    },
    { 
      date: '2024-12-05', 
      time: '07:20 AM',
      category: 'Diesel', 
      amount: 390, 
      description: 'Partial refill', 
      vendor: 'Shell Gas Station', 
      payment: 'Cash',
      journey: { from: 'Nashik Road', to: 'Surat Central', distance: '168 km', duration: '3h 45m' }
    },
    { 
      date: '2024-12-04', 
      time: '03:30 PM',
      category: 'Other', 
      amount: 120, 
      description: 'Cleaning and washing', 
      vendor: 'Clean Car Services', 
      payment: 'Cash',
      journey: null
    },
    { 
      date: '2024-12-03', 
      time: '10:00 AM',
      category: 'Insurance', 
      amount: 850, 
      description: 'Monthly insurance premium', 
      vendor: 'SafeDrive Insurance', 
      payment: 'Bank Transfer',
      journey: null
    },
    { 
      date: '2024-12-02', 
      time: '01:45 PM',
      category: 'Maintenance', 
      amount: 440, 
      description: 'Brake pad replacement', 
      vendor: 'AutoCare Center', 
      payment: 'Card',
      journey: null
    },
    { 
      date: '2024-12-01', 
      time: '06:15 AM',
      category: 'Diesel', 
      amount: 610, 
      description: 'Full tank refill', 
      vendor: 'HP Petrol Pump', 
      payment: 'Card',
      journey: { from: 'Surat Central', to: 'Ahmedabad Junction', distance: '263 km', duration: '5h 10m' }
    },
    { 
      date: '2024-11-30', 
      time: '04:00 PM',
      category: 'Other', 
      amount: 260, 
      description: 'Interior cleaning & detailing', 
      vendor: 'Premium Car Wash', 
      payment: 'Cash',
      journey: null
    },
    { 
      date: '2024-11-29', 
      time: '08:00 AM',
      category: 'Diesel', 
      amount: 480, 
      description: 'Fuel refill', 
      vendor: 'Shell Gas Station', 
      payment: 'Card',
      journey: { from: 'Ahmedabad Junction', to: 'Vadodara Central', distance: '110 km', duration: '2h 30m' }
    },
    { 
      date: '2024-11-28', 
      time: '12:30 PM',
      category: 'Maintenance', 
      amount: 550, 
      description: 'Engine oil change', 
      vendor: 'AutoCare Center', 
      payment: 'Bank Transfer',
      journey: null
    },
    { 
      date: '2024-11-27', 
      time: '05:15 PM',
      category: 'Other', 
      amount: 150, 
      description: 'Car wash and polish', 
      vendor: 'Premium Car Wash', 
      payment: 'Cash',
      journey: null
    },
    { 
      date: '2024-11-26', 
      time: '07:45 AM',
      category: 'Diesel', 
      amount: 620, 
      description: 'Full tank refill', 
      vendor: 'HP Petrol Pump', 
      payment: 'Card',
      journey: { from: 'Vadodara Central', to: 'Mumbai Central', distance: '391 km', duration: '6h 45m' }
    },
  ];

  if (!vehicleData) {
    return (
      <div className="flex flex-col h-screen">
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Vehicle Not Found</h1>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-gray-500">Vehicle data not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-4">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={onBack} className="p-2 hover:bg-white/20 rounded-lg">
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-xl">{vehicleId}</h1>
            <p className="text-blue-100 text-sm">Cost Details</p>
          </div>
        </div>
        <div className="flex items-center justify-between bg-white/20 rounded-lg p-3">
          <span className="text-sm">Total Cost</span>
          <span className="text-2xl">${vehicleData.total.toLocaleString()}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Category Summary */}
        <div className="mb-6">
          <h2 className="mb-3">Cost by Category</h2>
          <p className="text-xs text-gray-500 mb-3">Tap on any category to view detailed transactions</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'Diesel' ? null : 'Diesel')}
              className={`bg-white rounded-lg p-4 border shadow-sm text-left transition-all ${
                selectedCategory === 'Diesel' ? 'border-orange-400 ring-2 ring-orange-200' : 'border-orange-200 hover:border-orange-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">⛽</span>
                <span className="text-sm text-gray-600">Diesel</span>
              </div>
              <p className="text-orange-600 text-2xl">${vehicleData.diesel.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((vehicleData.diesel / vehicleData.total) * 100).toFixed(1)}% of total</p>
            </button>
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'Insurance' ? null : 'Insurance')}
              className={`bg-white rounded-lg p-4 border shadow-sm text-left transition-all ${
                selectedCategory === 'Insurance' ? 'border-blue-400 ring-2 ring-blue-200' : 'border-blue-200 hover:border-blue-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🛡️</span>
                <span className="text-sm text-gray-600">Insurance</span>
              </div>
              <p className="text-blue-600 text-2xl">${vehicleData.insurance.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((vehicleData.insurance / vehicleData.total) * 100).toFixed(1)}% of total</p>
            </button>
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'Maintenance' ? null : 'Maintenance')}
              className={`bg-white rounded-lg p-4 border shadow-sm text-left transition-all ${
                selectedCategory === 'Maintenance' ? 'border-green-400 ring-2 ring-green-200' : 'border-green-200 hover:border-green-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🔧</span>
                <span className="text-sm text-gray-600">Maintenance</span>
              </div>
              <p className="text-green-600 text-2xl">${vehicleData.maintenance.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((vehicleData.maintenance / vehicleData.total) * 100).toFixed(1)}% of total</p>
            </button>
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'Tyre' ? null : 'Tyre')}
              className={`bg-white rounded-lg p-4 border shadow-sm text-left transition-all ${
                selectedCategory === 'Tyre' ? 'border-purple-400 ring-2 ring-purple-200' : 'border-purple-200 hover:border-purple-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🛞</span>
                <span className="text-sm text-gray-600">Tyre</span>
              </div>
              <p className="text-purple-600 text-2xl">${vehicleData.tyre.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((vehicleData.tyre / vehicleData.total) * 100).toFixed(1)}% of total</p>
            </button>
            <button
              onClick={() => setSelectedCategory(selectedCategory === 'Other' ? null : 'Other')}
              className={`bg-white rounded-lg p-4 border shadow-sm text-left transition-all col-span-2 ${
                selectedCategory === 'Other' ? 'border-gray-400 ring-2 ring-gray-200' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">💰</span>
                <span className="text-sm text-gray-600">Other</span>
              </div>
              <p className="text-gray-600 text-2xl">${vehicleData.other.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{((vehicleData.other / vehicleData.total) * 100).toFixed(1)}% of total</p>
            </button>
          </div>
        </div>

        {/* Category Details - Show when a category is selected */}
        {selectedCategory && (
          <div className="bg-white rounded-lg p-4 border border-gray-200 shadow-sm mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2>{selectedCategory} - Detailed Transactions</h2>
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs text-blue-600 hover:text-blue-700"
              >
                Close
              </button>
            </div>
            <div className="space-y-3">
              {detailedCosts
                .filter(cost => cost.category === selectedCategory)
                .map((cost, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-gray-600">{cost.date}</span>
                          <span className="text-xs text-gray-400">•</span>
                          <span className="text-xs text-gray-600">{cost.time}</span>
                        </div>
                        <p className="text-sm mb-2">{cost.description}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                          <span>📍 {cost.vendor}</span>
                          <span>💳 {cost.payment}</span>
                        </div>
                        {cost.journey && (
                          <div className="mt-2 bg-blue-50 border border-blue-200 rounded-lg p-2">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs">🚗</span>
                              <p className="text-xs text-blue-700">Journey Details</p>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs text-green-600">📍 {cost.journey.from}</span>
                              <span className="text-xs text-gray-400">→</span>
                              <span className="text-xs text-red-600">📍 {cost.journey.to}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-gray-600">
                              <span>📏 {cost.journey.distance}</span>
                              <span>⏱️ {cost.journey.duration}</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <span className="text-sm">${cost.amount}</span>
                    </div>
                  </div>
                ))}
              {detailedCosts.filter(cost => cost.category === selectedCategory).length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No transactions found for this category</p>
              )}
            </div>
          </div>
        )}

        {/* Cost Distribution Chart - Only show when no category is selected */}
        {!selectedCategory && (
          <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200 shadow-sm">
            <h2 className="mb-3">Cost Distribution</h2>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>⛽</span>
                    <span className="text-sm">Diesel</span>
                  </div>
                  <span className="text-sm">${vehicleData.diesel.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-orange-500 h-2 rounded-full" 
                    style={{ width: `${(vehicleData.diesel / vehicleData.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>🛡️</span>
                    <span className="text-sm">Insurance</span>
                  </div>
                  <span className="text-sm">${vehicleData.insurance.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${(vehicleData.insurance / vehicleData.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>🔧</span>
                    <span className="text-sm">Maintenance</span>
                  </div>
                  <span className="text-sm">${vehicleData.maintenance.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${(vehicleData.maintenance / vehicleData.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>🛞</span>
                    <span className="text-sm">Tyre</span>
                  </div>
                  <span className="text-sm">${vehicleData.tyre.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full" 
                    style={{ width: `${(vehicleData.tyre / vehicleData.total) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span>💰</span>
                    <span className="text-sm">Other</span>
                  </div>
                  <span className="text-sm">${vehicleData.other.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gray-500 h-2 rounded-full" 
                    style={{ width: `${(vehicleData.other / vehicleData.total) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}