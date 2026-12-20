import { supabasePublic } from "@/lib/supabase/public";
import ProductGrid from "@/components/ProductGrid";
import type { Category, Product } from "@/types";

export const revalidate = 60;

export default async function ProductsPage() {
  const supabase = supabasePublic();
  const [{ data: categories }, { data: products }] = await Promise.all([
    supabase.from("categories").select("*").order("name"),
    supabase.from("products").select("*, categories(*)").eq("is_published", true).order("created_at", { ascending: false }),
  ]);
  return (
    <div className="container-apple pb-20 pt-28 md:pb-32 md:pt-40">
      <h1 className="text-[clamp(3rem,9vw,7.5rem)] text-content">Collection.</h1>
      <ProductGrid products={(products ?? []) as Product[]} categories={(categories ?? []) as Category[]} />
    </div>
  );
}
