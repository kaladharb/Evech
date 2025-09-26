import { useState, useEffect, useMemo } from 'react';
import { Vehicle, FilterOptions } from '../types';
import { mockVehicles } from '../data/mockData';

export const useVehicles = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setVehicles(mockVehicles);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const filterVehicles = useMemo(() => {
    return (filters: FilterOptions, searchQuery: string = '') => {
      let filtered = vehicles;

      // Search query filter
      if (searchQuery) {
        filtered = filtered.filter(vehicle =>
          vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          vehicle.brand.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Brand filter
      if (filters.brands.length > 0) {
        filtered = filtered.filter(vehicle => filters.brands.includes(vehicle.brand));
      }

      // Price range filter
      const [minPrice, maxPrice] = filters.priceRange;
      filtered = filtered.filter(vehicle => 
        vehicle.price >= minPrice && vehicle.price <= maxPrice
      );

      // Range filter
      const [minRange, maxRange] = filters.rangeFilter;
      filtered = filtered.filter(vehicle =>
        vehicle.range >= minRange && vehicle.range <= maxRange
      );

      // Top speed filter
      const [minSpeed, maxSpeed] = filters.topSpeedFilter;
      filtered = filtered.filter(vehicle =>
        vehicle.topSpeed >= minSpeed && vehicle.topSpeed <= maxSpeed
      );

      // Sort
      switch (filters.sortBy) {
        case 'price':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'range':
          filtered.sort((a, b) => b.range - a.range);
          break;
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        default:
          // popularity - keep current order
          break;
      }

      return filtered;
    };
  }, [vehicles]);

  const getVehicleById = (id: string) => {
    return vehicles.find(vehicle => vehicle.id === id);
  };

  const getPopularVehicles = (limit: number = 6) => {
    return vehicles
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);
  };

  const getLatestVehicles = (limit: number = 6) => {
    return vehicles.slice(0, limit);
  };

  return {
    vehicles,
    loading,
    filterVehicles,
    getVehicleById,
    getPopularVehicles,
    getLatestVehicles
  };
};