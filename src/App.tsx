import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { AppProvider } from './contexts/AppContext';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import LocationModal from './components/Common/LocationModal';

// Pages
import HomePage from './pages/HomePage';
import VehiclesPage from './pages/VehiclesPage';
import VehicleDetailPage from './pages/VehicleDetailPage';
import ComparePage from './pages/ComparePage';
import BrandsPage from './pages/BrandsPage';
import BrandVehiclesPage from './pages/BrandVehiclesPage';
import ProfilePage from './pages/ProfilePage';
import BookmarksPage from './pages/BookmarksPage';

type PageType = 'home' | 'vehicles' | 'vehicle-detail' | 'compare' | 'brands' | 'brand-vehicles' | 'profile' | 'bookmarks';

interface PageState {
  page: PageType;
  params?: any;
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageState>({ page: 'home' });

  const handleNavigate = (page: PageType, params?: any) => {
    setCurrentPage({ page, params });
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage.page) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'vehicles':
        return (
          <VehiclesPage 
            onNavigate={handleNavigate}
            searchQuery={currentPage.params?.searchQuery}
            filters={currentPage.params?.filters}
          />
        );
      case 'vehicle-detail':
        return (
          <VehicleDetailPage 
            onNavigate={handleNavigate}
            vehicleId={currentPage.params?.id}
          />
        );
      case 'compare':
        return <ComparePage onNavigate={handleNavigate} />;
      case 'brands':
        return <BrandsPage onNavigate={handleNavigate} />;
      case 'brand-vehicles':
        return (
          <BrandVehiclesPage 
            onNavigate={handleNavigate}
            brandId={currentPage.params?.brandId}
          />
        );
      case 'profile':
        return <ProfilePage onNavigate={handleNavigate} />;
      case 'bookmarks':
        return <BookmarksPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AuthProvider>
      <AppProvider>
        <div className="min-h-screen bg-gray-50 font-inter">
          <Header 
            currentPage={currentPage.page} 
            onNavigate={handleNavigate} 
          />
          
          <main className="min-h-screen">
            {renderPage()}
          </main>
          
          <Footer />
          <LocationModal />
        </div>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;