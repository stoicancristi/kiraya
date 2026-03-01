'use client';

import Link from 'next/link';
import { getCart, removeFromCart, updateCartItem, clearCart } from '@/lib/cart';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface CartProduct {
  _id: string;
  title: string;
  price: number;
  artist: string;
}

export default function Cart() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState(getCart());
  const [products, setProducts] = useState<Record<string, CartProduct>>({});
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const items = getCart();
        setCartItems(items);

        if (items.length > 0) {
          const response = await fetch('/api/products');
          const allProducts = await response.json();
          const productMap: Record<string, CartProduct> = {};
          allProducts.forEach((p: any) => {
            productMap[p._id] = p;
          });
          setProducts(productMap);
        }
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const cartWithProducts = cartItems
    .map((item) => ({
      ...item,
      product: products[item.productId],
    }))
    .filter((item) => item.product);

  const total = cartWithProducts.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0);

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
    setCartItems(getCart());
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemove(productId);
    } else {
      updateCartItem(productId, newQuantity);
      setCartItems(getCart());
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    const order = {
      items: cartItems,
      total,
      status: 'pending' as const,
      customerName: 'Customer',
      customerEmail: 'customer@example.com',
      shippingAddress: 'Address',
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });

      if (response.ok) {
        const createdOrder = await response.json();
        clearCart();
        router.push(`/order-confirmation/${createdOrder._id}`);
      }
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (cartWithProducts.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <div className="text-4xl mb-4">🛒</div>
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Start shopping to add paintings to your cart.</p>
        <Link href="/shop" className="inline-block bg-green-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p>Loading cart...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {cartWithProducts.map((item) => (
              <div key={item.productId} className="p-6 border-b last:border-b-0 flex gap-4">
                <div className="w-32 h-32 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <div className="text-center text-gray-400">
                    <div className="text-3xl mb-1">🎨</div>
                    <p className="text-xs">10x10cm</p>
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.product?.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">By {item.product?.artist}</p>
                  <p className="text-green-700 font-bold mb-4">${item.product?.price}</p>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center border rounded-lg">
                      <button onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)} className="px-3 py-1">
                        −
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => handleUpdateQuantity(item.productId, parseInt(e.target.value) || 1)}
                        className="w-12 text-center focus:outline-none"
                      />
                      <button onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)} className="px-3 py-1">
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => handleRemove(item.productId)}
                      className="text-red-600 hover:text-red-800 font-semibold text-sm"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold">${(item.product?.price ?? 0 * item.quantity).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-semibold">Free</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-green-700">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isCheckingOut}
              className="w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-800 transition disabled:bg-gray-400"
            >
              {isCheckingOut ? 'Processing...' : 'Checkout'}
            </button>

            <Link href="/shop" className="block text-center mt-4 text-green-700 hover:text-green-800 font-semibold">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
