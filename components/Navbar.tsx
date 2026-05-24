"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/store/cart-context";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/82 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center rounded-md bg-teal-300 text-lg font-black text-slate-950 shadow-lg shadow-teal-500/20">
            TB
          </span>
          <span className="text-lg font-black tracking-wide text-white">
            TechBazaar
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-semibold ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-md px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/cart"
            className="rounded-md border border-teal-200/40 bg-teal-300 px-4 py-2 text-sm font-black text-slate-950 shadow-lg shadow-teal-500/20 hover:bg-teal-200"
          >
            Cart {totalItems ? `(${totalItems})` : ""}
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="grid size-10 place-items-center rounded-md border border-white/15 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl leading-none">{open ? "x" : "="}</span>
        </button>
      </nav>

      {open ? (
        <div className="border-t border-white/10 px-4 pb-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {[...navItems, { href: "/login", label: "Login" }, { href: "/cart", label: `Cart ${totalItems ? `(${totalItems})` : ""}` }].map(
              (item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-sm font-semibold text-slate-200 hover:bg-white/10"
                >
                  {item.label}
                </Link>
              ),
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
