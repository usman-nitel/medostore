# Getting Started with Medo Marketplace

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will automatically open at `http://localhost:3000`

### 3. You're Ready!
- **Customer Mode**: Click Login, then use customer features
- **Seller Mode**: Login and click "Switch to Seller"

---

## Project Overview

Medo Marketplace is a full-featured e-commerce platform with:
- ✅ 450+ lines of React component code
- ✅ TypeScript for type safety
- ✅ Tailwind CSS for styling
- ✅ Complete UI/UX
- ✅ Utility functions for business logic
- ✅ Custom React hooks

---

## Folder Structure Explained

```
src/
├── components/       → React components
├── constants/       → App-wide constants
├── hooks/           → Custom React hooks
├── types/           → TypeScript definitions
├── utils/           → Helper functions
├── App.tsx          → Root component
├── main.tsx         → Entry point
└── index.css        → Global styles
```

---

## Testing the Features

### Customer Features

1. **Browse Products**
   - See products on home page
   - Click category buttons to filter
   - Use search bar to find products

2. **Shopping Cart**
   - Click "Add" button on products
   - Click cart icon to view items
   - Adjust quantities or remove items

3. **Checkout**
   - Click "Checkout" button
   - Order is placed and appears in "My Orders"
   - Or click "Order via WhatsApp"

4. **Order Tracking**
   - Click "My Orders" in navbar
   - See order status with icons
   - View order details and total

### Seller Features

1. **Switch to Seller Mode**
   - Click "Switch to Seller" button
   - Now see "Dashboard" instead of "Browse"

2. **Dashboard**
   - View 4 metric cards
   - See all your products in table

3. **Add Product**
   - Click "Add Product" button
   - Fill in all fields
   - Click "Add"

4. **Edit Product**
   - Click edit icon in product table
   - Modify details
   - Click "Update"

5. **Delete Product**
   - Click trash icon in product table
   - Confirm deletion

---

## Available Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

---

## Key Files to Understand

### Main Component
- **`src/components/MedoMarketplace.tsx`** (457 lines)
  - Entire app in one component
  - All state management
  - All UI rendering

### Utilities
- **`src/utils/cart.ts`** - Shopping cart functions
- **`src/utils/product.ts`** - Product filtering & sorting
- **`src/utils/order.ts`** - Order management

### Types
- **`src/types/index.ts`** - TypeScript interfaces for data

### Configuration
- **`vite.config.ts`** - Build configuration
- **`tailwind.config.js`** - Styling configuration
- **`tsconfig.json`** - TypeScript settings

---

## Example: Adding a New Feature

### Add a New Utility Function

1. Create function in `src/utils/product.ts`:
```typescript
export const getTopRatedProducts = (products: Product[]): Product[] => {
  return products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
};
```

2. Use in component:
```typescript
import { getTopRatedProducts } from './utils/product';

const topProducts = getTopRatedProducts(products);
```

### Add a Custom Hook

1. Create `src/hooks/useProducts.ts`:
```typescript
import { useState } from 'react';
import { Product } from '../types';

export const useProducts = (initialProducts: Product[]) => {
  const [products, setProducts] = useState(initialProducts);
  
  // Add methods here
  
  return { products, setProducts };
};
```

2. Use in component:
```typescript
const { products, setProducts } = useProducts(initialData);
```

---

## Styling with Tailwind CSS

### Common Classes Used
```jsx
// Layout
<div className="flex items-center justify-between">
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">

// Spacing
<div className="p-4 mb-6 px-4 py-2">

// Colors
<div className="bg-green-500 text-white">
<button className="bg-gradient-to-r from-green-500 to-emerald-500">

// Typography
<h1 className="text-2xl font-bold">
<p className="text-sm text-gray-500">

// Responsive
<div className="hidden lg:flex">
<div className="text-center lg:text-left">
```

---

## TypeScript Tips

### Define Props
```typescript
interface Props {
  product: Product;
  onAddCart: (product: Product) => void;
}

const ProductCard: React.FC<Props> = ({ product, onAddCart }) => {
  // ...
};
```

### Use Constants
```typescript
import { PRODUCT_CATEGORIES, ORDER_STATUS } from '../constants';

// Use type-safe constants
const categories = PRODUCT_CATEGORIES;
const status = ORDER_STATUS.DELIVERED;
```

### Import Types
```typescript
import { Product, Order, CartItem } from '../types';

const handleOrder = (items: CartItem[]): Order => {
  // Type-safe function
};
```

---

## Debugging Tips

### 1. Check Browser Console
```bash
# Look for errors in F12 → Console tab
```

### 2. Use React DevTools
- Install React DevTools browser extension
- Inspect component state
- Check prop values

### 3. Add Console Logs
```typescript
const addToCart = (product) => {
  console.log('Adding to cart:', product);
  setCart([...cart, product]);
};
```

### 4. Check Network Tab
- F12 → Network tab
- See API calls (if connected)

---

## Performance Tips

### 1. Memoization (for future)
```typescript
import { memo } from 'react';

const ProductCard = memo(({ product }) => {
  return <div>{product.name}</div>;
});
```

### 2. Lazy Loading (for future)
```typescript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./Dashboard'));

<Suspense fallback={<div>Loading...</div>}>
  <Dashboard />
</Suspense>
```

---

## Common Issues & Solutions

### Issue: Port 3000 already in use
**Solution:**
```bash
# Change port in vite.config.ts
export default {
  server: {
    port: 3001,  // Change this
  },
};
```

### Issue: TypeScript errors
**Solution:**
```bash
# Check TypeScript errors
npx tsc --noEmit

# Fix with ESLint
npm run lint
```

### Issue: Styles not applying
**Solution:**
1. Check Tailwind config includes your files
2. Rebuild with `npm run dev`
3. Clear browser cache (Ctrl+Shift+Delete)

---

## Next Steps

1. ✅ Run the app locally
2. ✅ Test all features as customer & seller
3. ✅ Review component code
4. ✅ Explore utility functions
5. ✅ Study TypeScript types
6. ✅ Add your own features
7. ✅ Connect to backend API
8. ✅ Deploy to production

---

## Resources

- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [Lucide Icons](https://lucide.dev)

---

## Support

- 📖 Check DOCUMENTATION.md for detailed info
- 🐛 Check console for errors
- 💡 Read code comments in MedoMarketplace.tsx
- 🚀 Deploy when ready!

---

**Happy Coding! 🎉**
