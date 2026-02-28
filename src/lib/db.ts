// Simple in-memory database for products
// In production, use a real database like PostgreSQL or MongoDB

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  artist: string;
  condition: 'new' | 'good' | 'excellent';
  dimensions: {
    width: number;
    height: number;
    unit: 'cm';
  };
  material: string;
  year: number;
  inStock: boolean;
  quantity: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'shipped' | 'delivered';
  createdAt: Date;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
}

// In-memory storage (replace with real database)
let products: Product[] = [
  {
    id: '1',
    title: 'Sunset Over Mountains',
    description: 'A beautiful acrylic painting capturing the warm tones of a sunset over mountain peaks.',
    price: 45,
    image: '/paintings/sunset-mountains.jpg',
    artist: 'Sarah Johnson',
    condition: 'excellent',
    dimensions: { width: 10, height: 10, unit: 'cm' },
    material: 'Acrylic on canvas',
    year: 2024,
    inStock: true,
    quantity: 3,
  },
  {
    id: '2',
    title: 'Ocean Waves',
    description: 'Dynamic watercolor painting of ocean waves crashing on a sandy beach.',
    price: 50,
    image: '/paintings/ocean-waves.jpg',
    artist: 'John Smith',
    condition: 'excellent',
    dimensions: { width: 10, height: 10, unit: 'cm' },
    material: 'Watercolor on paper',
    year: 2024,
    inStock: true,
    quantity: 2,
  },
  {
    id: '3',
    title: 'Forest Path',
    description: 'Oil painting of a serene forest path with dappled sunlight.',
    price: 55,
    image: '/paintings/forest-path.jpg',
    artist: 'Emma Davis',
    condition: 'excellent',
    dimensions: { width: 10, height: 10, unit: 'cm' },
    material: 'Oil on canvas',
    year: 2023,
    inStock: true,
    quantity: 1,
  },
  {
    id: '4',
    title: 'Starry Night',
    description: 'A mesmerizing acrylic painting of a starry night sky.',
    price: 48,
    image: '/paintings/starry-night.jpg',
    artist: 'Michael Brown',
    condition: 'good',
    dimensions: { width: 10, height: 10, unit: 'cm' },
    material: 'Acrylic on canvas',
    year: 2024,
    inStock: true,
    quantity: 5,
  },
  {
    id: '5',
    title: 'Garden Flowers',
    description: 'Vibrant acrylic painting of colorful flowers in a garden setting.',
    price: 42,
    image: '/paintings/garden-flowers.jpg',
    artist: 'Lisa Anderson',
    condition: 'excellent',
    dimensions: { width: 10, height: 10, unit: 'cm' },
    material: 'Acrylic on canvas',
    year: 2024,
    inStock: true,
    quantity: 4,
  },
];

let orders: Order[] = [];

export const db = {
  products: {
    getAll: () => products,
    getById: (id: string) => products.find((p) => p.id === id),
    create: (product: Omit<Product, 'id'>) => {
      const newProduct = { ...product, id: Date.now().toString() };
      products.push(newProduct);
      return newProduct;
    },
    update: (id: string, updates: Partial<Product>) => {
      const index = products.findIndex((p) => p.id === id);
      if (index === -1) return null;
      products[index] = { ...products[index], ...updates };
      return products[index];
    },
    delete: (id: string) => {
      const index = products.findIndex((p) => p.id === id);
      if (index === -1) return false;
      products.splice(index, 1);
      return true;
    },
  },
  orders: {
    getAll: () => orders,
    getById: (id: string) => orders.find((o) => o.id === id),
    create: (order: Omit<Order, 'id' | 'createdAt'>) => {
      const newOrder = {
        ...order,
        id: Date.now().toString(),
        createdAt: new Date(),
      };
      orders.push(newOrder);
      return newOrder;
    },
    update: (id: string, updates: Partial<Order>) => {
      const index = orders.findIndex((o) => o.id === id);
      if (index === -1) return null;
      orders[index] = { ...orders[index], ...updates };
      return orders[index];
    },
  },
};
