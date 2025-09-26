import React from "react";
import { ArrowRight, ExternalLink } from "lucide-react";
import { useBrands } from "../hooks/useBrands";

interface BrandsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

const BrandsPage: React.FC<BrandsPageProps> = ({ onNavigate }) => {
  const { brands, loading } = useBrands();

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="h-8 bg-gray-200 rounded w-64 mb-2 animate-pulse" />
          <div className="h-4 bg-gray-200 rounded w-96 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="bg-white border rounded-lg p-6 animate-pulse"
            >
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4" />
              <div className="h-5 bg-gray-200 rounded mb-2" />
              <div className="h-4 bg-gray-200 rounded mb-3" />
              <div className="h-3 bg-gray-200 rounded mb-1" />
              <div className="h-3 bg-gray-200 rounded mb-4" />
              <div className="h-10 bg-gray-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">
          Electric Vehicle Brands
        </h1>
        <p className="text-gray-600">
          Explore leading manufacturers shaping India's electric vehicle
          ecosystem
        </p>
      </div>

      {/* Brand Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-all group cursor-pointer"
          >
            <div className="text-center mb-4">
              <img
                src={brand.logo}
                alt={brand.name}
                className="w-16 h-16 mx-auto mb-4 object-cover rounded-lg group-hover:scale-105 transition-transform"
              />
              <h3 className="text-xl font-bold text-text group-hover:text-accent transition-colors mb-1">
                {brand.name}
              </h3>
              <p className="text-gray-600">
                {brand.vehicleCount} vehicle
                {brand.vehicleCount !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="space-y-2 text-sm text-gray-600 mb-4">
              <div className="flex justify-between">
                <span>Established:</span>
                <span>{brand.established}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() =>
                  onNavigate("brand-vehicles", { brandId: brand.id })
                }
                className="flex-1 bg-accent text-text font-semibold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center space-x-1"
              >
                <span>View Vehicles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => window.open(brand.website, "_blank")}
                className="p-2 border border-gray-300 rounded-lg text-gray-600 hover:border-accent hover:text-accent transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Industry Insights */}
      <div className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-text mb-6">Industry Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">
              {brands.length}+
            </div>
            <div className="text-gray-600">Active EV Brands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">
              {brands.reduce((total, brand) => total + brand.vehicleCount, 0)}+
            </div>
            <div className="text-gray-600">Vehicle Models</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">200+</div>
            <div className="text-gray-600">Cities Covered</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandsPage;
