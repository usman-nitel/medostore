# Medo Marketplace

A modern, multi-vendor e-commerce marketplace platform built with React, TypeScript, and Tailwind CSS.

## Features

- **Customer Dashboard**: Browse products by category, search functionality, and shopping cart
- **Seller Dashboard**: Manage products, track orders, and monitor revenue
- **Authentication**: Login and signup with role selection (Customer/Seller)
- **Product Management**: Add, edit, and delete products (Seller only)
- **Shopping Cart**: Add to cart, manage quantities, and checkout
- **Order Management**: Track order status and history
- **WhatsApp Integration**: Place orders directly via WhatsApp
- **Sponsored Products**: Highlight premium products
- **Responsive Design**: Mobile-friendly interface

## Project Structure

```
medo/
├── src/
│   ├── components/
│   │   └── MedoMarketplace.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Technologies Used

- **React** 18.2.0 - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Features Breakdown

### Customer Features
- Browse products by category
- Search products
- View product details
- Add products to cart
- Manage cart items
- Checkout and place orders
- View order history and status
- WhatsApp order placement

### Seller Features
- Dashboard with key metrics
- Product inventory management
- Add new products
- Edit existing products
- Delete products
- View orders
- Revenue tracking

## Color Scheme

- Primary: Green (#22c55e, #10b981)
- Secondary: Blue, Orange, Purple
- Neutral: Gray shades

## License

MIT License

## Support

For support, please contact the development team.
