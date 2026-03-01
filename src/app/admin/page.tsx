'use client';

import { useState, useEffect } from 'react';

export default function Admin() {
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: 0,
    artist: '',
    material: 'Acrylic on canvas',
    year: new Date().getFullYear(),
    quantity: 1,
    condition: 'excellent' as const,
  });
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [productsRes, ordersRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/orders'),
      ]);

      if (productsRes.ok) {
        const prods = await productsRes.json();
        setProducts(prods);
      }

      if (ordersRes.ok) {
        const ords = await ordersRes.json();
        setOrders(ords);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async () => {
    if (!newProduct.title || !newProduct.artist) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newProduct,
          image: '/paintings/no-image.jpg',
          inStock: true,
          dimensions: { width: 10, height: 10, unit: 'cm' },
        }),
      });

      if (response.ok) {
        const createdProduct = await response.json();
        setProducts([...products, createdProduct]);
        setNewProduct({
          title: '',
          description: '',
          price: 0,
          artist: '',
          material: 'Acrylic on canvas',
          year: new Date().getFullYear(),
          quantity: 1,
          condition: 'excellent',
        });
        alert('Product added successfully!');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product');
    }
  };
        });
        alert('Product added successfully!');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Failed to add product');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure?')) return;

    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (response.ok) {
        setProducts(products.filter((p) => p.id !== id));
      }
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-yellow-100 border border-yellow-500 text-yellow-800 p-4 rounded-lg mb-8">
        <p className="font-semibold">⚠️ Admin Panel (Demo)</p>
        <p className="text-sm">This is a demo admin panel. In production, add authentication and proper authorization.</p>
      </div>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-6 py-2 rounded-lg font-bold transition ${
            activeTab === 'products' ? 'bg-green-700 text-white' : 'bg-white border border-green-700 text-green-700'
          }`}
        >
          Products ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-6 py-2 rounded-lg font-bold transition ${
            activeTab === 'orders' ? 'bg-green-700 text-white' : 'bg-white border border-green-700 text-green-700'
          }`}
        >
          Orders ({orders.length})
        </button>
      </div>

      {/* Products Tab */}
      {activeTab === 'products' && (
        <div>
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Add New Painting</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Title"
                value={newProduct.title}
                onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
              />
              <textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700 h-24"
              />
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Artist Name"
                  value={newProduct.artist}
                  onChange={(e) => setNewProduct({ ...newProduct, artist: e.target.value })}
                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-700"
                />
                <input
                  type="number"
                  placeholder="Price ($)"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: parseFloat(e.target.value) || 0 })}
                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                <select
                  value={newProduct.material}
                  onChange={(e) => setNewProduct({ ...newProduct, material: e.target.value })}
                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                >
                  <option>Acrylic on canvas</option>
                  <option>Oil on canvas</option>
                  <option>Watercolor on paper</option>
                  <option>Mixed media</option>
                </select>
                <input
                  type="number"
                  placeholder="Year"
                  value={newProduct.year}
                  onChange={(e) => setNewProduct({ ...newProduct, year: parseInt(e.target.value) || new Date().getFullYear() })}
                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  value={newProduct.quantity}
                  onChange={(e) => setNewProduct({ ...newProduct, quantity: parseInt(e.target.value) || 1 })}
                  className="p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <button
                onClick={handleAddProduct}
                className="w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-800 transition"
              >
                Add Painting
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-md">
              <thead className="bg-amber-700 text-white">
                <tr>
                  <th className="p-4 text-left">Title</th>
                  <th className="p-4 text-left">Artist</th>
                  <th className="p-4 text-left">Price</th>
                  <th className="p-4 text-left">Stock</th>
                  <th className="p-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id} className="border-b hover:bg-gray-50">
                    <td className="p-4 font-semibold">{product.title}</td>
                    <td className="p-4">{product.artist}</td>
                    <td className="p-4">${product.price}</td>
                    <td className="p-4">{product.quantity}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600 hover:text-red-800 font-semibold"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div>
          {orders.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <p>No orders yet</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg shadow-md">
                <thead className="bg-amber-700 text-white">
                  <tr>
                    <th className="p-4 text-left">Order ID</th>
                    <th className="p-4 text-left">Items</th>
                    <th className="p-4 text-left">Total</th>
                    <th className="p-4 text-left">Status</th>
                    <th className="p-4 text-left">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="p-4 font-mono text-sm">{order.id}</td>
                      <td className="p-4">{order.items.length}</td>
                      <td className="p-4 font-bold">${order.total.toFixed(2)}</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-sm">{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
