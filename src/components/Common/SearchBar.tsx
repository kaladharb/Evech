import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { FilterOptions } from '../../types';
import { useBrands } from '../../hooks/useBrands';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onSearch: () => void;
  className?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  onSearch,
  className = ''
}) => {
  const [showFilters, setShowFilters] = useState(false);
  const { brands } = useBrands();

  const handlePriceRangeChange = (range: [number, number]) => {
    onFiltersChange({
      ...filters,
      priceRange: range
    });
  };

  const handleRangeFilterChange = (range: [number, number]) => {
    onFiltersChange({
      ...filters,
      rangeFilter: range
    });
  };

  const handleBrandToggle = (brandName: string) => {
    const updatedBrands = filters.brands.includes(brandName)
      ? filters.brands.filter(b => b !== brandName)
      : [...filters.brands, brandName];
    
    onFiltersChange({
      ...filters,
      brands: updatedBrands
    });
  };

  const clearFilters = () => {
    onFiltersChange({
      brands: [],
      priceRange: [0, 300000],
      rangeFilter: [0, 200],
      topSpeedFilter: [0, 150],
      sortBy: 'popularity'
    });
  };

  const hasActiveFilters = filters.brands.length > 0 || 
    filters.priceRange[0] > 0 || filters.priceRange[1] < 300000 ||
    filters.rangeFilter[0] > 0 || filters.rangeFilter[1] < 200 ||
    filters.topSpeedFilter[0] > 0 || filters.topSpeedFilter[1] < 150 ||
    filters.sortBy !== 'popularity';

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Input */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search vehicles or brands..."
            className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent bg-white"
            onKeyPress={(e) => e.key === 'Enter' && onSearch()}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`p-1 rounded-lg transition-colors ${
                showFilters || hasActiveFilters 
                  ? 'text-accent bg-accent/10' 
                  : 'text-gray-400 hover:text-accent'
              }`}
            >
              <Filter className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Budget Filters */}
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-2">
        <span className="text-sm font-medium text-gray-600 py-2">Budget:</span>
        {[
          { label: 'Under ₹1L', range: [0, 100000] as [number, number] },
          { label: '₹1L - ₹1.5L', range: [100000, 150000] as [number, number] },
          { label: '₹1.5L - ₹2L', range: [150000, 200000] as [number, number] },
          { label: 'Above ₹2L', range: [200000, 300000] as [number, number] }
        ].map((budget) => (
          <button
            key={budget.label}
            onClick={() => handlePriceRangeChange(budget.range)}
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              filters.priceRange[0] === budget.range[0] && filters.priceRange[1] === budget.range[1]
                ? 'bg-accent text-text border-accent'
                : 'bg-white text-gray-600 border-gray-300 hover:border-accent'
            }`}
          >
            {budget.label}
          </button>
        ))}
      </div>

      {/* Advanced Filters */}
      {showFilters && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4 animate-slide-up">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-text">Advanced Filters</h3>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-accent hover:underline flex items-center"
              >
                <X className="w-4 h-4 mr-1" />
                Clear All
              </button>
            )}
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Brands</h4>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 max-h-40 overflow-y-auto">
              {brands.map((brand) => (
                <label key={brand.id} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand.name)}
                    onChange={() => handleBrandToggle(brand.name)}
                    className="rounded border-gray-300 text-accent focus:ring-accent"
                  />
                  <span className="text-sm text-gray-700">{brand.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Price Range: ₹{filters.priceRange[0].toLocaleString()} - ₹{filters.priceRange[1].toLocaleString()}
            </h4>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="300000"
                step="10000"
                value={filters.priceRange[0]}
                onChange={(e) => handlePriceRangeChange([parseInt(e.target.value), filters.priceRange[1]])}
                className="w-full"
              />
              <input
                type="range"
                min="0"
                max="300000"
                step="10000"
                value={filters.priceRange[1]}
                onChange={(e) => handlePriceRangeChange([filters.priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Range Filter */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">
              Range: {filters.rangeFilter[0]}km - {filters.rangeFilter[1]}km
            </h4>
            <div className="space-y-2">
              <input
                type="range"
                min="0"
                max="200"
                step="10"
                value={filters.rangeFilter[0]}
                onChange={(e) => handleRangeFilterChange([parseInt(e.target.value), filters.rangeFilter[1]])}
                className="w-full"
              />
              <input
                type="range"
                min="0"
                max="200"
                step="10"
                value={filters.rangeFilter[1]}
                onChange={(e) => handleRangeFilterChange([filters.rangeFilter[0], parseInt(e.target.value)])}
                className="w-full"
              />
            </div>
          </div>

          {/* Sort By */}
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Sort By</h4>
            <select
              value={filters.sortBy}
              onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value as FilterOptions['sortBy'] })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent"
            >
              <option value="popularity">Popularity</option>
              <option value="price">Price: Low to High</option>
              <option value="range">Range: High to Low</option>
              <option value="rating">Rating: High to Low</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              onClick={() => {
                onSearch();
                setShowFilters(false);
              }}
              className="flex-1 bg-accent text-text font-semibold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Apply Filters
            </button>
            <button
              onClick={() => setShowFilters(false)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;