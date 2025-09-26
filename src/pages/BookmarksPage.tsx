import React from 'react';
import { Heart, ArrowLeft } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useVehicles } from '../hooks/useVehicles';
import VehicleGrid from '../components/Vehicle/VehicleGrid';

interface BookmarksPageProps {
  onNavigate: (page: string, params?: any) => void;
}

const BookmarksPage: React.FC<BookmarksPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { vehicles } = useVehicles();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <Heart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-text mb-4">Please Sign In</h2>
          <p className="text-gray-600 mb-8">
            Sign in to view your saved vehicles.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-accent text-text font-semibold px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const bookmarkedVehicles = vehicles.filter(vehicle => 
    user.bookmarkedVehicles.includes(vehicle.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-8">
        <button
          onClick={() => onNavigate('profile')}
          className="text-gray-600 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-text mb-2 flex items-center space-x-2">
            <Heart className="w-8 h-8 text-red-500 fill-current" />
            <span>Saved Vehicles</span>
          </h1>
          <p className="text-gray-600">
            {bookmarkedVehicles.length} vehicle{bookmarkedVehicles.length !== 1 ? 's' : ''} in your wishlist
          </p>
        </div>
      </div>

      {bookmarkedVehicles.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-text mb-4">No Saved Vehicles</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start exploring and save your favorite electric vehicles to easily compare and revisit them later.
          </p>
          <button
            onClick={() => onNavigate('vehicles')}
            className="bg-accent text-text font-semibold px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors"
          >
            Browse Vehicles
          </button>
        </div>
      ) : (
        <>
          <VehicleGrid
            vehicles={bookmarkedVehicles}
            onVehicleClick={(id) => onNavigate('vehicle-detail', { id })}
            showCompare={true}
          />

          {/* Quick Actions */}
          <div className="mt-12 bg-gray-50 rounded-lg p-8 text-center">
            <h3 className="text-xl font-bold text-text mb-4">Ready to Make a Decision?</h3>
            <p className="text-gray-600 mb-6">
              Compare your saved vehicles or continue exploring more options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('compare')}
                className="bg-accent text-text font-semibold px-6 py-3 rounded-lg hover:bg-accent/90 transition-colors"
              >
                Compare Selected
              </button>
              <button
                onClick={() => onNavigate('vehicles')}
                className="border border-accent text-accent font-semibold px-6 py-3 rounded-lg hover:bg-accent hover:text-text transition-colors"
              >
                Browse More
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BookmarksPage;