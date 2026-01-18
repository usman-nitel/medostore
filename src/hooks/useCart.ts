import { useState, useCallback } from 'react';
import { CartItem, Product } from '../types';
import {
  addToCartHelper,
  updateCartQuantity,
  removeFromCart,
  calculateCartTotal,
  calculateCartCount,
} from '../utils/cart';

/**
 * Custom hook for cart management
 */
export const useCart = (initialCart: CartItem[] = []) => {
  const [cart, setCart] = useState<CartItem[]>(initialCart);

  const addToCart = useCallback((product: Product) => {
    setCart(prevCart => addToCartHelper(prevCart, product));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    setCart(prevCart => updateCartQuantity(prevCart, productId, quantity));
  }, []);

  const removeItem = useCallback((productId: number) => {
    setCart(prevCart => removeFromCart(prevCart, productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const total = calculateCartTotal(cart);
  const count = calculateCartCount(cart);

  return {
    cart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    total,
    count,
    isEmpty: cart.length === 0,
  };
};
