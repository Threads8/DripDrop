import { mockProducts } from '@/app/data/products';
import Header from '@/app/components/Header';
import ProductView from './ProductView'; 
export async function generateStaticParams() {
  return mockProducts.map((product) => ({
    id: String(product.id),
  }));
}

// This is the main page component (now a Server Component)
export default function ProductPage({ params }: { params: { id: string } }) {
  const product = mockProducts.find(p => p.id === parseInt(params.id));

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ProductView product={product} />
      </main>
    </>
  );
}