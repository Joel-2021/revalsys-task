"use client";

export function FilterSidebar({
  categories,
  selectedCategory,
  onChange,
}: {
  categories: string[];
  selectedCategory: string;
  onChange: (category: string) => void;
}) {
  return (
    <aside className="rounded-md border border-white/10 bg-white/[0.04] p-4 lg:sticky lg:top-24 lg:self-start">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">
        Category
      </h2>
      <div className="mt-4 grid gap-2">
        {["All", ...categories].map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              className={`rounded-md px-4 py-3 text-left text-sm font-semibold ${
                active
                  ? "bg-teal-300 text-slate-950"
                  : "bg-white/[0.04] text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
