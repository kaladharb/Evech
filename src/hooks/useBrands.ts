import { useState, useEffect } from 'react';
import { Brand } from '../types';
import { mockBrands } from '../data/mockData';

export const useBrands = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setBrands(mockBrands);
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const getBrandById = (id: string) => {
    return brands.find(brand => brand.id === id);
  };

  return {
    brands,
    loading,
    getBrandById
  };
};