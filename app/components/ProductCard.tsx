import React from 'react';
import Image from 'next/image';
import { Product } from '@/app/lib/types'; 
import Badge from './ui/Badge';
import Rating from './ui/Rating';
import { Heart, Shuffle } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const displayImageUrl = product.colors[0]?.imageUrl || product.imageUrl;

  return (
    <Link href={`/products/${product.id}`} className="block">
      <div className="group relative border border-gray-200 rounded-md overflow-hidden bg-white hover:shadow-xl transition-shadow duration-300">
        {product.isHot && <Badge text="HOT" />}
        <div
          className="aspect-square w-full bg-gray-100 flex items-center justify-center transition-colors duration-300"
        >
          <Image
            src={displayImageUrl}
            alt={product.name}
            width={200}
            height={200}
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4 text-center">
          <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
          <div className="flex justify-center items-center gap-2 mt-2">
            <Rating value={product.ratingValue} />
          </div>
          <div className="mt-4 flex justify-center items-baseline gap-2">
            <p className="text-xl font-bold text-blue-500">₹{product.price.toFixed(2)}</p>
            <p className="text-sm text-gray-500 line-through">₹{product.originalPrice.toFixed(2)}</p>
            <p className="text-sm font-semibold text-red-500">{product.discountPercent}% Off</p>
          </div>
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button 
              className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100" 
              aria-label="Add to Wishlist"
            >
              <Heart className="h-5 w-5 text-gray-600"/>
            </button>
            <button 
              className="bg-white p-2 rounded-full shadow-md hover:bg-gray-100" 
              aria-label="Compare Product"
            >
              <Shuffle className="h-5 w-5 text-gray-600"/>
            </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;