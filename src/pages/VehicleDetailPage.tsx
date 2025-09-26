import React, { useState } from "react";
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Star,
  Zap,
  Gauge,
  Battery,
  Clock,
  Weight,
  Ruler,
  Award,
} from "lucide-react";
import { useVehicles } from "../hooks/useVehicles";
import { useAuth } from "../contexts/AuthContext";
import { useApp } from "../contexts/AppContext";

interface VehicleDetailPageProps {
  onNavigate: (page: string, params?: any) => void;
  vehicleId: string;
}

const VehicleDetailPage: React.FC<VehicleDetailPageProps> = ({
  onNavigate,
  vehicleId,
}) => {
  const { getVehicleById } = useVehicles();
  const { user, toggleBookmark, isBookmarked } = useAuth();
  const { userLocation, addToCompare, isInCompare } = useApp();

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [activeTab, setActiveTab] = useState<"variants" | "specs" | "dealers">(
    "variants"
  );

  const vehicle = getVehicleById(vehicleId);

  if (!vehicle) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
        <h2 className="text-2xl font-bold text-gray-800">Vehicle not found</h2>
        <p className="text-gray-600 mt-2">
          The vehicle you're looking for doesn't exist.
        </p>
        <button
          onClick={() => onNavigate("vehicles")}
          className="mt-4 bg-accent text-text px-6 py-2 rounded-lg hover:bg-accent/90 transition-colors"
        >
          Browse All Vehicles
        </button>
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${vehicle.brand} ${vehicle.name}`,
          text: `Check out this electric vehicle: ${vehicle.brand} ${vehicle.name}`,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString()}`;
  };

  const onRoadPrice = userLocation ? vehicle.price + 15000 : vehicle.price;
  const discount = vehicle.discountedPrice
    ? vehicle.price - vehicle.discountedPrice
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <button
          onClick={() => onNavigate("vehicles")}
          className="hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span>Vehicles</span>
        <span>/</span>
        <span>{vehicle.brand}</span>
        <span>/</span>
        <span className="text-text font-medium">{vehicle.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Image Gallery */}
        <div>
          <div className="relative mb-4">
            <img
              src={vehicle.images[selectedImageIndex] || vehicle.image}
              alt={`${vehicle.brand} ${vehicle.name}`}
              className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg"
            />

            {/* Action buttons on image */}
            <div className="absolute top-4 right-4 flex space-x-2">
              {user && (
                <button
                  onClick={() => toggleBookmark(vehicle.id)}
                  className={`p-3 rounded-full transition-all ${
                    isBookmarked(vehicle.id)
                      ? "bg-red-100 text-red-600"
                      : "bg-white/80 text-gray-600 hover:bg-white hover:text-red-600"
                  }`}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isBookmarked(vehicle.id) ? "fill-current" : ""
                    }`}
                  />
                </button>
              )}
              <button
                onClick={handleShare}
                className="p-3 bg-white/80 text-gray-600 rounded-full hover:bg-white transition-colors"
              >
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Thumbnail Gallery */}
          {vehicle.images.length > 1 && (
            <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
              {vehicle.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImageIndex === index
                      ? "border-accent"
                      : "border-gray-200 hover:border-accent/50"
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Color Options */}
          <div>
            <h3 className="font-semibold text-text mb-3">Available Colors</h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {vehicle.colors.map((color, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedColor(index)}
                  className={`px-3 py-2 sm:px-4 border rounded-lg transition-all text-sm ${
                    selectedColor === index
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-gray-300 hover:border-accent text-gray-600"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Vehicle Info */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-text mb-2">
                {vehicle.brand} {vehicle.name}
              </h1>
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(vehicle.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600">({vehicle.rating})</span>
              </div>
            </div>
          </div>

          {/* Location & Price */}
          <div className="bg-gray-50 p-4 rounded-lg mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-600">
                  {userLocation
                    ? userLocation.city
                    : "Select location for accurate pricing"}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Ex-showroom price:</span>
                <div className="flex items-center space-x-2">
                  {vehicle.discountedPrice && (
                    <span className="text-gray-500 line-through">
                      {formatPrice(vehicle.price)}
                    </span>
                  )}
                  <span className="text-lg font-bold text-accent">
                    {formatPrice(vehicle.discountedPrice || vehicle.price)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-600">On-road price:</span>
                <span className="text-xl font-bold text-text">
                  {formatPrice(onRoadPrice)}
                </span>
              </div>

              {discount > 0 && (
                <div className="bg-green-100 text-green-800 px-3 py-1 rounded-lg text-sm">
                  You save ₹{discount.toLocaleString()}
                </div>
              )}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
            <div className="flex items-center space-x-3 p-3 bg-white border rounded-lg">
              <Zap className="w-6 h-6 text-green-500" />
              <div>
                <div className="text-xs sm:text-sm text-gray-600">Range</div>
                <div className="font-semibold text-sm sm:text-base">
                  {vehicle.range} km
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white border rounded-lg">
              <Gauge className="w-6 h-6 text-blue-500" />
              <div>
                <div className="text-xs sm:text-sm text-gray-600">
                  Top Speed
                </div>
                <div className="font-semibold text-sm sm:text-base">
                  {vehicle.topSpeed} kmph
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white border rounded-lg">
              <Battery className="w-6 h-6 text-orange-500" />
              <div>
                <div className="text-xs sm:text-sm text-gray-600">Battery</div>
                <div className="font-semibold text-sm sm:text-base">
                  {vehicle.battery}
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 bg-white border rounded-lg">
              <Clock className="w-6 h-6 text-purple-500" />
              <div>
                <div className="text-xs sm:text-sm text-gray-600">Charging</div>
                <div className="font-semibold text-sm sm:text-base">
                  {vehicle.chargingTime}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mb-6">
            <button
              onClick={() => addToCompare(vehicle)}
              disabled={isInCompare(vehicle.id)}
              className={`flex-1 border border-accent text-accent font-semibold py-3 px-4 sm:px-6 rounded-lg transition-colors ${
                isInCompare(vehicle.id)
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-accent hover:text-text"
              }`}
            >
              {isInCompare(vehicle.id) ? "Added to Compare" : "Compare"}
            </button>
            <button className="flex-1 bg-accent text-text font-semibold py-3 px-4 sm:px-6 rounded-lg hover:bg-accent/90 transition-colors">
              View Offers
            </button>
          </div>
        </div>
      </div>

      {/* Detailed Sections */}
      <div>
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto">
            {[
              { key: "variants", label: "Variants" },
              { key: "specs", label: "Specifications" },
              { key: "dealers", label: "Dealers" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.key
                    ? "border-accent text-accent"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === "variants" && (
            <div>
              <h3 className="text-xl font-bold mb-6">Available Variants</h3>
              <div className="space-y-4">
                {vehicle.variants.map((variant) => (
                  <div
                    key={variant.id}
                    className="bg-white border rounded-lg p-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-lg font-semibold">{variant.name}</h4>
                      <div className="text-xl font-bold text-accent">
                        {formatPrice(variant.price)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Zap className="w-5 h-5 text-green-500 mx-auto mb-1" />
                        <div className="text-xs sm:text-sm text-gray-600">
                          Range
                        </div>
                        <div className="font-semibold text-sm">
                          {variant.range} km
                        </div>
                      </div>

                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Gauge className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                        <div className="text-xs sm:text-sm text-gray-600">
                          Top Speed
                        </div>
                        <div className="font-semibold text-sm">
                          {variant.topSpeed} kmph
                        </div>
                      </div>

                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Battery className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                        <div className="text-xs sm:text-sm text-gray-600">
                          Battery
                        </div>
                        <div className="font-semibold text-sm">
                          {variant.battery}
                        </div>
                      </div>

                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <Clock className="w-5 h-5 text-purple-500 mx-auto mb-1" />
                        <div className="text-xs sm:text-sm text-gray-600">
                          Charging
                        </div>
                        <div className="font-semibold text-sm">
                          {variant.chargingTime}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div>
              <h3 className="text-xl font-bold mb-6">Full Specifications</h3>
              <div className="bg-white border rounded-lg overflow-hidden overflow-x-auto">
                <table className="w-full">
                  <tbody className="divide-y divide-gray-200">
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Motor
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.motor}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Battery
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.battery}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Range
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.range}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Top Speed
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.topSpeed}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Charging Time
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.chargingTime}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Weight
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.weight}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Dimensions
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        L: {vehicle.specifications.dimensions.length}, W:{" "}
                        {vehicle.specifications.dimensions.width}, H:{" "}
                        {vehicle.specifications.dimensions.height}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 text-sm font-medium text-gray-600 bg-gray-50">
                        Features
                      </td>
                      <td className="px-6 py-4 text-sm text-text">
                        {vehicle.specifications.features.join(", ")}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "dealers" && (
            <div>
              <h3 className="text-xl font-bold mb-6">Authorized Dealers</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {[1, 2, 3, 4].map((dealer) => (
                  <div key={dealer} className="bg-white border rounded-lg p-6">
                    <h4 className="font-semibold text-base sm:text-lg mb-2">
                      {vehicle.brand} Showroom {dealer}
                    </h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span className="break-words">
                          123 Main Street, {userLocation?.city || "Mumbai"},{" "}
                          {userLocation?.pincode || "400001"}
                        </span>
                      </div>
                      <div className="break-words">Phone: +91 98765 43210</div>
                      <div className="break-words">
                        Email: dealer{dealer}@
                        {vehicle.brand.toLowerCase().replace(" ", "")}.com
                      </div>
                    </div>
                    <button className="mt-4 w-full bg-accent text-text font-medium py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors">
                      Contact Dealer
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleDetailPage;
