'use client';

import Link from 'next/link';
import { Product } from '@/lib/db';
import { addToCart } from '@/lib/cart';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
        {product.image && product.image.startsWith('/') && product.image !== '/paintings/no-image.jpg' ? (
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-gray-400">
            <div className="text-4xl mb-2">🎨</div>
            <p>10x10cm Painting</p>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 truncate">{product.title}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>

        <div className="mb-3 space-y-1 text-sm text-gray-700">
          <p>
            <span className="font-semibold">Artist:</span> {product.artist}
          </p>
          <p>
            <span className="font-semibold">Material:</span> {product.material}
          </p>
          <p>
            <span className="font-semibold">Condition:</span> <span className="capitalize">{product.condition}</span>
          </p>
        </div>

        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-green-700">${product.price}</span>
          <span className={`text-sm px-2 py-1 rounded ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <div className="flex gap-2">
          <Link href={`/product/${product.id}`} className="flex-1 bg-green-100 text-green-700 py-2 rounded text-center font-semibold hover:bg-green-200 transition">
            View Details
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex-1 py-2 rounded font-semibold transition ${
              added
                ? 'bg-green-600 text-white'
                : product.inStock
                  ? 'bg-green-700 text-white hover:bg-green-800'
                  : 'bg-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            {added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
