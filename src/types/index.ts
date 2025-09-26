export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  brandId: string;
  price: number;
  range: number;
  topSpeed: number;
  battery: string;
  chargingTime: string;
  image: string;
  images: string[];
  colors: string[];
  rating: number;
  variants: VehicleVariant[];
  specifications: Specifications;
  isBookmarked?: boolean;
  discountedPrice?: number;
}

export interface VehicleVariant {
  id: string;
  name: string;
  price: number;
  range: number;
  topSpeed: number;
  battery: string;
  chargingTime: string;
  specifications: Specifications;
}

export interface Specifications {
  motor: string;
  battery: string;
  range: string;
  topSpeed: string;
  chargingTime: string;
  weight: string;
  dimensions: {
    length: string;
    width: string;
    height: string;
  };
  features: string[];
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  vehicleCount: number;
  established: string;
  website: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  location?: {
    city: string;
    pincode: string;
  };
  bookmarkedVehicles: string[];
}

export interface FilterOptions {
  brands: string[];
  priceRange: [number, number];
  rangeFilter: [number, number];
  topSpeedFilter: [number, number];
  sortBy: 'price' | 'range' | 'popularity' | 'rating';
}