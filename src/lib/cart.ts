import { CartItem } from './db';

const CART_KEY = 'painting-shop-cart';

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
}

export function setCart(cart: CartItem[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function addToCart(productId: string, quantity: number = 1) {
  const cart = getCart();
  const existingItem = cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ productId, quantity });
  }

  setCart(cart);
  return cart;
}

export function removeFromCart(productId: string) {
  const cart = getCart();
  const filtered = cart.filter((item) => item.productId !== productId);
  setCart(filtered);
  return filtered;
}

export function updateCartItem(productId: string, quantity: number) {
  const cart = getCart();
  const item = cart.find((i) => i.productId === productId);
  if (item) {
    item.quantity = quantity;
  }
  setCart(cart);
  return cart;
}

export function clearCart() {
  setCart([]);
}
