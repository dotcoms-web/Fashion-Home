import Link from "next/link";
import Image from "next/image";
import { supabaseServer } from "@/lib/supabase/server";
import type { Product } from "@/types";
import ShareButton from "@/components/admin/ShareButton";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

export default async function AdminProductsPage() {
  const supabase = supabaseServer();
  const { data: products } = await supabase
    .from("products")
    .select("*, categories(*)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tightest">Products</h1>
        <Link
          href="/admin/products/new"
          className="rounded-full bg-content px-5 py-2.5 text-[13px] font-medium text-content-inverse transition hover:opacity-85 dark:bg-content-inverse dark:text-content"
        >
          + Add product
        </Link>
      </div>

      <div className="mt-8 divide-y divide-hairline dark:divide-hairline-dark">
        {(products as Product[] | null)?.map((p) => (
          <div key={p.id} className="flex items-center gap-4 py-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-black/[0.04] dark:bg-white/[0.06]">
              {p.images?.[0] && (
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-medium">{p.name}</p>
              <p className="text-[12px] text-content-secondary">
                {p.categories?.name ?? "Uncategorised"} ·{" "}
                {p.is_published ? "Published" : "Hidden"}
              </p>
            </div>
            <ShareButton product={p} />
            <Link
              href={`/admin/products/${p.id}`}
              className="rounded-full border border-hairline px-4 py-2 text-[13px] transition hover:border-content dark:border-hairline-dark"
            >
              Edit
            </Link>
            <DeleteProductButton id={p.id} />
          </div>
        ))}

        {products?.length === 0 && (
          <p className="py-10 text-center text-content-secondary">
            No products yet. Add your first one.
          </p>
        )}
      </div>
    </div>
  );
}
