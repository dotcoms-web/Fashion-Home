import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import ProductForm from "@/components/admin/ProductForm";
import type { Category, Product } from "@/types";

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = supabaseServer();

  const [{ data: product }, { data: categories }] = await Promise.all([
    supabase.from("products").select("*").eq("id", params.id).single(),
    supabase.from("categories").select("*").order("name"),
  ]);

  if (!product) return notFound();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold tracking-tightest">
        Edit product
      </h1>
      <ProductForm
        categories={(categories as Category[]) ?? []}
        product={product as Product}
      />
    </div>
  );
}
