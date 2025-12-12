import { ArrowLeft, AlertTriangle, CheckCircle, Info, Bell, Clock } from 'lucide-react';

interface NotificationsProps {
  onBack: () => void;
}

export function Notifications({ onBack }: NotificationsProps) {
  const notifications = [
    { 
      id: '1', 
      type: 'critical', 
      title: 'Engine Alert - VH-023', 
      message: 'Critical engine temperature detected. Immediate attention required.', 
      time: '5 min ago',
      read: false
    },
    { 
      id: '2', 
      type: 'warning', 
      title: 'Maintenance Due - VH-001', 
      message: 'Scheduled maintenance due in 2 days. Please schedule service appointment.', 
      time: '2 hours ago',
      read: false
    },
    { 
      id: '3', 
      type: 'info', 
      title: 'Low Fuel - VH-015', 
      message: 'Fuel level below 25%. Consider refueling soon.', 
      time: '4 hours ago',
      read: false
    },
    { 
      id: '4', 
      type: 'success', 
      title: 'Trip Completed - VH-002', 
      message: 'Sarah Johnson completed delivery to Northside Mall successfully.', 
      time: '5 hours ago',
      read: true
    },
    { 
      id: '5', 
      type: 'warning', 
      title: 'Speed Alert - VH-007', 
      message: 'Vehicle exceeded speed limit on Highway 101.', 
      time: '6 hours ago',
      read: true
    },
    { 
      id: '6', 
      type: 'info', 
      title: 'Route Updated - VH-004', 
      message: 'New route assigned to Emily Brown for optimal delivery.', 
      time: '8 hours ago',
      read: true
    },
    { 
      id: '7', 
      type: 'success', 
      title: 'Maintenance Complete - VH-012', 
      message: 'Oil change and tire rotation completed successfully.', 
      time: '1 day ago',
      read: true
    },
    { 
      id: '8', 
      type: 'info', 
      title: 'Driver Shift Started - VH-003', 
      message: 'Mike Davis started shift at 08:00 AM.', 
      time: '1 day ago',
      read: true
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'critical':
      case 'warning':
        return AlertTriangle;
      case 'success':
        return CheckCircle;
      default:
        return Info;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'critical':
        return { bg: 'bg-red-100', text: 'text-red-600' };
      case 'warning':
        return { bg: 'bg-yellow-100', text: 'text-yellow-600' };
      case 'success':
        return { bg: 'bg-green-100', text: 'text-green-600' };
      default:
        return { bg: 'bg-blue-100', text: 'text-blue-600' };
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-blue-700 rounded-lg">
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-xl">Notifications</h1>
              <p className="text-blue-100 text-sm">{unreadCount} unread notifications</p>
            </div>
          </div>
          <button className="p-2 hover:bg-blue-700 rounded-lg">
            <Bell size={24} />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 bg-white/20 text-white rounded-lg py-2 text-sm hover:bg-white/30">
            Mark all as read
          </button>
          <button className="flex-1 bg-white/20 text-white rounded-lg py-2 text-sm hover:bg-white/30">
            Clear all
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex gap-2 overflow-x-auto">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-full whitespace-nowrap text-sm">
          All
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full whitespace-nowrap text-sm hover:bg-gray-200">
          Critical
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full whitespace-nowrap text-sm hover:bg-gray-200">
          Warnings
        </button>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full whitespace-nowrap text-sm hover:bg-gray-200">
          Info
        </button>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="divide-y divide-gray-200">
          {notifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const colors = getColor(notification.type);

            return (
              <div
                key={notification.id}
                className={`p-4 cursor-pointer hover:bg-gray-50 ${
                  !notification.read ? 'bg-blue-50' : 'bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${colors.bg} flex-shrink-0`}>
                    <Icon size={20} className={colors.text} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <p className={`text-sm ${!notification.read ? '' : 'text-gray-900'}`}>
                        {notification.title}
                      </p>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 ml-2"></div>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Clock size={12} />
                      <span>{notification.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
