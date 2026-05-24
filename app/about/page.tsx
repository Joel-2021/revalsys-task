import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about TechBazaar's premium gadget curation, product standards, and shopping experience.",
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
          About TechBazaar
        </p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          A tighter way to discover premium technology.
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-300">
          TechBazaar is a focused showcase for gadgets that feel considered:
          capable, durable, visually refined, and useful beyond the first week.
          Every product is presented with clear pricing, specs, and practical
          context so shoppers can compare quickly.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          ["Curated catalog", "A compact product set keeps browsing fast and intentional."],
          ["Premium experience", "Dark UI, strong imagery, and responsive layouts keep the store polished on every device."],
          ["Production mindset", "Server-rendered pages, typed data, metadata, and optimized images make the demo ready to extend."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-md border border-white/10 bg-white/[0.04] p-6">
            <h2 className="text-xl font-black text-white">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
