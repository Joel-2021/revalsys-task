import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { Button } from "@/components/Button";
import { formatCurrency, getProductById, getProducts } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return getProducts().map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return {
      title: "Product not found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | TechBazaar`,
      description: product.description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:items-start">
        <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-white/10 bg-slate-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="object-cover"
          />
        </div>
        <article>
          <p className="text-sm font-black uppercase tracking-widest text-teal-200">
            {product.category}
          </p>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-3xl font-black text-teal-200">
            {formatCurrency(product.price)}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {product.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <AddToCartButton product={product} />
            <Button href="/products" variant="secondary">Back to products</Button>
          </div>
          <section className="mt-10" aria-labelledby="specifications-heading">
            <h2 id="specifications-heading" className="text-2xl font-black text-white">
              Specifications
            </h2>
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div
                  key={key}
                  className="rounded-md border border-white/10 bg-white/[0.04] p-4"
                >
                  <dt className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    {key}
                  </dt>
                  <dd className="mt-2 font-semibold text-slate-100">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </article>
      </div>
    </section>
  );
}
