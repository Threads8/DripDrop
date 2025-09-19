'use client';
import React, { useState } from 'react';
import type { Product } from '@/app/lib/types';
import Image from 'next/image';
import { ShieldCheck, Truck } from 'lucide-react';

export default function ProductView({ product }: { product: Product }) {
  const validImages = [product.imageUrl, ...product.colors.map(c => c.imageUrl)].filter(
    url => url && !url.includes('imgur.com')
  );

  const displayedThumbnails = validImages.slice(0, 2);
  const [selectedImage, setSelectedImage] = useState(validImages[0] || '');

  if (!product) {
    return <div>Product data is not available.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="flex flex-col-reverse md:flex-row gap-4">
        <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto">
          {displayedThumbnails.map((img, index) => (
            <button
              key={index}
              className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-brand-blue' : 'border-transparent hover:border-medium-gray'}`}
              onClick={() => setSelectedImage(img)}
            >
              <Image src={img} alt={`${product.name} thumbnail ${index + 1}`} width={80} height={80} className="object-cover w-full h-full" />
            </button>
          ))}
        </div>
        <div className="flex-grow aspect-square bg-light-gray rounded-lg relative overflow-hidden">
          {validImages.length > 0 ? (
            <Image src={selectedImage} alt={product.name} fill sizes="50vw" className="object-contain w-full h-full" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-dark-gray">No Image Available</div>
          )}
        </div>
      </div>
      <div>
        <h1 className="text-4xl font-heading">{product.name}</h1>
        <p className="text-lg text-dark-gray mt-2">{product.category}</p>
        <div className="mt-4 flex items-baseline gap-3">
          <p className="text-3xl font-bold text-brand-black">₹{product.price.toFixed(2)}</p>
          <p className="text-xl text-dark-gray line-through">₹{product.originalPrice.toFixed(2)}</p>
        </div>
        <p className="mt-6 text-gray-700 leading-relaxed">
          Introducing the pinnacle of sneaker design and comfort. The {product.name} combines timeless style with modern technology for an unparalleled experience. Perfect for the street or the court.
        </p>
        <div className="mt-8 space-y-4">
          <div className="flex items-center gap-3 text-sm">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <span className="font-semibold">Globally Recognised Authentication</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Truck className="w-5 h-5 text-blue-500" />
            <span className="font-semibold">Fastest Delivery on the Planet</span>
          </div>
        </div>
        <div className="mt-12 flex items-center gap-10">
          <button 
            className="text-brand-black font-bold tracking-wider uppercase hover:underline"
          >
            Add to Cart
          </button>
          <button className="text-brand-black font-bold tracking-wider uppercase hover:underline">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

