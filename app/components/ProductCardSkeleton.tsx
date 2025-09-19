import React from 'react';

const ProductCardSkeleton = () => {
  return (
    <div className="border border-gray-200 rounded-md overflow-hidden bg-white">
      <div className="animate-pulse">
        <div className="bg-gray-200 aspect-square w-full"></div>
        <div className="p-4 text-center space-y-3">
          <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          <div className="h-6 bg-gray-200 rounded w-1/3 mx-auto mt-2"></div>
        </div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;