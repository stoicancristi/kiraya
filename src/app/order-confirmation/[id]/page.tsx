'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function OrderConfirmation() {
  const params = useParams();
  const orderId = params.id as string;
  const [order, setOrder] = useState<any>(null);
  const [cartProducts, setCartProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/orders`);
        if (response.ok) {
          const orders = await response.json();
          const foundOrder = orders.find(
            (o: any) => o._id === orderId || o.id === orderId
          );
          if (foundOrder) {
            setOrder(foundOrder);

            // Map products
            const products = foundOrder.items.map((item: any) => ({
              ...item,
              productId: item.productId || item.product?._id,
            }));
            setCartProducts(products);
          }
        }
      } catch (error) {
        console.error('Failed to fetch order:', error);
      } finally {
        setLoading(false);
      }
    };

    if (orderId) {
      fetchOrder();
    }
  }, [orderId]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <p>Loading order...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
        <Link href="/shop" className="text-green-700 hover:text-green-800">
          Back to Shop
        </Link>
      </div>
    );
  }


  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">✓</div>
          <h1 className="text-4xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-gray-600">Thank you for your purchase. Your order has been received.</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="mb-6 pb-6 border-b">
            <p className="text-gray-600 text-sm mb-2">Order ID</p>
            <p className="font-mono text-lg">{order._id || order.id}</p>
          </div>

          <h2 className="text-2xl font-bold mb-4">Order Items</h2>
          <div className="space-y-4 mb-6">
            {order.items.map((item: any) => (
              <div key={item.productId} className="flex justify-between items-center pb-4 border-b">
                <div>
                  <p className="font-semibold">{item.title || 'Product'}</p>
                  <p className="text-gray-600 text-sm">Qty: {item.quantity}</p>
                </div>
                <p className="font-bold text-lg">${((item.price || 0) * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="bg-green-50 p-6 rounded-lg mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span>${(order.total - 0).toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-4 pb-4 border-b">
              <span className="text-gray-600">Shipping</span>
              <span className="text-green-600 font-semibold">Free</span>
            </div>
            <div className="flex justify-between items-center text-2xl font-bold text-green-700">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-8">
            <p className="text-blue-900 text-sm">
              <span className="font-semibold">Order Status:</span> {order.status || 'Pending'}
            </p>
            <p className="text-blue-900 text-sm mt-2">
              You will receive an email confirmation shortly with tracking information.
            </p>
          </div>

          <div className="space-y-3">
            <Link href="/shop" className="block w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-800 transition text-center">
              Continue Shopping
            </Link>
            <Link href="/" className="block w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-200 transition text-center">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
