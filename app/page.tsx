'use client';
import React, { useState, useMemo, useEffect } from 'react';
import { Filters } from './lib/types';
import { mockProducts } from './data/products';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductCard from './components/ProductCard';
import Pagination from './components/Pagination';
import ProductCardSkeleton from './components/ProductCardSkeleton';

const PRODUCTS_PER_PAGE = 8;

export default function HomePage() {

  const brandQuery = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('brand') : null;

  const [currentPage, setCurrentPage] = useState(1);
  const [sortOption, setSortOption] = useState('popularity-desc');
  
  const [isLoading, setIsLoading] = useState(true);

  const [activeFilters, setActiveFilters] = useState<Filters>({
    brands: brandQuery ? [brandQuery] : [],
    colors: [],
    priceRange: { min: 0, max: 10000 },
  });

  useEffect(() => {
    if (brandQuery) {
      setActiveFilters(prev => ({ ...prev, brands: [brandQuery] }));
      setCurrentPage(1);
    }
  }, [brandQuery]);
  
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (filterType: keyof Filters, value: string[] | { min: number, max: number }) => {
    setActiveFilters(prev => ({ ...prev, [filterType]: value }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setActiveFilters({ brands: [], colors: [], priceRange: { min: 0, max: 10000 } });
    setCurrentPage(1);
  }

  const processedProducts = useMemo(() => {
    let filtered = mockProducts;
    if (activeFilters.brands.length > 0) {
      filtered = filtered.filter(p => activeFilters.brands.includes(p.category));
    }
    
    return filtered.sort((a, b) => {
      const [field, order] = sortOption.split('-');
      let comparison = 0;
      if (field === 'name') comparison = a.name.localeCompare(b.name);
      if (field === 'price') comparison = a.price - b.price;
      if (field === 'popularity') comparison = b.ratingCount - a.ratingCount;
      
      return order === 'asc' ? comparison : -comparison;
    });
  }, [activeFilters, sortOption]);

  const totalPages = Math.ceil(processedProducts.length / PRODUCTS_PER_PAGE);
  const currentProducts = processedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  return (
    <>
      <Header />
      <main>
        <section className="relative bg-hero-black text-brand-white h-[90vh] md:h-[75vh] flex flex-col justify-center items-center overflow-hidden">
          <div className="relative w-full max-w-screen-xl mx-auto px-6 lg:px-8 z-10 text-center md:text-left">
            <div className="md:w-1/2">
              <h1 className="text-5xl md:text-7xl font-heading uppercase leading-tight animate-fade-in-up">
                The kickback is the <br/> <span className="text-teal-400">Drip Check.</span>
              </h1>
              <p className="mt-4 text-lg text-gray-300 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                Build your fit from the kicks up.
              </p>
              <button className="mt-8 bg-brand-white text-brand-black font-bold py-3 px-8 rounded-full uppercase tracking-wider hover:bg-opacity-90 transition-all animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                Explore Now
              </button>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-full h-2/3 md:h-full md:w-1/2 lg:w-3/5 z-5">
            <img
              src="https://res.cloudinary.com/dpjdnoqii/image/upload/v1758216776/Gemini_Generated_Image_745vm4745vm4745v_1_zylp4x.png"
              alt="Sneaker"
              style={{ objectFit: 'contain', objectPosition: 'bottom right', width: '100%', height: '100%' }}
            />
          </div>
        </section>
        <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col lg:flex-row gap-10">
                <aside className="lg:w-1/4 xl:w-1/5">
                    <Sidebar
                        activeFilters={activeFilters}
                    />
                </aside>
                <div className="w-full">
                    <div className="flex flex-col md:flex-row justify-between items-center bg-brand-white p-4 rounded-lg shadow-sm mb-8">
                        <p className="text-dark-gray text-sm font-medium">{processedProducts.length} Items Found</p>
                        <div className="flex items-center gap-2 mt-4 md:mt-0">
                            <label htmlFor="sort-select" className="text-sm font-medium text-dark-gray">SORT BY:</label>
                            <select 
                                id="sort-select"
                                className="border border-medium-gray rounded-md p-2 text-sm focus:ring-2 focus:ring-brand-blue focus:border-brand-blue"
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                              >
                                <option value="popularity-desc">Popularity</option>
                                <option value="name-asc">Name (A-Z)</option>
                                <option value="name-desc">Name (Z-A)</option>
                                <option value="price-asc">Price (Low to High)</option>
                                <option value="price-desc">Price (High to Low)</option>
                            </select>
                        </div>
                    </div>
                    {isLoading ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {Array.from({ length: 8 }).map((_, index) => <ProductCardSkeleton key={index} />)}
                        </div>
                    ) : currentProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {currentProducts.map(product => <ProductCard key={product.id} product={product} />)}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-brand-white rounded-lg">
                            <h3 className="text-2xl font-heading">No Products Found</h3>
                            <p className="text-dark-gray mt-2">Try adjusting your filters.</p>
                            <button onClick={resetFilters} className="mt-6 bg-brand-black text-brand-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity">
                                Reset Filters
                            </button>
                        </div>
                    )}
                    
                    {totalPages > 1 && !isLoading && (
                        <Pagination 
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={(page) => setCurrentPage(page)}
                        />
                    )}
                </div>
            </div>
        </section>
      </main>
    </>
  );
}
