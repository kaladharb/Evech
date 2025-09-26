import React, { useState, useEffect } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/Common/SearchBar';
import VehicleGrid from '../components/Vehicle/VehicleGrid';
import { useVehicles } from '../hooks/useVehicles';
import { FilterOptions, Vehicle } from '../types';

interface VehiclesPageProps {
  onNavigate: (page: string, params?: any) => void;
  searchQuery?: string;
  filters?: FilterOptions;
}

const VehiclesPage: React.FC<VehiclesPageProps> = ({ 
  onNavigate, 
  searchQuery: initialSearchQuery = '',
  filters: initialFilters
}) => {
  const { filterVehicles, loading } = useVehicles();
  
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [filters, setFilters] = useState<FilterOptions>(initialFilters || {
    brands: [],
    priceRange: [0, 300000],
    rangeFilter: [0, 200],
    topSpeedFilter: [0, 150],
    sortBy: 'popularity'
  });
  
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const results = filterVehicles(filters, searchQuery);
    setFilteredVehicles(results);
  }, [filters, searchQuery, filterVehicles]);

  const handleSearch = () => {
    const results = filterVehicles(filters, searchQuery);
    setFilteredVehicles(results);
  };

  const activeFiltersCount = 
    filters.brands.length + 
    (filters.priceRange[0] > 0 || filters.priceRange[1] < 300000 ? 1 : 0) +
    (filters.rangeFilter[0] > 0 || filters.rangeFilter[1] < 200 ? 1 : 0) +
    (filters.topSpeedFilter[0] > 0 || filters.topSpeedFilter[1] < 150 ? 1 : 0) +
    (filters.sortBy !== 'popularity' ? 1 : 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Electric Vehicles</h1>
        <p className="text-gray-600">
          Discover and compare electric scooters and bikes available in India
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <SlidersHorizontal className="w-5 h-5" />
            <span>Filters</span>
            {activeFiltersCount > 0 && (
              <span className="bg-accent text-text text-xs rounded-full px-2 py-1">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>

        <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            onSearch={handleSearch}
          />
        </div>
      </div>

      {/* Results */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-gray-600">
            {loading ? 'Loading...' : `${filteredVehicles.length} vehicles found`}
          </p>
        </div>
      </div>

      {/* Vehicle Grid */}
      <VehicleGrid
        vehicles={filteredVehicles}
        onVehicleClick={(id) => onNavigate('vehicle-detail', { id })}
        loading={loading}
        emptyMessage="Try adjusting your filters to see more results."
      />
    </div>
  );
};

export default VehiclesPage;