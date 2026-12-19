import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
import type { Category, Product } from "@/types";

export default async function ProductsPage({ searchParams }: { searchParams: { category?: string } }) {
  const supabase = supabaseServer();
  const { data: categories } = await supabase.from("categories").select("*").order("name");

  // !inner makes the category filter actually filter products (not just the joined row)
  const select = searchParams.category ? "*, categories!inner(*)" : "*, categories(*)";
  let query = supabase.from("products").select(select).eq("is_published", true).order("created_at", { ascending: false });
  if (searchParams.category) query = query.eq("categories.slug", searchParams.category);
  const { data: products } = await query;

  return (
    <div className="container-apple py-10 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tightest md:text-4xl">The Collection</h1>

      {categories && categories.length > 0 && (
        <div className="-mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:px-0 [scrollbar-width:none]">
          <Pill href="/products" label="All" active={!searchParams.category} />
          {(categories as Category[]).map((c) => (
            <Pill key={c.id} href={`/products?category=${c.slug}`} label={c.name} active={searchParams.category === c.slug} />
          ))}
        </div>
      )}

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:mt-12 md:grid-cols-3 lg:grid-cols-4">
        {(products as unknown as Product[] | null)?.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      {products?.length === 0 && (
        <p className="mt-16 text-center text-content-secondary">No products here yet — check back soon.</p>
      )}
    </div>
  );
}

function Pill({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-[14px] transition ${
        active
          ? "border-content bg-content text-content-inverse dark:border-content-inverse dark:bg-content-inverse dark:text-content"
          : "border-hairline text-content-secondary hover:border-content dark:border-hairline-dark"
      }`}
    >
      {label}
    </Link>
  );
}
