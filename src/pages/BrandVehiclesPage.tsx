import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Star } from 'lucide-react';
import { useBrands } from '../hooks/useBrands';
import { useVehicles } from '../hooks/useVehicles';
import VehicleGrid from '../components/Vehicle/VehicleGrid';
import SearchBar from '../components/Common/SearchBar';
import { FilterOptions } from '../types';

interface BrandVehiclesPageProps {
  onNavigate: (page: string, params?: any) => void;
  brandId: string;
}

const BrandVehiclesPage: React.FC<BrandVehiclesPageProps> = ({ onNavigate, brandId }) => {
  const { getBrandById } = useBrands();
  const { filterVehicles } = useVehicles();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    brands: [],
    priceRange: [0, 300000],
    rangeFilter: [0, 200],
    topSpeedFilter: [0, 150],
    sortBy: 'popularity'
  });

  const brand = getBrandById(brandId);
  
  if (!brand) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Brand not found</h2>
        <p className="text-gray-600 mt-2">The brand you're looking for doesn't exist.</p>
        <button
          onClick={() => onNavigate('brands')}
          className="mt-4 bg-accent text-text px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors"
        >
          Browse All Brands
        </button>
      </div>
    );
  }

  // Filter vehicles by brand
  const brandVehicles = filterVehicles({
    ...filters,
    brands: [brand.name]
  }, searchQuery);

  const handleSearch = () => {
    // Search is handled automatically by the filterVehicles function
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <button
          onClick={() => onNavigate('brands')}
          className="hover:text-accent transition-colors flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Brands</span>
        </button>
        <span>/</span>
        <span className="text-text font-medium">{brand.name}</span>
      </div>

      {/* Brand Header */}
      <div className="bg-white border rounded-lg p-8 mb-8">
        <div className="flex items-start space-x-6">
          <img
            src={brand.logo}
            alt={brand.name}
            className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
          />
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-text mb-2">{brand.name}</h1>
            <p className="text-gray-600 mb-4">
              Established in {brand.established} • {brand.vehicleCount} electric vehicles available
            </p>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-medium">4.2</span>
                <span className="text-gray-500">Brand Rating</span>
              </div>
              <button
                onClick={() => window.open(brand.website, '_blank')}
                className="inline-flex items-center space-x-2 text-accent hover:underline"
              >
                <span>Visit Official Website</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filters={{ ...filters, brands: [brand.name] }} // Lock brand filter
          onFiltersChange={(newFilters) => setFilters({ ...newFilters, brands: [brand.name] })}
          onSearch={handleSearch}
        />
      </div>

      {/* Results */}
      <div className="mb-6">
        <p className="text-gray-600">
          {brandVehicles.length} vehicle{brandVehicles.length !== 1 ? 's' : ''} from {brand.name}
        </p>
      </div>

      {/* Vehicle Grid */}
      <VehicleGrid
        vehicles={brandVehicles}
        onVehicleClick={(id) => onNavigate('vehicle-detail', { id })}
        emptyMessage={`No ${brand.name} vehicles match your current filters.`}
      />

      {/* Brand Info */}
      {brandVehicles.length > 0 && (
        <div className="mt-16 bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-text mb-4">About {brand.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">{brand.vehicleCount}</div>
              <div className="text-gray-600">Vehicle Models</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {new Date().getFullYear() - parseInt(brand.established)}+
              </div>
              <div className="text-gray-600">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">4.2</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BrandVehiclesPage;