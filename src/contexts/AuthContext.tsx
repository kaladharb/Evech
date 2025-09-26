import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateLocation: (city: string, pincode: string) => void;
  toggleBookmark: (vehicleId: string) => void;
  isBookmarked: (vehicleId: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      email,
      name: 'John Doe',
      bookmarkedVehicles: []
    };
    
    setUser(mockUser);
  };

  const register = async (email: string, password: string, name: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: '1',
      email,
      name,
      bookmarkedVehicles: []
    };
    
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateLocation = (city: string, pincode: string) => {
    if (user) {
      setUser({
        ...user,
        location: { city, pincode }
      });
    }
  };

  const toggleBookmark = (vehicleId: string) => {
    if (user) {
      const isCurrentlyBookmarked = user.bookmarkedVehicles.includes(vehicleId);
      const updatedBookmarks = isCurrentlyBookmarked
        ? user.bookmarkedVehicles.filter(id => id !== vehicleId)
        : [...user.bookmarkedVehicles, vehicleId];

      setUser({
        ...user,
        bookmarkedVehicles: updatedBookmarks
      });
    }
  };

  const isBookmarked = (vehicleId: string) => {
    return user?.bookmarkedVehicles.includes(vehicleId) || false;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      register,
      logout,
      updateLocation,
      toggleBookmark,
      isBookmarked
    }}>
      {children}
    </AuthContext.Provider>
  );
};