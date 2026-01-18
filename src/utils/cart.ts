import { Product, CartItem } from '../types';

/**
 * Calculate cart total
 */
export const calculateCartTotal = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

/**
 * Format price to currency
 */
export const formatPrice = (price: number, currency: string = '$'): string => {
  return `${currency}${price.toFixed(2)}`;
};

/**
 * Calculate cart count
 */
export const calculateCartCount = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

/**
 * Add item to cart or increase quantity
 */
export const addToCartHelper = (cart: CartItem[], product: Product): CartItem[] => {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    return cart.map(item =>
      item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
    );
  }
  return [...cart, { ...product, quantity: 1 }];
};

/**
 * Update item quantity in cart
 */
export const updateCartQuantity = (
  cart: CartItem[],
  productId: number,
  quantity: number
): CartItem[] => {
  if (quantity === 0) {
    return cart.filter(item => item.id !== productId);
  }
  return cart.map(item =>
    item.id === productId ? { ...item, quantity } : item
  );
};

/**
 * Remove item from cart
 */
export const removeFromCart = (cart: CartItem[], productId: number): CartItem[] => {
  return cart.filter(item => item.id !== productId);
};

/**
 * Clear entire cart
 */
export const clearCart = (): CartItem[] => {
  return [];
};
