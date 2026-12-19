import { supabaseServer } from "@/lib/supabase/server";
import ProductCard from "@/components/ProductCard";
import type { Category, Product } from "@/types";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const supabase = supabaseServer();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  let query = supabase
    .from("products")
    .select("*, categories(*)")
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (searchParams.category) {
    query = query.eq("categories.slug", searchParams.category);
  }

  const { data: products } = await query;

  return (
    <div className="container-apple py-16">
      <h1 className="text-4xl font-semibold tracking-tightest">
        The Collection
      </h1>

      {categories && categories.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          <CategoryPill href="/products" label="All" active={!searchParams.category} />
          {(categories as Category[]).map((c) => (
            <CategoryPill
              key={c.id}
              href={`/products?category=${c.slug}`}
              label={c.name}
              active={searchParams.category === c.slug}
            />
          ))}
        </div>
      )}

      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
        {(products as Product[] | null)?.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {products?.length === 0 && (
        <p className="mt-16 text-center text-content-secondary">
          No products here yet — check back soon.
        </p>
      )}
    </div>
  );
}

function CategoryPill({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <a
      href={href}
      className={`rounded-full border px-4 py-1.5 text-[13px] transition ${
        active
          ? "border-content bg-content text-content-inverse dark:border-content-inverse dark:bg-content-inverse dark:text-content"
          : "border-hairline text-content-secondary hover:border-content dark:border-hairline-dark"
      }`}
    >
      {label}
    </a>
  );
}
