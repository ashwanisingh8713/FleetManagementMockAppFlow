import { ArrowLeft, Plus, Calendar, Wrench, AlertTriangle, CheckCircle, Clock, Truck, User, DollarSign, FileText, Filter } from 'lucide-react';
import { useState } from 'react';

interface MaintenanceSchedulerProps {
  onBack: () => void;
}

export function MaintenanceScheduler({ onBack }: MaintenanceSchedulerProps) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'overdue' | 'completed'>('upcoming');
  const [showAddMaintenance, setShowAddMaintenance] = useState(false);

  const maintenanceSchedule = {
    upcoming: [
      {
        id: 'M001',
        vehicleId: 'VH-001',
        vehicleName: 'Ford Transit',
        type: 'Oil Change',
        scheduledDate: 'Dec 15, 2024',
        currentOdometer: '45,200 km',
        nextServiceOdometer: '45,500 km',
        daysUntil: 6,
        kmUntil: 300,
        estimatedCost: '$120',
        priority: 'medium',
        assignedTo: 'Workshop A',
      },
      {
        id: 'M002',
        vehicleId: 'VH-003',
        vehicleName: 'Mercedes Sprinter',
        type: 'Tire Rotation',
        scheduledDate: 'Dec 12, 2024',
        currentOdometer: '62,800 km',
        nextServiceOdometer: '63,000 km',
        daysUntil: 3,
        kmUntil: 200,
        estimatedCost: '$80',
        priority: 'low',
        assignedTo: 'Workshop B',
      },
      {
        id: 'M003',
        vehicleId: 'VH-002',
        vehicleName: 'Toyota Hiace',
        type: 'Brake Inspection',
        scheduledDate: 'Dec 18, 2024',
        currentOdometer: '38,900 km',
        nextServiceOdometer: '39,000 km',
        daysUntil: 9,
        kmUntil: 100,
        estimatedCost: '$150',
        priority: 'high',
        assignedTo: 'Workshop A',
      },
    ],
    overdue: [
      {
        id: 'M004',
        vehicleId: 'VH-005',
        vehicleName: 'Isuzu Truck',
        type: 'Engine Servicing',
        scheduledDate: 'Dec 05, 2024',
        currentOdometer: '78,500 km',
        nextServiceOdometer: '78,000 km',
        daysOverdue: 4,
        kmOverdue: 500,
        estimatedCost: '$350',
        priority: 'urgent',
        status: 'Overdue',
      },
      {
        id: 'M005',
        vehicleId: 'VH-004',
        vehicleName: 'Nissan NV200',
        type: 'AC Servicing',
        scheduledDate: 'Dec 07, 2024',
        currentOdometer: '51,200 km',
        nextServiceOdometer: '51,000 km',
        daysOverdue: 2,
        kmOverdue: 200,
        estimatedCost: '$200',
        priority: 'high',
        status: 'Overdue',
      },
    ],
    completed: [
      {
        id: 'M006',
        vehicleId: 'VH-001',
        vehicleName: 'Ford Transit',
        type: 'Full Service',
        scheduledDate: 'Nov 28, 2024',
        completedDate: 'Nov 28, 2024',
        odometer: '44,500 km',
        actualCost: '$450',
        workshop: 'Workshop A',
        technician: 'Robert Martinez',
        notes: 'All systems checked. Vehicle in good condition.',
      },
      {
        id: 'M007',
        vehicleId: 'VH-003',
        vehicleName: 'Mercedes Sprinter',
        type: 'Tire Replacement',
        scheduledDate: 'Nov 25, 2024',
        completedDate: 'Nov 26, 2024',
        odometer: '62,000 km',
        actualCost: '$680',
        workshop: 'Workshop B',
        technician: 'James Wilson',
        notes: 'Replaced all 4 tires. Alignment done.',
      },
    ],
  };

  if (showAddMaintenance) {
    return (
      <div className="flex flex-col h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4">
          <div className="flex items-center gap-3 mb-2">
            <button onClick={() => setShowAddMaintenance(false)} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-xl">Schedule Maintenance</h1>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Vehicle Selection</h3>
            
            <div>
              <label className="block text-sm text-gray-700 mb-1">Select Vehicle *</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                <option value="">Choose vehicle...</option>
                <option value="VH-001">VH-001 - Ford Transit</option>
                <option value="VH-002">VH-002 - Toyota Hiace</option>
                <option value="VH-003">VH-003 - Mercedes Sprinter</option>
                <option value="VH-004">VH-004 - Nissan NV200</option>
                <option value="VH-005">VH-005 - Isuzu Truck</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Maintenance Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Maintenance Type *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Select type...</option>
                  <option value="oil-change">Oil Change</option>
                  <option value="tire-rotation">Tire Rotation</option>
                  <option value="tire-replacement">Tire Replacement</option>
                  <option value="brake-service">Brake Service</option>
                  <option value="engine-service">Engine Servicing</option>
                  <option value="ac-service">AC Servicing</option>
                  <option value="battery-replacement">Battery Replacement</option>
                  <option value="full-service">Full Service</option>
                  <option value="inspection">General Inspection</option>
                  <option value="custom">Custom Service</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Service Description</label>
                <textarea
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  rows={3}
                  placeholder="Describe the maintenance work needed..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Priority Level *</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="low">Low - Routine maintenance</option>
                  <option value="medium">Medium - Schedule soon</option>
                  <option value="high">High - Important</option>
                  <option value="urgent">Urgent - Immediate attention</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Scheduling</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Schedule By</label>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 border-2 border-blue-600 bg-blue-50 rounded-lg text-sm">
                    Date
                  </button>
                  <button className="p-3 border-2 border-gray-300 rounded-lg text-sm hover:border-blue-600">
                    Odometer
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Scheduled Date *</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Or at Odometer Reading (km)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g., 50000"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Estimated Duration (hours)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g., 2"
                  step="0.5"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Workshop & Cost</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Assign to Workshop</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm">
                  <option value="">Choose workshop...</option>
                  <option value="workshop-a">Workshop A - Main Facility</option>
                  <option value="workshop-b">Workshop B - East Side</option>
                  <option value="workshop-c">Workshop C - Authorized Dealer</option>
                  <option value="external">External Service Center</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Workshop Address</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Workshop location"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Estimated Cost ($)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="0.00"
                  step="0.01"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Contact Person</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Workshop manager/technician"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Contact Number</label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Recurring Service</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="recurring"
                  className="w-4 h-4 text-blue-600"
                />
                <label htmlFor="recurring" className="text-sm text-gray-700">
                  Set as recurring maintenance
                </label>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Repeat Every</label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    placeholder="30"
                  />
                  <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm">
                    <option value="days">Days</option>
                    <option value="weeks">Weeks</option>
                    <option value="months">Months</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-700 mb-1">Or Every (km)</label>
                <input
                  type="number"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="5000"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-4 mb-4">
            <h3 className="text-sm text-gray-500 mb-4">Additional Notes</h3>
            
            <div>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                rows={4}
                placeholder="Any additional notes or instructions..."
              />
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white rounded-lg py-3 hover:bg-blue-700">
            Schedule Maintenance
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
            <h1 className="text-xl">Maintenance Scheduler</h1>
          </div>
          <button 
            onClick={() => setShowAddMaintenance(true)}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-50"
          >
            <Plus size={20} />
            <span className="text-sm">Schedule</span>
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">{maintenanceSchedule.upcoming.length}</p>
            <p className="text-blue-100 text-xs">Upcoming</p>
          </div>
          <div className="bg-red-500/90 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">{maintenanceSchedule.overdue.length}</p>
            <p className="text-white text-xs">Overdue</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 text-center">
            <p className="text-2xl mb-1">{maintenanceSchedule.completed.length}</p>
            <p className="text-blue-100 text-xs">Completed</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'upcoming'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setActiveTab('overdue')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'overdue'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Overdue
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm transition-colors ${
              activeTab === 'completed'
                ? 'bg-white text-blue-600'
                : 'bg-blue-700 text-white hover:bg-blue-800'
            }`}
          >
            Completed
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'upcoming' && (
          <div className="space-y-3">
            {maintenanceSchedule.upcoming.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg p-4 border-l-4 border-blue-500 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Wrench size={18} className="text-blue-600" />
                      <span className="text-sm">{item.type}</span>
                    </div>
                    <p className="text-xs text-gray-500">{item.vehicleId} - {item.vehicleName}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.priority === 'high' 
                      ? 'bg-red-100 text-red-700'
                      : item.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {item.priority}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <Calendar size={12} />
                      <span>Scheduled</span>
                    </div>
                    <p className="text-sm">{item.scheduledDate}</p>
                    <p className="text-xs text-gray-500">In {item.daysUntil} days</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                      <Truck size={12} />
                      <span>Odometer</span>
                    </div>
                    <p className="text-sm">{item.nextServiceOdometer}</p>
                    <p className="text-xs text-gray-500">{item.kmUntil} km to go</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <DollarSign size={12} />
                    <span>Est. {item.estimatedCost}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <Wrench size={12} />
                    <span>{item.assignedTo}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'overdue' && (
          <div className="space-y-3">
            {maintenanceSchedule.overdue.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg p-4 border-l-4 border-red-500 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <AlertTriangle size={18} className="text-red-600" />
                      <span className="text-sm">{item.type}</span>
                    </div>
                    <p className="text-xs text-gray-500">{item.vehicleId} - {item.vehicleName}</p>
                  </div>
                  <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                    OVERDUE
                  </span>
                </div>

                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-3">
                  <p className="text-sm text-red-900 mb-1">
                    ⚠️ {item.daysOverdue} days overdue • {item.kmOverdue} km past due
                  </p>
                  <p className="text-xs text-red-700">
                    Was scheduled for {item.scheduledDate}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <DollarSign size={12} />
                    <span>Est. {item.estimatedCost}</span>
                  </div>
                  <button className="text-xs bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700">
                    Schedule Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'completed' && (
          <div className="space-y-3">
            {maintenanceSchedule.completed.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg p-4 border-l-4 border-green-500 shadow-sm"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle size={18} className="text-green-600" />
                      <span className="text-sm">{item.type}</span>
                    </div>
                    <p className="text-xs text-gray-500">{item.vehicleId} - {item.vehicleName}</p>
                  </div>
                  <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                    Completed
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Completed On</p>
                    <p className="text-sm">{item.completedDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Odometer</p>
                    <p className="text-sm">{item.odometer}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-2 mb-3">
                  <p className="text-xs text-gray-600">{item.notes}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <User size={12} />
                    <span>{item.technician}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign size={12} />
                    <span>{item.actualCost}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wrench size={12} />
                    <span>{item.workshop}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
