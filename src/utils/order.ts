import { Order, CartItem } from '../types';

/**
 * Generate order ID
 */
export const generateOrderId = (existingOrders: Order[]): number => {
  return existingOrders.length > 0
    ? Math.max(...existingOrders.map(o => o.id)) + 1
    : 1;
};

/**
 * Create order from cart items
 */
export const createOrder = (
  cartItems: CartItem[],
  existingOrders: Order[]
): Order => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  return {
    id: generateOrderId(existingOrders),
    date: new Date().toISOString().split('T')[0],
    total: parseFloat(total.toFixed(2)),
    status: 'processing',
    items: cartItems.map(item => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    })),
  };
};

/**
 * Format order date
 */
export const formatOrderDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * Get order status color
 */
export const getOrderStatusColor = (
  status: 'processing' | 'shipping' | 'delivered'
): string => {
  const colors: Record<string, string> = {
    processing: 'bg-blue-100 text-blue-700',
    shipping: 'bg-orange-100 text-orange-700',
    delivered: 'bg-green-100 text-green-700',
  };
  return colors[status] || 'bg-gray-100 text-gray-700';
};

/**
 * Generate WhatsApp message from cart
 */
export const generateWhatsAppMessage = (
  cartItems: CartItem[],
  total: number
): string => {
  const message = cartItems
    .map(i => `${i.name} - Qty: ${i.quantity} - $${(i.price * i.quantity).toFixed(2)}`)
    .join('%0A');
  
  return `Hello Medo Stores!%0A%0AI would like to place an order:%0A%0A${message}%0A%0ATotal: $${total.toFixed(2)}`;
};
