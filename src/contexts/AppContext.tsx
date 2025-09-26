import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Vehicle } from '../types';

interface AppContextType {
  compareVehicles: Vehicle[];
  addToCompare: (vehicle: Vehicle) => void;
  removeFromCompare: (vehicleId: string) => void;
  clearCompare: () => void;
  isInCompare: (vehicleId: string) => boolean;
  showLocationModal: boolean;
  setShowLocationModal: (show: boolean) => void;
  userLocation: {
    city: string;
    pincode: string;
  } | null;
  setUserLocation: (location: { city: string; pincode: string }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [compareVehicles, setCompareVehicles] = useState<Vehicle[]>([]);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [userLocation, setUserLocation] = useState<{ city: string; pincode: string } | null>(null);

  const addToCompare = (vehicle: Vehicle) => {
    if (compareVehicles.length < 4 && !isInCompare(vehicle.id)) {
      setCompareVehicles([...compareVehicles, vehicle]);
    }
  };

  const removeFromCompare = (vehicleId: string) => {
    setCompareVehicles(compareVehicles.filter(v => v.id !== vehicleId));
  };

  const clearCompare = () => {
    setCompareVehicles([]);
  };

  const isInCompare = (vehicleId: string) => {
    return compareVehicles.some(v => v.id === vehicleId);
  };

  return (
    <AppContext.Provider value={{
      compareVehicles,
      addToCompare,
      removeFromCompare,
      clearCompare,
      isInCompare,
      showLocationModal,
      setShowLocationModal,
      userLocation,
      setUserLocation
    }}>
      {children}
    </AppContext.Provider>
  );
};