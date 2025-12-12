import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { VehicleList } from './components/VehicleList';
import { VehicleDetails } from './components/VehicleDetails';
import { DriverList } from './components/DriverList';
import { MapView } from './components/MapView';
import { Reports } from './components/Reports';
import { Notifications } from './components/Notifications';
import { VehicleRegistration } from './components/VehicleRegistration';
import { VehicleCostEntry } from './components/VehicleCostEntry';
import { Settings } from './components/Settings';
import { TripManagement } from './components/TripManagement';
import { MaintenanceScheduler } from './components/MaintenanceScheduler';
import { CostCategoryPL } from './components/CostCategoryPL';
import { VehicleCostDetails } from './components/VehicleCostDetails';

type Screen = 'dashboard' | 'vehicles' | 'vehicle-details' | 'drivers' | 'map' | 'reports' | 'notifications' | 'vehicle-registration' | 'vehicle-cost-entry' | 'settings' | 'trips' | 'maintenance' | 'cost-category-pl' | string;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('dashboard');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);

  const navigateToVehicleDetails = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setCurrentScreen('vehicle-details');
  };

  const navigateToCostEntry = (vehicleId?: string) => {
    setSelectedVehicleId(vehicleId || null);
    setCurrentScreen('vehicle-cost-entry');
  };

  const navigateToTripDetails = (tripId: string) => {
    setSelectedTripId(tripId);
    // Could add a trip details screen in future
  };

  const navigateBack = () => {
    setCurrentScreen('dashboard');
    setSelectedVehicleId(null);
    setSelectedTripId(null);
  };

  const navigateBackToReports = () => {
    setCurrentScreen('reports');
    setSelectedVehicleId(null);
  };

  const renderScreen = () => {
    // Check if it's a vehicle cost details screen
    if (currentScreen.startsWith('vehicle-cost-details-')) {
      const vehicleId = currentScreen.replace('vehicle-cost-details-', '');
      return <VehicleCostDetails onBack={navigateBackToReports} vehicleId={vehicleId} />;
    }

    switch (currentScreen) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentScreen} onViewVehicle={navigateToVehicleDetails} />;
      case 'vehicles':
        return <VehicleList onBack={navigateBack} onSelectVehicle={navigateToVehicleDetails} />;
      case 'vehicle-details':
        return <VehicleDetails vehicleId={selectedVehicleId} onBack={navigateBack} />;
      case 'drivers':
        return <DriverList onBack={navigateBack} />;
      case 'map':
        return <MapView onBack={navigateBack} onSelectVehicle={navigateToVehicleDetails} />;
      case 'reports':
        return <Reports onBack={navigateBack} onNavigate={setCurrentScreen} />;
      case 'notifications':
        return <Notifications onBack={navigateBack} />;
      case 'vehicle-registration':
        return <VehicleRegistration onBack={navigateBack} />;
      case 'vehicle-cost-entry':
        return <VehicleCostEntry onBack={navigateBack} vehicleId={selectedVehicleId} />;
      case 'settings':
        return <Settings onBack={navigateBack} />;
      case 'trips':
        return <TripManagement onBack={navigateBack} onViewTrip={navigateToTripDetails} />;
      case 'maintenance':
        return <MaintenanceScheduler onBack={navigateBack} />;
      case 'cost-category-pl':
        return <CostCategoryPL onBack={navigateBack} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} onViewVehicle={navigateToVehicleDetails} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
        {renderScreen()}
      </div>
    </div>
  );
}