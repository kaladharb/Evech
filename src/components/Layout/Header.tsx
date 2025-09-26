import React, { useState } from "react";
import { Search, MapPin, User, Heart, GitCompare, Menu, X } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { useApp } from "../../contexts/AppContext";
import AuthModal from "../Auth/AuthModal";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { compareVehicles, setShowLocationModal, userLocation } = useApp();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLocationClick = () => {
    setShowLocationModal(true);
  };

  const handleUserClick = () => {
    if (user) {
      setShowUserMenu(!showUserMenu);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const navItems = [
    { label: "Home", key: "home" },
    { label: "Vehicles", key: "vehicles" },
    { label: "Brands", key: "brands" },
    { label: "Compare", key: "compare" },
  ];

  return (
    <>
      <header className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => onNavigate("home")}
            >
              <div className="w-14 h-14 bg-green-500 rounded-lg border-2 border-green-700 flex items-center justify-center">
                <span className="font-bold text-sm text-black">HEERA</span>
              </div>
              <span className="text-xl font-bold text-black">E-Vehicles</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => onNavigate(item.key)}
                  className={`font-medium transition-colors ${
                    currentPage === item.key
                      ? "text-accent"
                      : "text-gray-700 hover:text-accent"
                  }`}
                >
                  {item.label}
                  {item.key === "compare" && compareVehicles.length > 0 && (
                    <span className="ml-1 bg-accent text-text text-xs rounded-full px-2 py-1">
                      {compareVehicles.length}
                    </span>
                  )}
                </button>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              {/* Location */}
              <button
                onClick={handleLocationClick}
                className="hidden md:flex items-center space-x-1 text-gray-600 hover:text-accent transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span className="text-sm">
                  {userLocation ? userLocation.city : "Select Location"}
                </span>
              </button>

              {/* User Menu */}
              <div className="relative">
                <button
                  onClick={handleUserClick}
                  className="flex items-center space-x-2 text-gray-600 hover:text-accent transition-colors"
                >
                  <User className="w-5 h-5" />
                  {user && (
                    <span className="hidden sm:block text-sm font-medium">
                      {user.name}
                    </span>
                  )}
                </button>

                {/* User Dropdown */}
                {showUserMenu && user && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border py-2 z-50">
                    <button
                      onClick={() => {
                        onNavigate("profile");
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </button>
                    <button
                      onClick={() => {
                        onNavigate("bookmarks");
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                    >
                      <Heart className="w-4 h-4 mr-2" />
                      Bookmarks
                    </button>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="lg:hidden p-2 text-gray-600 hover:text-accent"
              >
                {showMobileMenu ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {showMobileMenu && (
            <div className="lg:hidden border-t bg-white py-4 animate-slide-up">
              <div className="space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => {
                      onNavigate(item.key);
                      setShowMobileMenu(false);
                    }}
                    className={`flex items-center w-full px-4 py-2 text-left font-medium transition-colors ${
                      currentPage === item.key
                        ? "text-accent bg-accent/10"
                        : "text-gray-700 hover:text-accent hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                    {item.key === "compare" && compareVehicles.length > 0 && (
                      <span className="ml-auto bg-accent text-text text-xs rounded-full px-2 py-1">
                        {compareVehicles.length}
                      </span>
                    )}
                  </button>
                ))}

                <button
                  onClick={() => {
                    handleLocationClick();
                    setShowMobileMenu(false);
                  }}
                  className="flex items-center w-full px-4 py-2 text-left text-gray-600 hover:text-accent hover:bg-gray-50"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  {userLocation ? userLocation.city : "Select Location"}
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};

export default Header;
