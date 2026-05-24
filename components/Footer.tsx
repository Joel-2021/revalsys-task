import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-black text-white">TechBazaar</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            Premium gadgets curated for creators, professionals, and connected homes.
          </p>
        </div>
        <div>
          <p className="font-semibold text-white">Shop</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/products" className="hover:text-teal-200">All products</Link>
            <Link href="/cart" className="hover:text-teal-200">Cart</Link>
            <Link href="/login" className="hover:text-teal-200">Account</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold text-white">Company</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-slate-400">
            <Link href="/about" className="hover:text-teal-200">About</Link>
            <Link href="/contact" className="hover:text-teal-200">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500">
        © 2026 TechBazaar. Demo storefront built with Next.js.
      </div>
    </footer>
  );
}
