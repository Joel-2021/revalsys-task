import { ProductGridSkeleton } from "@/components/ProductGridSkeleton";

export default function Loading() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="h-10 w-2/3 max-w-lg animate-pulse rounded bg-white/10" />
      <div className="mt-8">
        <ProductGridSkeleton />
      </div>
    </section>
  );
}
