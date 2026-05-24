import products from "@/data/products.json";
import type { Product } from "@/types/product";

export const allProducts: Product[] = products as unknown as Product[];

export function getProducts(): Product[] {
  return allProducts;
}

export function getFeaturedProducts(): Product[] {
  return allProducts.filter((product) => product.featured).slice(0, 3);
}

export function getProductById(id: string): Product | undefined {
  return allProducts.find((product) => product.id === id);
}

export function getCategories(): string[] {
  return Array.from(new Set(allProducts.map((product) => product.category))).sort();
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
