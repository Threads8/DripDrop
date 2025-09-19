// /app/lib/types.ts
export type Product = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  ratingValue: number;
  ratingCount: number;
  isHot: boolean;
  colors: { name: string; hex: string; imageUrl: string }[];
  category: 'Nike' | 'Adidas' | 'Puma' | 'Redtape'; 
  imageUrl: string;
};
export interface Filters {
  brands: string[];
  colors: string[];
  priceRange: { min: number; max: number };
}