"use client";

import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/products";
import { useCart } from "@/store/cart-context";
import type { CartLine } from "@/types/product";

export function CartItem({ item }: { item: CartLine }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <article className="grid gap-4 rounded-md border border-white/10 bg-white/[0.04] p-4 sm:grid-cols-[120px_1fr_auto]">
      <div className="relative aspect-square overflow-hidden rounded-md bg-slate-900">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          sizes="120px"
          className="object-cover"
        />
      </div>
      <div>
        <Link
          href={`/products/${item.product.id}`}
          className="text-lg font-bold text-white hover:text-teal-200"
        >
          {item.product.name}
        </Link>
        <p className="mt-1 text-sm text-slate-400">{item.product.category}</p>
        <p className="mt-3 font-black text-teal-200">
          {formatCurrency(item.product.price)}
        </p>
      </div>
      <div className="flex items-center gap-3 sm:flex-col sm:items-end">
        <label className="flex items-center gap-2 text-sm text-slate-300">
          Qty
          <input
            type="number"
            min={1}
            value={item.quantity}
            onChange={(event) =>
              updateQuantity(item.product.id, Number(event.target.value))
            }
            className="h-10 w-20 rounded-md border border-white/10 bg-slate-950 px-3 text-white outline-none focus:border-teal-200/60"
          />
        </label>
        <button
          type="button"
          onClick={() => removeItem(item.product.id)}
          className="rounded-md px-3 py-2 text-sm font-semibold text-rose-200 hover:bg-rose-400/10"
        >
          Remove
        </button>
      </div>
    </article>
  );
}
