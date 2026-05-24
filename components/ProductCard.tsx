import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/products";
import type { Product } from "@/types/product";
import { AddToCartButton } from "@/components/AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group overflow-hidden rounded-md border border-white/10 bg-white/[0.04] shadow-xl shadow-black/20">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <span className="absolute left-3 top-3 rounded-md bg-slate-950/80 px-3 py-1 text-xs font-bold text-teal-100 backdrop-blur">
            {product.category}
          </span>
        </div>
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white">
              <Link href={`/products/${product.id}`} className="hover:text-teal-200">
                {product.name}
              </Link>
            </h2>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">
              {product.description}
            </p>
          </div>
          <p className="text-lg font-black text-teal-200">
            {formatCurrency(product.price)}
          </p>
        </div>
        <div className="mt-5 flex gap-3">
          <Link
            href={`/products/${product.id}`}
            className="inline-flex min-h-10 flex-1 items-center justify-center rounded-md border border-white/15 px-4 text-sm font-bold text-white hover:bg-white/10"
          >
            Details
          </Link>
          <AddToCartButton product={product} compact />
        </div>
      </div>
    </article>
  );
}
