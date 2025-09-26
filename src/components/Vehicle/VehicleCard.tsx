import React from 'react';
import { Heart, GitCompare, Star, Zap, Gauge, Battery } from 'lucide-react';
import { Vehicle } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useApp } from '../../contexts/AppContext';

interface VehicleCardProps {
  vehicle: Vehicle;
  onClick: () => void;
  showCompare?: boolean;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ 
  vehicle, 
  onClick, 
  showCompare = true 
}) => {
  const { user, toggleBookmark, isBookmarked } = useAuth();
  const { addToCompare, isInCompare } = useApp();

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (user) {
      toggleBookmark(vehicle.id);
    }
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCompare(vehicle);
  };

  const formatPrice = (price: number) => {
    if (price >= 100000) {
      return `₹${(price / 100000).toFixed(1)}L`;
    }
    return `₹${price.toLocaleString()}`;
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group animate-fade-in"
    >
      <div className="relative">
        <img
          src={vehicle.image}
          alt={vehicle.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex space-x-2">
          {user && (
            <button
              onClick={handleBookmark}
              className={`p-2 rounded-full transition-all ${
                isBookmarked(vehicle.id)
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-600'
              }`}
            >
              <Heart 
                className={`w-4 h-4 ${isBookmarked(vehicle.id) ? 'fill-current' : ''}`} 
              />
            </button>
          )}
          
          {showCompare && (
            <button
              onClick={handleCompare}
              disabled={isInCompare(vehicle.id)}
              className={`p-2 rounded-full transition-all ${
                isInCompare(vehicle.id)
                  ? 'bg-accent text-text cursor-not-allowed'
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-accent'
              }`}
            >
              <GitCompare className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Discount Badge */}
        {vehicle.discountedPrice && (
          <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            Save ₹{(vehicle.price - vehicle.discountedPrice).toLocaleString()}
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-base sm:text-lg text-text group-hover:text-accent transition-colors line-clamp-2">
              {vehicle.brand} {vehicle.name}
            </h3>
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600">{vehicle.rating}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="space-y-1">
            {vehicle.discountedPrice ? (
              <div>
                <span className="text-xl font-bold text-accent">
                  {formatPrice(vehicle.discountedPrice)}
                </span>
                <span className="text-sm text-gray-500 line-through ml-2">
                  {formatPrice(vehicle.price)}
                </span>
              </div>
            ) : (
              <span className="text-xl font-bold text-text">
                {formatPrice(vehicle.price)}
              </span>
            )}
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="flex items-center space-x-1 text-gray-600">
            <Zap className="w-3 h-3 text-green-500" />
            <span className="truncate">{vehicle.range}km</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Gauge className="w-3 h-3 text-blue-500" />
            <span className="truncate">{vehicle.topSpeed}kmph</span>
          </div>
          <div className="flex items-center space-x-1 text-gray-600">
            <Battery className="w-3 h-3 text-orange-500" />
            <span className="truncate">{vehicle.chargingTime}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;