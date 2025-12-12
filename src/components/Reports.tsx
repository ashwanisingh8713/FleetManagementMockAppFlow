import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Fuel, Clock, Award, Calendar, ChevronRight, PieChart } from 'lucide-react';
import { useState } from 'react';

interface ReportsProps {
  onBack: () => void;
  onNavigate?: (screen: string) => void;
}

type Period = 'today' | 'week' | 'month' | 'year';

export function Reports({ onBack, onNavigate }: ReportsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('week');

  // Mock vehicle cost data by category
  const vehicleCostByCategory = [
    { vehicle: 'VH-001', diesel: 2450, insurance: 850, maintenance: 720, tyre: 480, other: 380, total: 4880 },
    { vehicle: 'VH-002', diesel: 2180, insurance: 850, maintenance: 650, tyre: 420, other: 340, total: 4440 },
    { vehicle: 'VH-003', diesel: 1980, insurance: 720, maintenance: 580, tyre: 380, other: 290, total: 3950 },
    { vehicle: 'VH-007', diesel: 2320, insurance: 820, maintenance: 690, tyre: 450, other: 350, total: 4630 },
    { vehicle: 'VH-012', diesel: 2580, insurance: 920, maintenance: 780, tyre: 520, other: 420, total: 5220 },
  ];

  // Daily Stats (Today)
  const dailyStats = {
    hours: [
      { hour: '6AM', trips: 2, distance: 15, revenue: 120 },
      { hour: '8AM', trips: 5, distance: 38, revenue: 380 },
      { hour: '10AM', trips: 8, distance: 52, revenue: 520 },
      { hour: '12PM', trips: 6, distance: 45, revenue: 450 },
      { hour: '2PM', trips: 7, distance: 48, revenue: 480 },
      { hour: '4PM', trips: 9, distance: 65, revenue: 650 },
      { hour: '6PM', trips: 4, distance: 28, revenue: 280 },
      { hour: '8PM', trips: 2, distance: 12, revenue: 120 },
    ],
    totalTrips: 43,
    totalDistance: 303,
    totalRevenue: 3000,
    totalCosts: 1950,
    avgTripTime: 38,
    activeVehicles: 32,
    fuelCost: 850,
    comparison: { trips: 8, revenue: 12, costs: 5 }
  };

  // Weekly Stats
  const weeklyStats = {
    days: [
      { day: 'Mon', trips: 45, distance: 320, revenue: 3200 },
      { day: 'Tue', trips: 52, distance: 380, revenue: 3800 },
      { day: 'Wed', trips: 48, distance: 340, revenue: 3400 },
      { day: 'Thu', trips: 58, distance: 420, revenue: 4200 },
      { day: 'Fri', trips: 55, distance: 390, revenue: 3900 },
      { day: 'Sat', trips: 35, distance: 250, revenue: 2500 },
      { day: 'Sun', trips: 28, distance: 200, revenue: 2000 },
    ],
    totalTrips: 321,
    totalDistance: 2300,
    totalRevenue: 23000,
    totalCosts: 14850,
    avgTripTime: 42,
    activeVehicles: 45,
    fuelCost: 6250,
    comparison: { trips: 12, revenue: 15, costs: -5 }
  };

  // Monthly Stats
  const monthlyStats = {
    weeks: [
      { week: 'Week 1', trips: 285, distance: 2100, revenue: 21000 },
      { week: 'Week 2', trips: 310, distance: 2300, revenue: 23000 },
      { week: 'Week 3', trips: 295, distance: 2200, revenue: 22000 },
      { week: 'Week 4', trips: 320, distance: 2450, revenue: 24500 },
    ],
    totalTrips: 1210,
    totalDistance: 9050,
    totalRevenue: 90500,
    totalCosts: 58325,
    avgTripTime: 45,
    activeVehicles: 48,
    fuelCost: 24500,
    comparison: { trips: 8, revenue: 10, costs: -3 }
  };

  // Yearly Stats
  const yearlyStats = {
    months: [
      { month: 'Jan', trips: 980, distance: 7200, revenue: 72000 },
      { month: 'Feb', trips: 920, distance: 6800, revenue: 68000 },
      { month: 'Mar', trips: 1050, distance: 7800, revenue: 78000 },
      { month: 'Apr', trips: 1100, distance: 8100, revenue: 81000 },
      { month: 'May', trips: 1150, distance: 8500, revenue: 85000 },
      { month: 'Jun', trips: 1080, distance: 7950, revenue: 79500 },
      { month: 'Jul', trips: 1200, distance: 8800, revenue: 88000 },
      { month: 'Aug', trips: 1180, distance: 8650, revenue: 86500 },
      { month: 'Sep', trips: 1120, distance: 8250, revenue: 82500 },
      { month: 'Oct', trips: 1210, distance: 9050, revenue: 90500 },
      { month: 'Nov', trips: 1150, distance: 8450, revenue: 84500 },
      { month: 'Dec', trips: 1100, distance: 8100, revenue: 81000 },
    ],
    totalTrips: 13240,
    totalDistance: 97650,
    totalRevenue: 976500,
    totalCosts: 634725,
    avgTripTime: 44,
    activeVehicles: 48,
    fuelCost: 267500,
    comparison: { trips: 15, revenue: 18, costs: -7 }
  };

  // Select current period data
  const getCurrentData = () => {
    switch (selectedPeriod) {
      case 'today':
        return dailyStats;
      case 'week':
        return weeklyStats;
      case 'month':
        return monthlyStats;
      case 'year':
        return yearlyStats;
    }
  };

  const currentData = getCurrentData();
  const profitLoss = currentData.totalRevenue - currentData.totalCosts;
  const profitMargin = ((profitLoss / currentData.totalRevenue) * 100).toFixed(1);

  const getChartData = () => {
    switch (selectedPeriod) {
      case 'today':
        return dailyStats.hours;
      case 'week':
        return weeklyStats.days;
      case 'month':
        return monthlyStats.weeks;
      case 'year':
        return yearlyStats.months;
    }
  };

  const chartData = getChartData();
  const maxValue = Math.max(...chartData.map((item: any) => item.trips || item.distance));

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case 'today':
        return 'Today';
      case 'week':
        return 'This Week';
      case 'month':
        return 'This Month';
      case 'year':
        return 'This Year';
    }
  };

  const getComparisonLabel = () => {
    switch (selectedPeriod) {
      case 'today':
        return 'vs yesterday';
      case 'week':
        return 'vs last week';
      case 'month':
        return 'vs last month';
      case 'year':
        return 'vs last year';
    }
  };

  const topPerformers = [
    { name: 'Jennifer Lee', trips: 67, rating: 5.0, efficiency: 98 },
    { name: 'Sarah Johnson', trips: 62, rating: 4.9, efficiency: 96 },
    { name: 'John Smith', trips: 58, rating: 4.8, efficiency: 94 },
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
            <h1 className="text-xl">Reports & Analytics</h1>
            <p className="text-blue-100 text-sm">{getPeriodLabel()} overview</p>
          </div>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2 overflow-x-auto">
          <button 
            onClick={() => setSelectedPeriod('today')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
              selectedPeriod === 'today' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            Today
          </button>
          <button 
            onClick={() => setSelectedPeriod('week')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
              selectedPeriod === 'week' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            This Week
          </button>
          <button 
            onClick={() => setSelectedPeriod('month')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
              selectedPeriod === 'month' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            This Month
          </button>
          <button 
            onClick={() => setSelectedPeriod('year')}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm ${
              selectedPeriod === 'year' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            This Year
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {/* Profit/Loss Summary */}
        <div className={`rounded-lg p-6 mb-4 ${
          profitLoss >= 0 ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-red-600'
        } text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90">{getPeriodLabel()} P&L</p>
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
            <span>Revenue: ${currentData.totalRevenue.toLocaleString()}</span>
            <span>Costs: ${currentData.totalCosts.toLocaleString()}</span>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp size={20} className="text-green-600" />
              </div>
              <span className="text-xs text-gray-600">Total Trips</span>
            </div>
            <p className="text-2xl mb-1">{currentData.totalTrips.toLocaleString()}</p>
            <div className={`flex items-center gap-1 text-xs ${
              currentData.comparison.trips >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {currentData.comparison.trips >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>{Math.abs(currentData.comparison.trips)}% {getComparisonLabel()}</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp size={20} className="text-blue-600" />
              </div>
              <span className="text-xs text-gray-600">Distance</span>
            </div>
            <p className="text-2xl mb-1">{currentData.totalDistance.toLocaleString()} km</p>
            <div className={`flex items-center gap-1 text-xs ${
              currentData.comparison.trips >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {currentData.comparison.trips >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              <span>{Math.abs(currentData.comparison.trips)}% {getComparisonLabel()}</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Fuel size={20} className="text-orange-600" />
              </div>
              <span className="text-xs text-gray-600">Fuel Cost</span>
            </div>
            <p className="text-2xl mb-1">${currentData.fuelCost.toLocaleString()}</p>
            <div className={`flex items-center gap-1 text-xs ${
              currentData.comparison.costs < 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {currentData.comparison.costs < 0 ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
              <span>{Math.abs(currentData.comparison.costs)}% {getComparisonLabel()}</span>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Clock size={20} className="text-purple-600" />
              </div>
              <span className="text-xs text-gray-600">Avg. Duration</span>
            </div>
            <p className="text-2xl mb-1">{currentData.avgTripTime} min</p>
            <div className="flex items-center gap-1 text-xs text-green-600">
              <TrendingDown size={12} />
              <span>3 min faster</span>
            </div>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2>Performance Chart</h2>
            <span className="text-xs text-gray-500">{getPeriodLabel()}</span>
          </div>
          <div className="flex items-end justify-between gap-1 h-40 mb-2">
            {chartData.map((item: any, index: number) => {
              const value = item.trips;
              const height = (value / maxValue) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <div 
                    className="w-full bg-blue-600 rounded-t relative group cursor-pointer hover:bg-blue-700" 
                    style={{ height: `${height}%` }}
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {value} trips
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between">
            {chartData.map((item: any, index: number) => {
              const label = item.hour || item.day || item.week || item.month;
              return (
                <div key={index} className="flex-1 text-center">
                  <p className="text-xs text-gray-600">{label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
          <h2 className="mb-4">Detailed Breakdown</h2>
          <div className="space-y-3">
            {chartData.map((item: any, index: number) => {
              const label = item.hour || item.day || item.week || item.month;
              return (
                <div key={index} className="border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm">{label}</span>
                    <span className="text-xs text-gray-500">{item.trips} trips</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="bg-blue-50 rounded p-2">
                      <p className="text-gray-600 mb-1">Distance</p>
                      <p className="text-blue-600">{item.distance} km</p>
                    </div>
                    <div className="bg-green-50 rounded p-2">
                      <p className="text-gray-600 mb-1">Revenue</p>
                      <p className="text-green-600">${item.revenue.toLocaleString()}</p>
                    </div>
                    <div className="bg-purple-50 rounded p-2">
                      <p className="text-gray-600 mb-1">Avg/Trip</p>
                      <p className="text-purple-600">${(item.revenue / item.trips).toFixed(0)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Revenue vs Costs Chart */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
          <h2 className="mb-4">Revenue vs Operating Costs</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Revenue</span>
                <span className="text-sm">${currentData.totalRevenue.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div className="bg-green-500 h-3 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Costs</span>
                <span className="text-sm">${currentData.totalCosts.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-red-500 h-3 rounded-full" 
                  style={{ width: `${(currentData.totalCosts / currentData.totalRevenue) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Net Profit</span>
                <span className="text-sm text-green-600">${profitLoss.toLocaleString()}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-500 h-3 rounded-full" 
                  style={{ width: `${(profitLoss / currentData.totalRevenue) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Vehicle Cost by Category */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h2>Vehicle Cost by Category</h2>
            <button
              onClick={() => onNavigate?.('cost-category-pl')}
              className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700"
            >
              <PieChart size={14} />
              <span>Detailed P&L</span>
              <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            {vehicleCostByCategory.map((vehicle) => (
              <button
                key={vehicle.vehicle}
                onClick={() => onNavigate?.(`vehicle-cost-details-${vehicle.vehicle}`)}
                className="w-full border border-gray-100 rounded-lg p-3 hover:border-blue-300 hover:bg-blue-50/50 transition-colors text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs text-blue-600">{vehicle.vehicle.split('-')[1]}</span>
                    </div>
                    <span className="text-sm">{vehicle.vehicle}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm">${vehicle.total.toLocaleString()}</span>
                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                </div>
                <div className="grid grid-cols-5 gap-2 text-xs">
                  <div className="bg-orange-50 rounded p-1.5">
                    <p className="text-center mb-0.5">⛽</p>
                    <p className="text-orange-600 text-center mb-0.5">${vehicle.diesel}</p>
                    <p className="text-gray-500 text-center text-[10px]">Diesel</p>
                  </div>
                  <div className="bg-blue-50 rounded p-1.5">
                    <p className="text-center mb-0.5">🛡️</p>
                    <p className="text-blue-600 text-center mb-0.5">${vehicle.insurance}</p>
                    <p className="text-gray-500 text-center text-[10px]">Insurance</p>
                  </div>
                  <div className="bg-green-50 rounded p-1.5">
                    <p className="text-center mb-0.5">🔧</p>
                    <p className="text-green-600 text-center mb-0.5">${vehicle.maintenance}</p>
                    <p className="text-gray-500 text-center text-[10px]">Maintenance</p>
                  </div>
                  <div className="bg-purple-50 rounded p-1.5">
                    <p className="text-center mb-0.5">🛞</p>
                    <p className="text-purple-600 text-center mb-0.5">${vehicle.tyre}</p>
                    <p className="text-gray-500 text-center text-[10px]">Tyre</p>
                  </div>
                  <div className="bg-gray-50 rounded p-1.5">
                    <p className="text-center mb-0.5">💰</p>
                    <p className="text-gray-600 text-center mb-0.5">${vehicle.other}</p>
                    <p className="text-gray-500 text-center text-[10px]">Other</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
          <button
            onClick={() => onNavigate?.('cost-category-pl')}
            className="w-full mt-3 bg-blue-50 text-blue-600 rounded-lg py-2 px-4 hover:bg-blue-100 flex items-center justify-center gap-2 text-sm"
          >
            <PieChart size={16} />
            <span>View Detailed Category P&L Analysis</span>
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Period Summary Stats */}
        <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
          <h2 className="mb-4">{getPeriodLabel()} Summary</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Active Vehicles</p>
              <p className="text-xl text-gray-900">{currentData.activeVehicles}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Avg Trip Time</p>
              <p className="text-xl text-gray-900">{currentData.avgTripTime} min</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Revenue/Trip</p>
              <p className="text-xl text-gray-900">${(currentData.totalRevenue / currentData.totalTrips).toFixed(0)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Cost/Trip</p>
              <p className="text-xl text-gray-900">${(currentData.totalCosts / currentData.totalTrips).toFixed(0)}</p>
            </div>
          </div>
        </div>

        {/* Top Performers - Only show for week/month/year */}
        {selectedPeriod !== 'today' && (
          <div className="bg-white rounded-lg p-4 mb-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-4">
              <Award size={20} className="text-yellow-500" />
              <h2>Top Performers</h2>
            </div>
            <div className="space-y-3">
              {topPerformers.map((performer, index) => (
                <div key={performer.name} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-yellow-100 text-yellow-600' :
                    index === 1 ? 'bg-gray-100 text-gray-600' :
                    'bg-orange-100 text-orange-600'
                  }`}>
                    <span className="text-sm">#{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{performer.name}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <span>{performer.trips} trips</span>
                      <span>★ {performer.rating}</span>
                      <span>{performer.efficiency}% efficiency</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fleet Efficiency */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h2 className="mb-4">Fleet Efficiency</h2>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Vehicle Utilization</span>
                <span className="text-sm">87%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">On-Time Delivery</span>
                <span className="text-sm">94%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '94%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Fuel Efficiency</span>
                <span className="text-sm">82%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '82%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Driver Safety Score</span>
                <span className="text-sm">96%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-500 h-2 rounded-full" style={{ width: '96%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}