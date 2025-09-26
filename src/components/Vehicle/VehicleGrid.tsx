import React from 'react';
import { Vehicle } from '../../types';
import VehicleCard from './VehicleCard';

interface VehicleGridProps {
  vehicles: Vehicle[];
  onVehicleClick: (vehicleId: string) => void;
  loading?: boolean;
  emptyMessage?: string;
  showCompare?: boolean;
}

const VehicleGrid: React.FC<VehicleGridProps> = ({
  vehicles,
  onVehicleClick,
  loading = false,
  emptyMessage = "No vehicles found matching your criteria.",
  showCompare = true
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-lg overflow-hidden animate-pulse">
            <div className="h-48 bg-gray-300" />
            <div className="p-4 space-y-3">
              <div className="h-4 bg-gray-300 rounded w-3/4" />
              <div className="h-4 bg-gray-300 rounded w-1/2" />
              <div className="h-6 bg-gray-300 rounded w-1/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (vehicles.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.467-.881-6.08-2.33m0 0l-.431.431A2.002 2.002 0 013.5 13.5h-.25c-.966 0-1.75-.784-1.75-1.75V8.5c0-.966.784-1.75 1.75-1.75H5.3l1.296-1.296c.63-.63 1.677-.296 1.677.671v1.875L9.5 9.25h5l1.227-1.25v-1.875c0-.967 1.047-1.301 1.677-.671L18.7 6.75h1.55c.966 0 1.75.784 1.75 1.75v3.25c0 .966-.784 1.75-1.75 1.75H19.5a2.002 2.002 0 01-1.969-.438z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Vehicles Found</h3>
        <p className="text-gray-500 max-w-md mx-auto">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {vehicles.map((vehicle) => (
        <VehicleCard
          key={vehicle.id}
          vehicle={vehicle}
          onClick={() => onVehicleClick(vehicle.id)}
          showCompare={showCompare}
        />
      ))}
    </div>
  );
};

export default VehicleGrid;