import React, { useState } from 'react';
import { X, MapPin } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const LocationModal: React.FC = () => {
  const { showLocationModal, setShowLocationModal, setUserLocation } = useApp();
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  if (!showLocationModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city && pincode) {
      setUserLocation({ city, pincode });
      setShowLocationModal(false);
      setCity('');
      setPincode('');
    }
  };

  const popularCities = [
    'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata',
    'Pune', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur'
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 animate-scale-in">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center space-x-2">
            <MapPin className="w-6 h-6 text-accent" />
            <h2 className="text-xl font-bold text-text">Select Location</h2>
          </div>
          <button
            onClick={() => setShowLocationModal(false)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <p className="text-gray-600 mb-6">
          Select your location to get accurate pricing and dealer information.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Enter your city"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pincode
            </label>
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
              placeholder="Enter pincode"
              maxLength={6}
              pattern="[0-9]{6}"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-accent text-text font-semibold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors"
          >
            Confirm Location
          </button>
        </form>

        <div className="mt-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Popular Cities</p>
          <div className="grid grid-cols-3 gap-2">
            {popularCities.map((popularCity) => (
              <button
                key={popularCity}
                onClick={() => setCity(popularCity)}
                className="text-sm text-accent hover:bg-accent/10 px-3 py-1 rounded-lg transition-colors text-center"
              >
                {popularCity}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationModal;