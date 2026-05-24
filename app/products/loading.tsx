import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

export default function ProductsLoading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-5 w-28 animate-pulse rounded bg-white/10" />
      <div className="mt-4 h-12 w-full max-w-xl animate-pulse rounded bg-white/10" />
      <div className="mt-10 grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="h-72 animate-pulse rounded-md bg-white/10" />
        <ProductGridSkeleton />
      </div>
    </section>
  );
}
