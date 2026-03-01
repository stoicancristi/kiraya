'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { addToCart } from '@/lib/cart';
import { useParams } from 'next/navigation';

export default function ProductDetail() {
  const params = useParams();
  const productId = params.id as string;
  const [product, setProduct] = useState<any>(null);
  const [relatedProducts, setRelatedProducts] = useState<any[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${productId}`);
        if (response.ok) {
          const prod = await response.json();
          setProduct(prod);

          // Fetch all products to find related ones
          const allRes = await fetch('/api/products');
          const allProducts = await allRes.json();
          const related = allProducts
            .filter((p: any) => p._id !== prod._id && p.material === prod.material)
            .slice(0, 3);
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const handleAddToCart = () => {
    addToCart(productId, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <Link href="/shop" className="text-green-700 hover:text-green-800">
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/shop" className="text-green-700 hover:text-green-800 mb-6 inline-block">
        ← Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 mb-12">
        {/* Image */}
        <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
          {product.image && product.image.startsWith('/') && product.image !== '/paintings/no-image.jpg' ? (
            <img src={product.image} alt={product.title} className="w-full h-full object-cover rounded-lg" />
          ) : (
            <div className="text-center text-gray-400">
              <div className="text-6xl mb-2">🎨</div>
              <p>10x10cm Painting</p>
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{product.title}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="bg-green-50 p-6 rounded-lg mb-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-gray-600 text-sm">Artist</p>
                <p className="font-semibold">{product.artist}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Year</p>
                <p className="font-semibold">{product.year}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Material</p>
                <p className="font-semibold">{product.material}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Condition</p>
                <p className="font-semibold capitalize">{product.condition}</p>
              </div>
            </div>
            <div className="border-t pt-4">
              <p className="text-gray-600 text-sm">Dimensions</p>
              <p className="font-semibold">{product.dimensions.width} x {product.dimensions.height} {product.dimensions.unit}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold text-green-700">${product.price}</span>
            <span className={`text-lg px-4 py-2 rounded ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
          </div>

          <div className="flex gap-4 mb-8">
            <input
              type="number"
              min="1"
              max={product.quantity}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-24 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              disabled={!product.inStock}
            />
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={`flex-1 py-3 rounded-lg font-bold text-white transition ${
                added
                  ? 'bg-green-600'
                  : product.inStock
                    ? 'bg-green-700 hover:bg-green-800'
                    : 'bg-gray-300 cursor-not-allowed'
              }`}
            >
              {added ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-blue-900 text-sm">
              <span className="font-semibold">Note:</span> Each painting is handmade and one-of-a-kind. Colors and details may vary slightly from the image.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Related Paintings</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <Link key={p._id} href={`/product/${p._id}`} className="hover:shadow-lg transition rounded-lg overflow-hidden">
                <div className="bg-gray-200 h-40 flex items-center justify-center">
                  <div className="text-center text-gray-400">
                    <div className="text-3xl mb-1">🎨</div>
                    <p className="text-xs">10x10cm</p>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm line-clamp-1">{p.title}</h3>
                  <p className="text-green-700 font-bold text-sm">${p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
