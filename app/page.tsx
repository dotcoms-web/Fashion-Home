import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
import type { Product } from "@/types";

export default async function HomePage() {
  const supabase = supabaseServer();
  const { data: featured } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("is_published", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  const products = (featured ?? []) as Product[];

  return (
    <div>
      <section className="container-apple flex min-h-[75svh] flex-col items-center justify-center text-center">
        <p className="mb-5 text-[13px] uppercase tracking-wideish text-content-secondary">
          Fashion Home
        </p>
        <h1 className="max-w-3xl text-[44px] font-semibold leading-[1.05] tracking-tightest md:text-7xl">
          Furniture, considered.
        </h1>
        <p className="mt-6 max-w-md text-[17px] text-content-secondary">
          A collection of sofas and pieces made to be lived with, not just
          looked at.
        </p>
        <Link
          href="/products"
          className="mt-10 inline-flex items-center justify-center rounded-full bg-content px-8 py-3.5 text-[14px] font-medium text-content-inverse transition hover:opacity-85 dark:bg-content-inverse dark:text-content"
        >
          View the Collection
        </Link>
      </section>

      {products.length > 0 && (
        <section id="story" className="container-apple py-24">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="text-2xl font-semibold tracking-tightest">
              Featured pieces
            </h2>
            <Link
              href="/products"
              className="text-[13px] text-content-secondary transition hover:text-accent"
            >
              See all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
