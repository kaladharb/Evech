import React from 'react';
import { X, Plus, Zap, Gauge, Battery, Clock, Weight, Star, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useVehicles } from '../hooks/useVehicles';
import VehicleCard from '../components/Vehicle/VehicleCard';

interface ComparePageProps {
  onNavigate: (page: string, params?: any) => void;
}

const ComparePage: React.FC<ComparePageProps> = ({ onNavigate }) => {
  const { compareVehicles, removeFromCompare, clearCompare } = useApp();
  const { getPopularVehicles } = useVehicles();

  const suggestedVehicles = getPopularVehicles(4);

  if (compareVehicles.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6">
            <Gauge className="w-12 h-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-4">No Vehicles to Compare</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Add vehicles to your comparison to see detailed side-by-side analysis of specifications, features, and pricing.
          </p>
          <button
            onClick={() => onNavigate('vehicles')}
            className="bg-accent text-text font-semibold px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors inline-flex items-center space-x-2"
          >
            <span>Browse Vehicles</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Suggested Vehicles */}
        <div>
          <h3 className="text-xl font-bold text-text mb-6">Popular Vehicles to Compare</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggestedVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onClick={() => onNavigate('vehicle-detail', { id: vehicle.id })}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  const comparisonRows = [
    { 
      label: 'Price', 
      getValue: (vehicle: any) => formatPrice(vehicle.discountedPrice || vehicle.price),
      icon: null
    },
    { 
      label: 'Range', 
      getValue: (vehicle: any) => `${vehicle.range} km`,
      icon: Zap
    },
    { 
      label: 'Top Speed', 
      getValue: (vehicle: any) => `${vehicle.topSpeed} kmph`,
      icon: Gauge
    },
    { 
      label: 'Battery', 
      getValue: (vehicle: any) => vehicle.battery,
      icon: Battery
    },
    { 
      label: 'Charging Time', 
      getValue: (vehicle: any) => vehicle.chargingTime,
      icon: Clock
    },
    { 
      label: 'Weight', 
      getValue: (vehicle: any) => vehicle.specifications.weight,
      icon: Weight
    },
    { 
      label: 'Motor', 
      getValue: (vehicle: any) => vehicle.specifications.motor,
      icon: null
    },
    { 
      label: 'Rating', 
      getValue: (vehicle: any) => (
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
          <span>{vehicle.rating}</span>
        </div>
      ),
      icon: null
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Vehicle Comparison</h1>
          <p className="text-gray-600">
            Compare {compareVehicles.length} vehicles side by side
          </p>
        </div>
        <button
          onClick={clearCompare}
          className="text-red-600 hover:text-red-700 font-medium"
        >
          Clear All
        </button>
      </div>

      {/* Comparison Table */}
      <div className="bg-white border rounded-lg overflow-hidden mb-8">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2 sm:p-4 font-medium text-gray-600 bg-gray-50 w-32 sm:w-48 text-sm">
                  Specification
                </th>
                {compareVehicles.map((vehicle, index) => (
                  <th key={vehicle.id} className="p-2 sm:p-4 bg-gray-50 relative min-w-[160px] sm:min-w-[200px]">
                    <button
                      onClick={() => removeFromCompare(vehicle.id)}
                      className="absolute top-1 right-1 sm:top-2 sm:right-2 text-gray-400 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="space-y-2">
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.brand} ${vehicle.name}`}
                        className="w-16 h-12 sm:w-20 sm:h-16 object-cover rounded-lg mx-auto"
                      />
                      <div className="text-center">
                        <div className="font-semibold text-text text-xs sm:text-sm">
                          {vehicle.brand} {vehicle.name}
                        </div>
                        <div className="text-xs sm:text-sm text-accent font-bold">
                          {formatPrice(vehicle.discountedPrice || vehicle.price)}
                        </div>
                      </div>
                    </div>
                  </th>
                ))}
                {/* Add more vehicles slots */}
                {compareVehicles.length < 4 && (
                  <th className="p-2 sm:p-4 bg-gray-50 min-w-[160px] sm:min-w-[200px]">
                    <button
                      onClick={() => onNavigate('vehicles')}
                      className="w-full h-16 sm:h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:border-accent hover:text-accent transition-colors"
                    >
                      <Plus className="w-4 h-4 sm:w-6 sm:h-6 mb-1" />
                      <span className="text-sm">Add Vehicle</span>
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {comparisonRows.map((row, rowIndex) => (
                <tr key={row.label} className={rowIndex % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="p-2 sm:p-4 font-medium text-gray-700 flex items-center space-x-2 text-sm">
                    {row.icon && <row.icon className="w-4 h-4 text-gray-500" />}
                    <span>{row.label}</span>
                  </td>
                  {compareVehicles.map((vehicle) => (
                    <td key={vehicle.id} className="p-2 sm:p-4 text-center">
                      <div className="font-medium text-text text-xs sm:text-sm">
                        {typeof row.getValue(vehicle) === 'string' ? (
                          row.getValue(vehicle)
                        ) : (
                          row.getValue(vehicle)
                        )}
                      </div>
                    </td>
                  ))}
                  {compareVehicles.length < 4 && (
                    <td className="p-2 sm:p-4 text-center text-gray-400 text-sm">-</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
        {compareVehicles.map((vehicle) => (
          <button
            key={vehicle.id}
            onClick={() => onNavigate('vehicle-detail', { id: vehicle.id })}
            className="bg-accent text-text font-semibold px-3 sm:px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors text-sm"
          >
            <span className="hidden sm:inline">View {vehicle.brand} {vehicle.name}</span>
            <span className="sm:hidden">{vehicle.brand}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ComparePage;