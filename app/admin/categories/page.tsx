import { supabaseServer } from "@/lib/supabase/server";
import CategoryManager from "@/components/admin/CategoryManager";
import type { Category } from "@/types";

export default async function CategoriesPage() {
  const supabase = supabaseServer();
  const { data } = await supabase.from("categories").select("*").order("name");
  return (
    <div>
      <h1 className="mb-6 text-2xl font-semibold tracking-tightest">Categories</h1>
      <CategoryManager categories={(data as Category[]) ?? []} />
    </div>
  );
}
