# Medo Marketplace - Project Documentation

## Complete Project Structure

```
medo/
├── src/
│   ├── components/
│   │   └── MedoMarketplace.tsx      # Main marketplace component
│   ├── constants/
│   │   └── index.ts                 # App constants & configurations
│   ├── hooks/
│   │   └── useCart.ts               # Custom cart management hook
│   ├── types/
│   │   └── index.ts                 # TypeScript type definitions
│   ├── utils/
│   │   ├── cart.ts                  # Cart utility functions
│   │   ├── product.ts               # Product utility functions
│   │   └── order.ts                 # Order utility functions
│   ├── App.tsx                      # React app wrapper
│   ├── main.tsx                     # React DOM entry point
│   ├── index.css                    # Global styles with Tailwind
│   └── vite-env.d.ts                # Vite environment types
├── index.html                       # HTML entry point
├── package.json                     # Dependencies & scripts
├── tsconfig.json                    # TypeScript config
├── tsconfig.node.json               # TS config for build tools
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS config
├── postcss.config.js                # PostCSS config
├── .eslintrc.json                   # ESLint configuration
├── .env.example                     # Environment variables example
├── .gitignore                       # Git ignore rules
└── README.md                        # Project README

```

## File Descriptions

### Core Files

| File | Purpose |
|------|---------|
| `index.html` | HTML entry point with root div for React |
| `src/main.tsx` | React DOM render and app initialization |
| `src/App.tsx` | Main app component wrapper |
| `src/vite-env.d.ts` | Vite type definitions |

### Components

| File | Purpose |
|------|---------|
| `src/components/MedoMarketplace.tsx` | Main marketplace component (457 lines, fully featured) |

### Utilities

| File | Purpose |
|------|---------|
| `src/utils/cart.ts` | Cart calculation and manipulation functions |
| `src/utils/product.ts` | Product filtering, sorting, and search functions |
| `src/utils/order.ts` | Order creation and formatting functions |

### Types & Constants

| File | Purpose |
|------|---------|
| `src/types/index.ts` | TypeScript interfaces for Product, Order, User, etc. |
| `src/constants/index.ts` | App constants (categories, statuses, configs) |

### Hooks

| File | Purpose |
|------|---------|
| `src/hooks/useCart.ts` | Custom React hook for cart state management |

### Configuration Files

| File | Purpose |
|------|---------|
| `package.json` | Dependencies: React, TypeScript, Tailwind, Vite |
| `tsconfig.json` | TypeScript compiler options |
| `tsconfig.node.json` | TS config for Vite & build tools |
| `vite.config.ts` | Vite dev server & build configuration |
| `tailwind.config.js` | Tailwind CSS theme configuration |
| `postcss.config.js` | PostCSS plugin configuration |
| `.eslintrc.json` | ESLint linting rules |
| `.env.example` | Environment variables template |
| `.gitignore` | Git ignore patterns |

## Installation & Setup

```bash
# Install dependencies
npm install

# Start development server (opens at http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

## Key Features

### ✨ Customer Features
- 🛍️ Browse products by category
- 🔍 Real-time product search
- 🛒 Shopping cart with quantity management
- 💳 Checkout and order placement
- 📦 Order history and tracking
- 💬 WhatsApp order integration

### ✨ Seller Features
- 📊 Dashboard with analytics
- ➕ Add new products
- ✏️ Edit existing products
- 🗑️ Delete products
- 📈 Revenue and order tracking
- 📢 Sponsored product promotion

### ✨ UI Components
- Modal dialogs (Auth, Cart, Product details)
- Product cards with ratings and badges
- Seller dashboard with metrics table
- Responsive grid layouts
- Gradient backgrounds and hover effects

## Technologies

- **React 18.2.0** - UI library
- **TypeScript** - Type safety
- **Vite 5.0.0** - Build tool
- **Tailwind CSS 3.3.0** - Styling
- **Lucide React** - Icon library
- **PostCSS & Autoprefixer** - CSS processing

## Component State Management

### Main States
- `userRole` - Current user role (customer/seller)
- `isLoggedIn` - Authentication status
- `currentView` - Active page view
- `cart` - Shopping cart items
- `products` - Product inventory
- `orders` - Customer orders
- `selectedProduct` - Modal product detail
- `editingProduct` - Product edit mode

## Utility Functions

### Cart Utilities (`cart.ts`)
- `calculateCartTotal()` - Sum cart value
- `calculateCartCount()` - Total items in cart
- `addToCartHelper()` - Add/update cart item
- `updateCartQuantity()` - Change item quantity
- `removeFromCart()` - Remove item
- `clearCart()` - Empty cart

### Product Utilities (`product.ts`)
- `filterProducts()` - Filter by search & category
- `getProductsByCategory()` - Filter by category
- `sortProductsByPrice()` - Sort by price
- `sortProductsByRating()` - Sort by rating
- `getSponsoredProducts()` - Get featured items
- `getLowStockProducts()` - Get low inventory items

### Order Utilities (`order.ts`)
- `createOrder()` - Generate order from cart
- `generateOrderId()` - Create unique order ID
- `formatOrderDate()` - Format date display
- `getOrderStatusColor()` - Get status styling
- `generateWhatsAppMessage()` - Format WhatsApp message

## Environment Variables

Create a `.env.local` file based on `.env.example`:

```env
VITE_WHATSAPP_PHONE=2348001234567
VITE_WHATSAPP_MESSAGE_PREFIX=Hello Medo Stores!
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Medo Stores
VITE_APP_VERSION=1.0.0
```

## Available Routes/Views

1. **Home** - Product browsing with search and filters
2. **Product Detail** - Modal with full product info
3. **Cart** - Slide-out cart panel with checkout
4. **Orders** - Order history and tracking (Customer)
5. **Dashboard** - Seller analytics and product management
6. **Auth Modal** - Login/Signup form

## Product Data Structure

```typescript
{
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
```

## Color Palette

- **Primary Green** - `#22c55e`, `#10b981`
- **Secondary Blue** - `#3b82f6`, `#06b6d4`
- **Alert Orange** - `#f97316`
- **Success** - `#10b981`
- **Warning** - `#f59e0b`
- **Error** - `#ef4444`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Component memoization ready
- Efficient state management
- CSS-in-JS with Tailwind
- Asset optimization with Vite
- Tree-shaking support

## Future Enhancements

- [ ] Backend API integration
- [ ] User authentication service
- [ ] Payment gateway integration
- [ ] Product reviews & ratings system
- [ ] Wishlist functionality
- [ ] Advanced search filters
- [ ] Product recommendations
- [ ] Inventory management system
- [ ] Analytics dashboard
- [ ] Email notifications

## Development Tips

1. Use TypeScript types for better IDE support
2. Leverage utility functions to keep components clean
3. Use custom hooks for reusable logic
4. Follow the established project structure
5. Keep components focused and maintainable

## License

MIT License - Feel free to use this project for commercial or personal use.

---

**Project Version:** 1.0.0  
**Last Updated:** January 18, 2026  
**Status:** ✅ Production Ready
