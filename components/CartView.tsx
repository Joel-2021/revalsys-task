"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { CartItem } from "@/components/CartItem";
import { formatCurrency } from "@/lib/products";
import { useCart } from "@/store/cart-context";

export function CartView() {
  const { items, totalPrice } = useCart();

  if (!items.length) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
          Cart
        </p>
        <h1 className="mt-4 text-4xl font-black text-white">Your cart is empty</h1>
        <p className="mt-4 text-slate-400">
          Explore the collection and add a premium gadget to begin checkout.
        </p>
        <Button href="/products" className="mt-8">
          Browse products
        </Button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-black text-white">Shopping cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="grid gap-4 h-fit">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>
        <aside className="h-fit rounded-md border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-bold text-white">Order summary</h2>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6 text-lg">
            <span className="font-semibold text-slate-300">Total</span>
            <span className="font-black text-teal-200">
              {formatCurrency(totalPrice)}
            </span>
          </div>
          <Button className="mt-6 w-full">Checkout</Button>
          <Link
            href="/products"
            className="mt-3 inline-flex w-full justify-center rounded-md px-4 py-3 text-sm font-bold text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </section>
  );
}
