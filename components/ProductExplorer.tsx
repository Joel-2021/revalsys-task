"use client";

import { useMemo, useState } from "react";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import type { Product } from "@/types/product";

export function ProductExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [category, products, query]);

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <FilterSidebar
        categories={categories}
        selectedCategory={category}
        onChange={setCategory}
      />
      <section aria-labelledby="product-results">
        <SearchBar value={query} onChange={setQuery} />
        <div className="mt-4 flex items-center justify-between gap-4 text-sm text-slate-400">
          <h2 id="product-results" className="font-semibold text-slate-200">
            {filteredProducts.length} products found
          </h2>
          <p>{category === "All" ? "All categories" : category}</p>
        </div>
        {filteredProducts.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-md border border-white/10 bg-white/[0.04] p-10 text-center">
            <p className="text-lg font-bold text-white">No gadgets found</p>
            <p className="mt-2 text-sm text-slate-400">
              Try a different search term or category.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
