import React, { useState } from "react";
import {
  ArrowRight,
  Award,
  Users,
  MapPin,
  Shield,
  TrendingUp,
  Sparkles,
} from "lucide-react";
import SearchBar from "../components/Common/SearchBar";
import VehicleGrid from "../components/Vehicle/VehicleGrid";
import { useVehicles } from "../hooks/useVehicles";
import { useBrands } from "../hooks/useBrands";
import { FilterOptions } from "../types";

interface HomePageProps {
  onNavigate: (page: string, params?: any) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { getPopularVehicles, getLatestVehicles } = useVehicles();
  const { brands } = useBrands();

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    brands: [],
    priceRange: [0, 300000],
    rangeFilter: [0, 200],
    topSpeedFilter: [0, 150],
    sortBy: "popularity",
  });

  const popularVehicles = getPopularVehicles(6);
  const latestVehicles = getLatestVehicles(6);

  const handleSearch = () => {
    onNavigate("vehicles", { searchQuery, filters });
  };

  const achievements = [
    {
      icon: Award,
      title: "India's #1 EV Portal",
      description: "Trusted by over 1 million users",
    },
    {
      icon: Users,
      title: "500+ Expert Reviews",
      description: "Comprehensive vehicle analysis",
    },
    {
      icon: MapPin,
      title: "Pan-India Coverage",
      description: "Serving 200+ cities nationwide",
    },
    {
      icon: Shield,
      title: "Verified Information",
      description: "100% accurate specifications",
    },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text mb-6">
              Discover Your Perfect
              <span className="text-accent block">Electric Vehicle</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8 px-4">
              <b>
                {" "}
                Heera E-Vehicles Showroom Rides of the Future. Come and Visit
                Once. Living a Happy Life with Loving Persons.
              </b>
            </p>
          </div>

          <div className="max-w-4xl mx-auto mb-12">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filters={filters}
              onFiltersChange={setFilters}
              onSearch={handleSearch}
            />
          </div>

          <div className="text-center">
            <button
              onClick={handleSearch}
              className="bg-accent text-text font-semibold px-6 sm:px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors inline-flex items-center space-x-2"
            >
              <span>Start Exploring</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">
              Our Achievements Gallery 🏆
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              A glimpse of our journey and milestones
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879562/Screenshot_2025-09-26_145734_ognqzp.png"
                alt="Achievement 1"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879564/Screenshot_2025-09-26_145812_ba1uel.png"
                alt="Achievement 2"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879561/Screenshot_2025-09-26_145845_mxnmen.png"
                alt="Achievement 3"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879542/Screenshot_2025-09-26_145712_aqj3co.png"
                alt="Achievement 4"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879561/Screenshot_2025-09-26_145917_oslqrh.png"
                alt="Achievement 4"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758880001/immsdlsx1gbv4odsyln7.jpg"
                alt="Achievement 4"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879833/images_skdhab.jpg"
                alt="Achievement 4"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all">
              <img
                src="https://res.cloudinary.com/dhikxtjqr/image/upload/v1758879905/mids0hssfwcbdciailoq.jpg"
                alt="Achievement 4"
                className="w-full h-56 object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Vehicles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-2">
              Popular Electric Vehicles
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Most loved EVs by Indian customers
            </p>
          </div>
          <button
            onClick={() => onNavigate("vehicles")}
            className="text-accent font-semibold hover:underline flex items-center space-x-1 text-sm sm:text-base"
          >
            <span className="hidden sm:inline">View All</span>
            <span className="sm:hidden">All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <VehicleGrid
          vehicles={popularVehicles}
          onVehicleClick={(id) => onNavigate("vehicle-detail", { id })}
        />
      </section>

      {/* Latest Launches */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-2 flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-accent" />
              <span>Latest Launches</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Newest electric vehicles in the market
            </p>
          </div>
          <button
            onClick={() => onNavigate("vehicles")}
            className="text-accent font-semibold hover:underline flex items-center space-x-1"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <VehicleGrid
          vehicles={latestVehicles}
          onVehicleClick={(id) => onNavigate("vehicle-detail", { id })}
        />
      </section>

      {/* Top Brands */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">
              Top Electric Vehicle Brands
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Leading manufacturers shaping India's EV future
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 mb-8">
            {brands.slice(0, 6).map((brand) => (
              <div
                key={brand.id}
                onClick={() =>
                  onNavigate("brand-vehicles", { brandId: brand.id })
                }
                className="bg-white p-4 sm:p-6 rounded-lg border hover:shadow-lg transition-all cursor-pointer group"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 object-cover rounded-lg group-hover:scale-105 transition-transform"
                />
                <h3 className="text-center font-medium text-sm sm:text-base text-text group-hover:text-accent transition-colors">
                  {brand.name}
                </h3>
                <p className="text-center text-xs sm:text-sm text-gray-500 mt-1">
                  {brand.vehicleCount} models
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate("brands")}
              className="text-accent font-semibold hover:underline flex items-center space-x-1 mx-auto"
            >
              <span>View All Brands</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-text mb-4">
            Why Choose HEERA E VEHICLES?
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Your trusted partner in the electric vehicle journey
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="text-center p-4 sm:p-6 bg-white rounded-lg border hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <achievement.icon className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-text mb-2">
                {achievement.title}
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-gray-800 to-gray-700 py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ready to Go Electric?
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 mb-8">
            Join thousands of satisfied customers who found their perfect EV
            through our platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate("vehicles")}
              className="bg-accent text-text font-semibold px-6 sm:px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors"
            >
              Browse All Vehicles
            </button>
            <button
              onClick={() => onNavigate("compare")}
              className="border-2 border-white text-white font-semibold px-6 sm:px-8 py-3 rounded-lg hover:bg-white hover:text-gray-800 transition-colors"
            >
              Compare Vehicles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
