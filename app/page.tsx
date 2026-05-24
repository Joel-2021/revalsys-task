import Image from "next/image";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <section className="hero-gradient relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-teal-200">
              Premium Tech Gadgets
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
              Future-ready gear for sharper everyday living.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Discover refined audio, wearable intelligence, creator tools, and
              smart home essentials selected for performance and design.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/products">Shop collection</Button>
              <Button href="/about" variant="secondary">Why TechBazaar</Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-white/10 bg-slate-900 shadow-2xl shadow-black/40">
              <Image
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85"
                alt="Premium tech gadgets arranged on a desk"
                fill
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            ["48h", "dispatch on stocked products"],
            ["2 years", "coverage on every device"],
            ["24/7", "priority product support"],
          ].map(([value, label]) => (
            <div key={value}>
              <p className="text-3xl font-black text-teal-200">{value}</p>
              <p className="mt-1 text-sm text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
              Featured
            </p>
            <h2 className="mt-3 text-3xl font-black text-white">
              Best picks this week
            </h2>
          </div>
          <Button href="/products" variant="secondary">View all products</Button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-md border border-teal-200/20 bg-teal-300 p-8 text-slate-950 md:p-10">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-3xl font-black">Upgrade your setup today.</h2>
              <p className="mt-2 max-w-2xl text-sm font-semibold text-slate-800">
                Build a smarter desk, studio, or connected home with curated devices
                from TechBazaar.
              </p>
            </div>
            <Button href="/contact" variant="secondary" className="border-slate-950/20 bg-slate-950 text-white hover:bg-slate-800">
              Talk to an expert
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
