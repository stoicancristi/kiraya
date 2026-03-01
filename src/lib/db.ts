import { connectDB } from './mongodb';
import { Product as ProductModel, Order as OrderModel } from './models';

export interface Product {
  _id?: string;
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
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  _id?: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'completed' | 'shipped' | 'delivered';
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Seed database with initial products if empty
async function seedDatabase() {
  try {
    await connectDB();
    const count = await ProductModel.countDocuments();
    
    if (count === 0) {
      const initialProducts = [
        {
          title: 'Sunset Over Mountains',
          description: 'A beautiful acrylic painting capturing the warm tones of a sunset over mountain peaks.',
          price: 45,
          image: '/paintings/sunset-mountains.jpg',
          artist: 'Sarah Johnson',
          condition: 'excellent',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Acrylic on canvas',
          year: 2024,
          inStock: true,
          quantity: 3,
        },
        {
          title: 'Ocean Waves',
          description: 'Dynamic watercolor painting of ocean waves crashing on a sandy beach.',
          price: 50,
          image: '/paintings/ocean-waves.jpg',
          artist: 'John Smith',
          condition: 'excellent',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Watercolor on paper',
          year: 2024,
          inStock: true,
          quantity: 2,
        },
        {
          title: 'Forest Path',
          description: 'Oil painting of a serene forest path with dappled sunlight.',
          price: 55,
          image: '/paintings/forest-path.jpg',
          artist: 'Emma Davis',
          condition: 'excellent',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Oil on canvas',
          year: 2023,
          inStock: true,
          quantity: 1,
        },
        {
          title: 'Starry Night',
          description: 'A mesmerizing acrylic painting of a starry night sky.',
          price: 48,
          image: '/paintings/starry-night.jpg',
          artist: 'Michael Brown',
          condition: 'good',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Acrylic on canvas',
          year: 2024,
          inStock: true,
          quantity: 5,
        },
        {
          title: 'Garden Flowers',
          description: 'Vibrant acrylic painting of colorful flowers in a garden setting.',
          price: 42,
          image: '/paintings/garden-flowers.jpg',
          artist: 'Lisa Anderson',
          condition: 'excellent',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Acrylic on canvas',
          year: 2024,
          inStock: true,
          quantity: 4,
        },
      ];

      await ProductModel.insertMany(initialProducts);
      console.log('Database seeded with initial products');
    }
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

export const db = {
  products: {
    getAll: async () => {
      await connectDB();
      const products = await ProductModel.find({}).lean();
      return products.map(p => ({ ...p, _id: p._id?.toString() })) as (Product & { _id: string })[];
    },
    getById: async (id: string) => {
      await connectDB();
      const product = await ProductModel.findById(id).lean();
      return product as Product | null;
    },
    create: async (product: Omit<Product, '_id'>) => {
      await connectDB();
      const newProduct = await ProductModel.create(product);
      return newProduct.toObject() as Product;
    },
    update: async (id: string, updates: Partial<Product>) => {
      await connectDB();
      const product = await ProductModel.findByIdAndUpdate(id, updates, { new: true }).lean();
      return product as Product | null;
    },
    delete: async (id: string) => {
      await connectDB();
      const result = await ProductModel.findByIdAndDelete(id);
      return !!result;
    },
  },
  orders: {
    getAll: async () => {
      await connectDB();
      const orders = await OrderModel.find({}).lean();
      return orders as Order[];
    },
    getById: async (id: string) => {
      await connectDB();
      const order = await OrderModel.findById(id).lean();
      return order as Order | null;
    },
    create: async (order: Omit<Order, '_id' | 'createdAt' | 'updatedAt'>) => {
      await connectDB();
      const newOrder = await OrderModel.create(order);
      return newOrder.toObject() as Order;
    },
    update: async (id: string, updates: Partial<Order>) => {
      await connectDB();
      const order = await OrderModel.findByIdAndUpdate(id, updates, { new: true }).lean();
      return order as Order | null;
    },
  },
};

// Initialize database on module load
seedDatabase().catch(console.error);

