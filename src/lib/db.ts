import { connectDB } from './mongodb';
import { Product as ProductModel, Order as OrderModel } from './models';

export interface Product {
  _id?: string;
  title: string;
  description: string;
  price: number;
  image: string;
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
    // Always reseed with fresh data (without artist field)
    await ProductModel.deleteMany({});
    
    const initialProducts = [
        {
          title: 'Sunset Child',
          description: 'A beautiful handmade acrylic painting capturing a child playing at sunset.',
          price: 50,
          image: '/paintings/sunset_child.heic',
          condition: 'excellent',
          dimensions: { width: 10, height: 10, unit: 'cm' as const },
          material: 'Acrylic on canvas',
          year: 2024,
          inStock: true,
          quantity: 3,
        },
      ];

      await ProductModel.insertMany(initialProducts);
      console.log('Database seeded with initial products');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
}

export const db = {
  products: {
    getAll: async () => {
      await connectDB();
      const products = await ProductModel.find({}).select('-artist').lean();
      return products.map(p => ({ ...p, _id: p._id?.toString() })) as (Product & { _id: string })[];
    },
    getById: async (id: string) => {
      await connectDB();
      const product = await ProductModel.findById(id).select('-artist').lean();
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

