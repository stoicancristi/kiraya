'use client';

import { db } from '@/lib/db';
import { ProductCard } from '@/components/ProductCard';
import { useState, useEffect } from 'react';

export default function Shop() {
  const [products, setProducts] = useState(db.products.getAll());
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'newest'>('newest');
  const [filterMaterial, setFilterMaterial] = useState<string>('all');

  useEffect(() => {
    let filtered = [...db.products.getAll()];

    if (filterMaterial !== 'all') {
      filtered = filtered.filter((p) => p.material === filterMaterial);
    }

    if (sortBy === 'price') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'name') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.year - a.year);
    }

    setProducts(filtered);
  }, [sortBy, filterMaterial]);

  const materials = Array.from(new Set(db.products.getAll().map((p) => p.material)));

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-2">Shop</h1>
      <p className="text-gray-600 mb-8">Browse our collection of unique homemade paintings</p>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'name' | 'price' | 'newest')}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
            >
              <option value="newest">Newest</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-2">Material</label>
            <select
              value={filterMaterial}
              onChange={(e) => setFilterMaterial(e.target.value)}
              className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
            >
              <option value="all">All Materials</option>
              {materials.map((material) => (
                <option key={material} value={material}>
                  {material}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {products.length > 0 ? (
          products.map((product) => <ProductCard key={product.id} product={product} />)
        ) : (
          <div className="col-span-full text-center py-12 text-gray-500">No paintings found matching your filters.</div>
        )}
      </div>
    </div>
  );
}
