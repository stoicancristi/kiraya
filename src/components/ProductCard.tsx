'use client';

import Link from 'next/link';
import { addToCart } from '@/lib/cart';
import { useState } from 'react';

interface ProductCardProps {
  product: any;
}

export function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product._id, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative h-32 bg-gray-200 flex items-center justify-center overflow-hidden">
        {product.image && product.image.startsWith('/') && product.image !== '/paintings/no-image.jpg' ? (
          <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
        ) : (
          <div className="text-center text-gray-400">
            <div className="text-2xl mb-1">🎨</div>
            <p className="text-xs">10x10cm</p>
          </div>
        )}
      </div>

      <div className="p-3">
        <h3 className="font-bold text-sm mb-1 truncate">{product.title}</h3>
        <p className="text-gray-600 text-xs mb-2 line-clamp-1">{product.description}</p>

        <div className="mb-2 space-y-0 text-xs text-gray-600">
          <p>
            <span className="font-semibold">Material:</span> {product.material}
          </p>
          <p>
            <span className="font-semibold">Condition:</span> <span className="capitalize">{product.condition}</span>
          </p>
        </div>

        <div className="flex justify-between items-center mb-3">
          <span className="text-lg font-bold text-green-700">${product.price}</span>
          <span className={`text-xs px-2 py-1 rounded ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {product.inStock ? 'In Stock' : 'Out'}
          </span>
        </div>

        <div className="flex gap-2">
          <Link href={`/product/${product._id}`} className="flex-1 bg-green-100 text-green-700 py-1 rounded text-center text-sm font-semibold hover:bg-green-200 transition">
            Details
          </Link>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex-1 py-1 rounded text-sm font-semibold transition ${
              added
                ? 'bg-green-600 text-white'
                : product.inStock
                  ? 'bg-green-700 text-white hover:bg-green-800'
                  : 'bg-gray-300 text-gray-400 cursor-not-allowed'
            }`}
          >
            {added ? '✓' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}
