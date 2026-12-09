import productsJson from '../data/products.json';
import categoriesJson from '../data/categories.json';
import brandsJson from '../data/brands.json';
import type { Product } from './types';

export const products = productsJson as Product[];
export const categories = categoriesJson;
export const brands = brandsJson;

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategoryName(categoryId: string): string {
  return categories.find((category) => category.id === categoryId)?.name ?? 'Supplement';
}

export function getBrandName(brandId: string): string {
  return brands.find((brand) => brand.id === brandId)?.name ?? 'Trusted brand';
}
