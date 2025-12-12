import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, PieChart, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CostCategoryPLProps {
  onBack: () => void;
}

type Period = 'week' | 'month' | 'year';

interface CategoryData {
  category: string;
  icon: string;
  cost: number;
  revenueContribution: number;
  profit: number;
  trend: number;
  percentage: number;
}

export function CostCategoryPL({ onBack }: CostCategoryPLProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>('month');
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Mock data for cost categories by period
  const getCategoryData = (): CategoryData[] => {
    const data = {
      week: [
        { category: 'Diesel', icon: '⛽', cost: 6250, revenueContribution: 12000, profit: 5750, trend: -5, percentage: 42.1 },
        { category: 'Insurance', icon: '🛡️', cost: 2100, revenueContribution: 3500, profit: 1400, trend: 0, percentage: 14.1 },
        { category: 'Maintenance', icon: '🔧', cost: 1850, revenueContribution: 2800, profit: 950, trend: 8, percentage: 12.5 },
        { category: 'Tyre', icon: '🛞', cost: 1200, revenueContribution: 1800, profit: 600, trend: -3, percentage: 8.1 },
        { category: 'Oil Change', icon: '🛢️', cost: 850, revenueContribution: 1200, profit: 350, trend: 2, percentage: 5.7 },
        { category: 'Permits', icon: '📋', cost: 650, revenueContribution: 950, profit: 300, trend: 0, percentage: 4.4 },
        { category: 'Toll', icon: '🛣️', cost: 580, revenueContribution: 800, profit: 220, trend: 5, percentage: 3.9 },
        { category: 'Parking', icon: '🅿️', cost: 420, revenueContribution: 600, profit: 180, trend: 3, percentage: 2.8 },
        { category: 'Fines', icon: '⚠️', cost: 350, revenueContribution: 0, profit: -350, trend: 15, percentage: 2.4 },
        { category: 'Cleaning', icon: '🧽', cost: 280, revenueContribution: 400, profit: 120, trend: 0, percentage: 1.9 },
        { category: 'Other', icon: '💰', cost: 320, revenueContribution: 450, profit: 130, trend: -2, percentage: 2.2 },
      ],
      month: [
        { category: 'Diesel', icon: '⛽', cost: 24500, revenueContribution: 48000, profit: 23500, trend: -3, percentage: 42.0 },
        { category: 'Insurance', icon: '🛡️', cost: 8400, revenueContribution: 14000, profit: 5600, trend: 0, percentage: 14.4 },
        { category: 'Maintenance', icon: '🔧', cost: 7200, revenueContribution: 11200, profit: 4000, trend: 12, percentage: 12.3 },
        { category: 'Tyre', icon: '🛞', cost: 4800, revenueContribution: 7200, profit: 2400, trend: -5, percentage: 8.2 },
        { category: 'Oil Change', icon: '🛢️', cost: 3400, revenueContribution: 4800, profit: 1400, trend: 3, percentage: 5.8 },
        { category: 'Permits', icon: '📋', cost: 2600, revenueContribution: 3800, profit: 1200, trend: 0, percentage: 4.5 },
        { category: 'Toll', icon: '🛣️', cost: 2320, revenueContribution: 3200, profit: 880, trend: 6, percentage: 4.0 },
        { category: 'Parking', icon: '🅿️', cost: 1680, revenueContribution: 2400, profit: 720, trend: 4, percentage: 2.9 },
        { category: 'Fines', icon: '⚠️', cost: 1400, revenueContribution: 0, profit: -1400, trend: 18, percentage: 2.4 },
        { category: 'Cleaning', icon: '🧽', cost: 1120, revenueContribution: 1600, profit: 480, trend: 0, percentage: 1.9 },
        { category: 'Other', icon: '💰', cost: 905, revenueContribution: 1300, profit: 395, trend: -1, percentage: 1.6 },
      ],
      year: [
        { category: 'Diesel', icon: '⛽', cost: 267500, revenueContribution: 540000, profit: 272500, trend: -7, percentage: 42.2 },
        { category: 'Insurance', icon: '🛡️', cost: 92400, revenueContribution: 154000, profit: 61600, trend: 0, percentage: 14.6 },
        { category: 'Maintenance', icon: '🔧', cost: 78000, revenueContribution: 123000, profit: 45000, trend: 15, percentage: 12.3 },
        { category: 'Tyre', icon: '🛞', cost: 52800, revenueContribution: 79200, profit: 26400, trend: -8, percentage: 8.3 },
        { category: 'Oil Change', icon: '🛢️', cost: 37200, revenueContribution: 52800, profit: 15600, trend: 4, percentage: 5.9 },
        { category: 'Permits', icon: '📋', cost: 28600, revenueContribution: 41800, profit: 13200, trend: 0, percentage: 4.5 },
        { category: 'Toll', icon: '🛣️', cost: 25520, revenueContribution: 35200, profit: 9680, trend: 7, percentage: 4.0 },
        { category: 'Parking', icon: '🅿️', cost: 18480, revenueContribution: 26400, profit: 7920, trend: 5, percentage: 2.9 },
        { category: 'Fines', icon: '⚠️', cost: 15400, revenueContribution: 0, profit: -15400, trend: 22, percentage: 2.4 },
        { category: 'Cleaning', icon: '🧽', cost: 12320, revenueContribution: 17600, profit: 5280, trend: 0, percentage: 1.9 },
        { category: 'Other', icon: '💰', cost: 6505, revenueContribution: 9300, profit: 2795, trend: -3, percentage: 1.0 },
      ],
    };
    return data[selectedPeriod];
  };

  const categoryData = getCategoryData();
  const totalCosts = categoryData.reduce((sum, cat) => sum + cat.cost, 0);
  const totalRevenue = categoryData.reduce((sum, cat) => sum + cat.revenueContribution, 0);
  const totalProfit = totalRevenue - totalCosts;
  const profitMargin = ((totalProfit / totalRevenue) * 100).toFixed(1);

  // Mock vehicle breakdown data
  const getVehicleCostBreakdown = (category: string) => {
    return [
      { vehicle: 'VH-001', cost: 1250, percentage: 15 },
      { vehicle: 'VH-002', cost: 1180, percentage: 14 },
      { vehicle: 'VH-003', cost: 980, percentage: 12 },
      { vehicle: 'VH-007', cost: 850, percentage: 10 },
      { vehicle: 'VH-012', cost: 780, percentage: 9 },
      { vehicle: 'Others', cost: 3210, percentage: 40 },
    ];
  };

  const getPeriodLabel = () => {
    switch (selectedPeriod) {
      case 'week':
        return 'This Week';
      case 'month':
        return 'This Month';
      case 'year':
        return 'This Year';
    }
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
            <h1 className="text-xl">Cost Category P&L</h1>
            <p className="text-blue-100 text-sm">Profit & Loss by Cost Category</p>
          </div>
          <PieChart size={24} />
        </div>

        {/* Period Selector */}
        <div className="flex gap-2">
          <button 
            onClick={() => setSelectedPeriod('week')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm ${
              selectedPeriod === 'week' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            This Week
          </button>
          <button 
            onClick={() => setSelectedPeriod('month')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm ${
              selectedPeriod === 'month' 
                ? 'bg-white text-blue-600' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            This Month
          </button>
          <button 
            onClick={() => setSelectedPeriod('year')}
            className={`flex-1 px-4 py-2 rounded-lg text-sm ${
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
      <div className="flex-1 overflow-y-auto p-4">
        {/* Overall P&L Summary */}
        <div className={`rounded-lg p-6 mb-4 ${
          totalProfit >= 0 ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-red-600'
        } text-white`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm opacity-90">{getPeriodLabel()} Total P&L</p>
              <div className="flex items-center gap-2">
                <h1 className="text-3xl">${totalProfit.toLocaleString()}</h1>
                {totalProfit >= 0 ? (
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
            <span>Revenue: ${totalRevenue.toLocaleString()}</span>
            <span>Costs: ${totalCosts.toLocaleString()}</span>
          </div>
        </div>

        {/* Cost Distribution Pie Chart Visual */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <h2 className="mb-4">Cost Distribution</h2>
          <div className="space-y-2">
            {categoryData.slice(0, 5).map((cat) => (
              <div key={cat.category}>
                <div className="flex items-center justify-between mb-1 text-sm">
                  <span className="flex items-center gap-2">
                    <span>{cat.icon}</span>
                    <span>{cat.category}</span>
                  </span>
                  <span>{cat.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all" 
                    style={{ width: `${cat.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category-wise P&L */}
        <div className="space-y-3 mb-4">
          <h2>Category-wise Analysis</h2>
          {categoryData.map((cat) => {
            const isExpanded = expandedCategory === cat.category;
            const isProfit = cat.profit >= 0;
            
            return (
              <div key={cat.category} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setExpandedCategory(isExpanded ? null : cat.category)}
                  className="w-full p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">{cat.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm">{cat.category}</h3>
                        <ChevronRight 
                          size={20} 
                          className={`text-gray-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                        />
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                        <div className="bg-red-50 rounded p-2">
                          <p className="text-gray-600 mb-1">Cost</p>
                          <p className="text-red-600">${cat.cost.toLocaleString()}</p>
                        </div>
                        <div className="bg-green-50 rounded p-2">
                          <p className="text-gray-600 mb-1">Revenue</p>
                          <p className="text-green-600">${cat.revenueContribution.toLocaleString()}</p>
                        </div>
                        <div className={`${isProfit ? 'bg-blue-50' : 'bg-orange-50'} rounded p-2`}>
                          <p className="text-gray-600 mb-1">P&L</p>
                          <p className={isProfit ? 'text-blue-600' : 'text-orange-600'}>
                            ${Math.abs(cat.profit).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{cat.percentage}% of total costs</span>
                        <div className={`flex items-center gap-1 ${
                          cat.trend < 0 ? 'text-green-600' : cat.trend > 0 ? 'text-red-600' : 'text-gray-500'
                        }`}>
                          {cat.trend !== 0 && (
                            <>
                              {cat.trend < 0 ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
                              <span>{Math.abs(cat.trend)}% trend</span>
                            </>
                          )}
                          {cat.trend === 0 && <span>No change</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {/* Expanded Vehicle Breakdown */}
                {isExpanded && (
                  <div className="border-t border-gray-200 p-4 bg-gray-50">
                    <h3 className="text-sm mb-3">Vehicle-wise Breakdown</h3>
                    <div className="space-y-2">
                      {getVehicleCostBreakdown(cat.category).map((vehicle) => (
                        <div key={vehicle.vehicle} className="flex items-center justify-between py-2 px-3 bg-white rounded-lg border border-gray-100">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-xs text-blue-600">{vehicle.vehicle.split('-')[1] || '...'}</span>
                            </div>
                            <span className="text-sm">{vehicle.vehicle}</span>
                          </div>
                          <div className="text-right">
                            <p className="text-sm">${vehicle.cost.toLocaleString()}</p>
                            <p className="text-xs text-gray-500">{vehicle.percentage}%</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Key Insights */}
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <h2 className="mb-4">Key Insights</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
              <TrendingUp size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm mb-1">Highest Revenue Category</p>
                <p className="text-xs text-gray-600">
                  {categoryData[0].category} generates ${categoryData[0].revenueContribution.toLocaleString()} with ${categoryData[0].profit.toLocaleString()} profit
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
              <TrendingDown size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm mb-1">Loss-Making Category</p>
                <p className="text-xs text-gray-600">
                  Fines & Penalties result in ${categoryData.find(c => c.category === 'Fines')?.profit.toLocaleString().replace('-', '')} loss with no revenue contribution
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <DollarSign size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm mb-1">Cost Optimization Opportunity</p>
                <p className="text-xs text-gray-600">
                  Maintenance costs trending up 12%. Consider preventive maintenance to reduce emergency repairs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
