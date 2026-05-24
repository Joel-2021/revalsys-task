import type { Metadata } from "next";
import { ProductExplorer } from "@/components/ProductExplorer";
import { getCategories, getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse TechBazaar's catalog of premium headphones, wearables, cameras, smart home tech, and accessories.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
          Catalog
        </p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Premium gadgets, ready to compare.
        </h1>
        <p className="mt-4 text-slate-400">
          Search the collection or filter by category to find your next daily
          driver.
        </p>
      </div>
      <div className="mt-10">
        <ProductExplorer products={getProducts()} categories={getCategories()} />
      </div>
    </section>
  );
}
