import { Product } from '../types';

/**
 * Filter products by search query and category
 */
export const filterProducts = (
  products: Product[],
  searchQuery: string,
  selectedCategory: string
): Product[] => {
  return products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
};

/**
 * Get products by category
 */
export const getProductsByCategory = (
  products: Product[],
  category: string
): Product[] => {
  if (category === 'all') return products;
  return products.filter(product => product.category === category);
};

/**
 * Sort products by price
 */
export const sortProductsByPrice = (
  products: Product[],
  order: 'asc' | 'desc' = 'asc'
): Product[] => {
  return [...products].sort((a, b) =>
    order === 'asc' ? a.price - b.price : b.price - a.price
  );
};

/**
 * Sort products by rating
 */
export const sortProductsByRating = (
  products: Product[],
  order: 'asc' | 'desc' = 'desc'
): Product[] => {
  return [...products].sort((a, b) =>
    order === 'desc' ? b.rating - a.rating : a.rating - b.rating
  );
};

/**
 * Get sponsored products
 */
export const getSponsoredProducts = (products: Product[]): Product[] => {
  return products.filter(product => product.isSponsored);
};

/**
 * Get products with low stock
 */
export const getLowStockProducts = (
  products: Product[],
  threshold: number = 10
): Product[] => {
  return products.filter(product => product.stock <= threshold);
};
