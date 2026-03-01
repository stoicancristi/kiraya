import Link from 'next/link';
import { db } from '@/lib/db';
import { ProductCard } from '@/components/ProductCard';

export default async function Home() {
  const featuredProducts = (await db.products.getAll()).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">🎨 Homemade Paintings</h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">Discover unique 10x10cm artworks from talented artists worldwide</p>
          <Link href="/shop" className="inline-block bg-white text-green-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-green-100 transition">
            Start Shopping
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="font-bold text-xl mb-2">Handmade Quality</h3>
            <p className="text-gray-600">Each painting is carefully crafted by talented artists with passion and dedication.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">📦</div>
            <h3 className="font-bold text-xl mb-2">Secure Packaging</h3>
            <p className="text-gray-600">Your artwork arrives safely with professional packaging and tracking.</p>
          </div>
          <div className="text-center">
            <div className="text-4xl mb-4">💝</div>
            <h3 className="font-bold text-xl mb-2">Perfect Gift</h3>
            <p className="text-gray-600">A unique present for art lovers, collectors, and home decorators.</p>
          </div>
        </div>

        {/* Featured Products */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Paintings</h2>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product as any} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/shop" className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition">
              View All Paintings
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-green-50 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Own a Piece of Art?</h2>
          <p className="text-gray-600 text-lg mb-8">Browse our collection of unique handmade paintings.</p>
          <Link href="/shop" className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition">
            Shop Now
          </Link>
        </div>
      </section>
    </div>
  );
}
