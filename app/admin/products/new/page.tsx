import { supabaseServer } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import type { Category } from "@/types";

export default async function NewProductPage() {
  const supabase = supabaseServer();
  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold tracking-tightest">
        Add product
      </h1>
      <ProductForm categories={(categories as Category[]) ?? []} />
    </div>
  );
}
