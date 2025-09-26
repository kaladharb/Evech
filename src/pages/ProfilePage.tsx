import React from 'react';
import { User, MapPin, Heart, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

interface ProfilePageProps {
  onNavigate: (page: string, params?: any) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, logout } = useAuth();
  const { setShowLocationModal, userLocation } = useApp();

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-16">
          <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-text mb-4">Please Sign In</h2>
          <p className="text-gray-600 mb-8">
            Sign in to access your profile and saved preferences.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-accent text-text font-semibold px-8 py-3 rounded-lg hover:bg-accent/90 transition-colors"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">My Profile</h1>
        <p className="text-gray-600">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info */}
        <div className="lg:col-span-2">
          <div className="bg-white border rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-text mb-4">Personal Information</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={user.name}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                />
              </div>
            </div>
          </div>

          {/* Location Settings */}
          <div className="bg-white border rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold text-text mb-4">Location Preferences</h2>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-accent" />
                <div>
                  <div className="font-medium text-text">
                    {userLocation ? `${userLocation.city}, ${userLocation.pincode}` : 'No location set'}
                  </div>
                  <div className="text-sm text-gray-600">
                    Used for accurate pricing and dealer information
                  </div>
                </div>
              </div>
              <button
                onClick={() => setShowLocationModal(true)}
                className="bg-accent text-text font-semibold px-4 py-2 rounded-lg hover:bg-accent/90 transition-colors"
              >
                {userLocation ? 'Change' : 'Set Location'}
              </button>
            </div>
          </div>

          {/* Account Actions */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-xl font-bold text-text mb-4">Account Actions</h2>
            
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('bookmarks')}
                className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
              >
                <Heart className="w-5 h-5 text-red-500" />
                <div>
                  <div className="font-medium text-text">Saved Vehicles</div>
                  <div className="text-sm text-gray-600">
                    {user.bookmarkedVehicles.length} vehicle{user.bookmarkedVehicles.length !== 1 ? 's' : ''} saved
                  </div>
                </div>
              </button>

              <button className="w-full flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                <Settings className="w-5 h-5 text-gray-500" />
                <div>
                  <div className="font-medium text-text">Account Settings</div>
                  <div className="text-sm text-gray-600">Privacy and notification preferences</div>
                </div>
              </button>

              <button
                onClick={logout}
                className="w-full flex items-center space-x-3 p-3 border border-red-200 rounded-lg hover:bg-red-50 transition-colors text-left text-red-600"
              >
                <LogOut className="w-5 h-5" />
                <div>
                  <div className="font-medium">Sign Out</div>
                  <div className="text-sm">Sign out of your account</div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div>
          <div className="bg-white border rounded-lg p-6">
            <h3 className="text-lg font-bold text-text mb-4">Activity Summary</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Saved Vehicles</span>
                <span className="font-bold text-accent">{user.bookmarkedVehicles.length}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="font-medium text-text">2024</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Location</span>
                <span className="font-medium text-text">
                  {userLocation?.city || 'Not set'}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white border rounded-lg p-6 mt-6">
            <h3 className="text-lg font-bold text-text mb-4">Quick Actions</h3>
            
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('vehicles')}
                className="w-full bg-accent text-text font-medium py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors"
              >
                Browse Vehicles
              </button>
              
              <button
                onClick={() => onNavigate('compare')}
                className="w-full border border-accent text-accent font-medium py-2 px-4 rounded-lg hover:bg-accent hover:text-text transition-colors"
              >
                Compare Vehicles
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;