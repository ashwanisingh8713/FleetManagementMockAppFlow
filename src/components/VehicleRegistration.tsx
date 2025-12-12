import { ArrowLeft, Save, Truck, User, FileText, Gauge } from 'lucide-react';
import { useState } from 'react';

interface VehicleRegistrationProps {
  onBack: () => void;
  onSuccess?: () => void;
}

interface VehicleBasicData {
  vehicleId: string;
  vehicleType: string;
  model: string;
  manufacturer: string;
  year: string;
  licensePlate: string;
  registrationNumber: string;
  registrationDate: string;
  color: string;
  engineNumber: string;
  chassisNumber: string;
  capacity: string;
  fuelType: string;
  purchasePrice: string;
  purchaseDate: string;
  ownerName: string;
  ownerContact: string;
  assignedDriver: string;
  driverContact: string;
  driverLicenseNumber: string;
}

export function VehicleRegistration({ onBack, onSuccess }: VehicleRegistrationProps) {
  const [formData, setFormData] = useState<VehicleBasicData>({
    vehicleId: '',
    vehicleType: '',
    model: '',
    manufacturer: '',
    year: '',
    licensePlate: '',
    registrationNumber: '',
    registrationDate: '',
    color: '',
    engineNumber: '',
    chassisNumber: '',
    capacity: '',
    fuelType: 'Diesel',
    purchasePrice: '',
    purchaseDate: '',
    ownerName: '',
    ownerContact: '',
    assignedDriver: '',
    driverContact: '',
    driverLicenseNumber: '',
  });

  const handleInputChange = (field: keyof VehicleBasicData, value: string) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.vehicleId || !formData.vehicleType || !formData.licensePlate) {
      alert('Please fill in all required fields (Vehicle ID, Type, License Plate)');
      return;
    }

    // In real app, save to database
    console.log('Saving vehicle:', formData);
    
    // Show success message
    alert('Vehicle registered successfully!');
    
    if (onSuccess) {
      onSuccess();
    } else {
      onBack();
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
            <h1 className="text-xl">Vehicle Registration</h1>
            <p className="text-blue-100 text-sm">Register a new vehicle</p>
          </div>
          <button 
            onClick={handleSave}
            className="p-2 bg-green-500 hover:bg-green-600 rounded-lg flex items-center gap-2"
          >
            <Save size={20} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Registration Details */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <h2 className="mb-4">Registration Details</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">License Plate Number *</label>
              <input
                type="text"
                value={formData.licensePlate}
                onChange={(e) => handleInputChange('licensePlate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="ABC-1234"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Registration Number</label>
              <input
                type="text"
                value={formData.registrationNumber}
                onChange={(e) => handleInputChange('registrationNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="REG-2022-12345"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Registration Date</label>
              <input
                type="date"
                value={formData.registrationDate}
                onChange={(e) => handleInputChange('registrationDate', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Engine Number</label>
              <input
                type="text"
                value={formData.engineNumber}
                onChange={(e) => handleInputChange('engineNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="FT22-8976543"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Chassis Number</label>
              <input
                type="text"
                value={formData.chassisNumber}
                onChange={(e) => handleInputChange('chassisNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="WFOFT22X45G123456"
              />
            </div>
          </div>
        </div>

        {/* Vehicle Identification */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Truck size={20} className="text-blue-600" />
            <h2>Vehicle Identification</h2>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Vehicle ID *</label>
              <input
                type="text"
                value={formData.vehicleId}
                onChange={(e) => handleInputChange('vehicleId', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g., VH-001"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Vehicle Type *</label>
                <select
                  value={formData.vehicleType}
                  onChange={(e) => handleInputChange('vehicleType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="">Select Type</option>
                  <option value="Delivery Van">Delivery Van</option>
                  <option value="Truck">Truck</option>
                  <option value="SUV">SUV</option>
                  <option value="Pickup">Pickup</option>
                  <option value="Mini Truck">Mini Truck</option>
                  <option value="Tempo">Tempo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Manufacturer</label>
                <input
                  type="text"
                  value={formData.manufacturer}
                  onChange={(e) => handleInputChange('manufacturer', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g., Ford"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Model</label>
                <input
                  type="text"
                  value={formData.model}
                  onChange={(e) => handleInputChange('model', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="e.g., Transit"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Year</label>
                <input
                  type="text"
                  value={formData.year}
                  onChange={(e) => handleInputChange('year', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="2022"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Color</label>
              <input
                type="text"
                value={formData.color}
                onChange={(e) => handleInputChange('color', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="White"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Capacity</label>
                <input
                  type="text"
                  value={formData.capacity}
                  onChange={(e) => handleInputChange('capacity', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="3.5 tons"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Fuel Type</label>
                <select
                  value={formData.fuelType}
                  onChange={(e) => handleInputChange('fuelType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                >
                  <option value="Diesel">Diesel</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Purchase Information */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <h2 className="mb-4">Purchase Information</h2>
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Purchase Price ($)</label>
                <input
                  type="number"
                  value={formData.purchasePrice}
                  onChange={(e) => handleInputChange('purchasePrice', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="45000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Purchase Date</label>
                <input
                  type="date"
                  value={formData.purchaseDate}
                  onChange={(e) => handleInputChange('purchaseDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Owner Information */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <h2 className="mb-4">Owner Information</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Owner Name</label>
              <input
                type="text"
                value={formData.ownerName}
                onChange={(e) => handleInputChange('ownerName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Owner Contact</label>
              <input
                type="tel"
                value={formData.ownerContact}
                onChange={(e) => handleInputChange('ownerContact', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>
        </div>

        {/* Driver Assignment */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <User size={20} className="text-blue-600" />
            <h2>Driver Assignment</h2>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Assigned Driver</label>
              <select
                value={formData.assignedDriver}
                onChange={(e) => handleInputChange('assignedDriver', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="">Select Driver</option>
                <option value="John Smith">John Smith</option>
                <option value="Mike Johnson">Mike Johnson</option>
                <option value="Sarah Williams">Sarah Williams</option>
                <option value="David Brown">David Brown</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Driver Contact</label>
              <input
                type="tel"
                value={formData.driverContact}
                onChange={(e) => handleInputChange('driverContact', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="+1 234 567 8900"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Driver License Number</label>
              <input
                type="text"
                value={formData.driverLicenseNumber}
                onChange={(e) => handleInputChange('driverLicenseNumber', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="DL1234567"
              />
            </div>
          </div>
        </div>

        {/* Insurance & Documents */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <FileText size={20} className="text-blue-600" />
            <h2>Insurance & Documents</h2>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Insurance Company</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="e.g., State Farm Insurance"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Insurance Policy Number</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="POL-123456789"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Insurance Start Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Insurance Expiry Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Annual Insurance Premium ($)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="1200"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Tax/Registration Expiry</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Permit/License Expiry</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>
          </div>
        </div>

        {/* Technical Specifications */}
        <div className="bg-white rounded-lg p-4 mb-4 border border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Gauge size={20} className="text-blue-600" />
            <h2>Technical Specifications</h2>
          </div>
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Current Odometer Reading (km)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="45000"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">GPS Device ID</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="GPS-12345"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-gray-700 mb-1">Tire Brand</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="Michelin"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-1">Tire Size</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  placeholder="215/65R16"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Last Tire Change Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Battery Type</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="12V 70Ah"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Last Battery Change Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Average Fuel Efficiency (km/L)</label>
              <input
                type="number"
                step="0.1"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="12.5"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Tank Capacity (liters)</label>
              <input
                type="number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                placeholder="60"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full bg-blue-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 hover:bg-blue-700"
        >
          <Save size={20} />
          Register Vehicle
        </button>
      </div>
    </div>
  );
}