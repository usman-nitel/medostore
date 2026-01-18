// Categories
export const PRODUCT_CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home', 'Sports'];

// Order Status
export const ORDER_STATUS = {
  PROCESSING: 'processing',
  SHIPPING: 'shipping',
  DELIVERED: 'delivered',
} as const;

// User Roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  SELLER: 'seller',
} as const;

// Auth Modes
export const AUTH_MODES = {
  LOGIN: 'login',
  SIGNUP: 'signup',
} as const;

// WhatsApp Configuration
export const WHATSAPP_CONFIG = {
  PHONE: '2348001234567',
  BASE_URL: 'https://wa.me/',
};

// Price Configuration
export const PRICE_CONFIG = {
  CURRENCY: '$',
  DECIMAL_PLACES: 2,
};

// Pagination
export const PAGINATION = {
  ITEMS_PER_PAGE: 12,
  PRODUCTS_PER_PAGE: 12,
};

// Default Product Image
export const DEFAULT_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400';

// App Metadata
export const APP_METADATA = {
  NAME: 'Medo Stores',
  DESCRIPTION: 'Multi-vendor e-commerce marketplace',
  VERSION: '1.0.0',
};
