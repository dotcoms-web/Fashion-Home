"use client";

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import type { Category, Product } from "@/types";

/** Filters instantly in the browser (no server round trip). Reads ?category= on load. */
export default function ProductGrid({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c) setActive(c);
  }, []);

  function pick(slug: string) {
    setActive(slug);
    window.history.replaceState(null, "", slug ? `/products?category=${slug}` : "/products");
  }

  const shown = active ? products.filter((p) => p.categories?.slug === active) : products;
  const pill = (on: boolean) =>
    `whitespace-nowrap rounded-full border px-5 py-2.5 text-[14px] transition-colors ${on ? "border-walnut bg-walnut text-surface-light" : "border-hairline text-content-secondary hover:border-walnut"}`;

  return (
    <>
      {categories.length > 0 && (
        <div className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
          <button onClick={() => pick("")} className={pill(!active)}>All</button>
          {categories.map((c) => (
            <button key={c.id} onClick={() => pick(c.slug)} className={pill(active === c.slug)}>{c.name}</button>
          ))}
        </div>
      )}
      <div key={active} className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:mt-12 md:grid-cols-3 lg:grid-cols-4">
        {shown.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
      </div>
      {shown.length === 0 && <p className="mt-16 text-center text-content-secondary">No products here yet. Check back soon.</p>}
    </>
  );
}
