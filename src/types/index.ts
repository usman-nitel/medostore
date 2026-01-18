// Product Type Definition
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  stock: number;
  seller: string;
  rating: number;
  reviews: number;
  isSponsored?: boolean;
}

// Cart Item Type Definition
export interface CartItem extends Product {
  quantity: number;
}

// Order Type Definition
export interface Order {
  id: number;
  date: string;
  total: number;
  status: 'processing' | 'shipping' | 'delivered';
  items: OrderItem[];
}

// Order Item Type Definition
export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

// User Type Definition
export interface User {
  id: number;
  email: string;
  role: 'customer' | 'seller';
  name?: string;
}

// Auth State Type Definition
export interface AuthState {
  isLoggedIn: boolean;
  user?: User;
  token?: string;
}
