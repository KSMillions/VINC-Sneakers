import { useState, useEffect, useCallback } from 'react';
import { Product } from '../data/products';
import { getProducts } from '../data/store';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Jordan 4', 'Jordan 1', 'Yeezy', 'Dunk', 'Nike', 'Luxury'];

interface ProductGridProps {
  refreshKey?: number;
}

export default function ProductGrid({ refreshKey }: ProductGridProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const loadProducts = useCallback(() => {
    setProducts(getProducts());
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts, refreshKey]);

  const visible = products.filter(p => {
    if (!p.available) return false;
    if (activeCategory === 'All') return true;
    return p.category === activeCategory;
  });

  return (
    <section id="catalogue" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 tracking-tight">
              The Catalogue
            </h2>
            <p className="mt-4 text-gray-500 max-w-xl">
              Explore our curated selection of premium sneakers.
              Click to purchase directly via WhatsApp.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="text-sm text-gray-400">
              Showing {visible.length} items
            </span>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: '40px',
                border: '1px solid',
                borderColor: activeCategory === cat ? 'black' : '#e5e7eb',
                background: activeCategory === cat ? 'black' : 'white',
                color: activeCategory === cat ? 'white' : '#374151',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Grid */}
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center text-gray-400">
            <p className="text-lg">No sneakers in this category right now.</p>
            <p className="text-sm mt-2">Check back soon or message us on WhatsApp.</p>
          </div>
        )}
      </div>
    </section>
  );
}
