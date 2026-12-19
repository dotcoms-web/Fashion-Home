import Link from "next/link";
import Image from "next/image";
import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";
import type { Product } from "@/types";
import ShareButton from "@/components/admin/ShareButton";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

export default async function AdminProductsPage() {
  const supabase = supabaseServer();
  const { data: products } = await supabase
    .from("products")
    .select("*, categories(*)")
    .order("created_at", { ascending: false });
  const number = await getWhatsAppNumber(supabase);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tightest">Products</h1>
        <Link href="/admin/products/new" className="btn-primary !w-auto px-5">+ Add</Link>
      </div>

      {!number && (
        <Link href="/admin/settings" className="mt-5 block rounded-xl bg-accent/15 p-4 text-[14px]">
          Add your WhatsApp number in Settings so customers can reach you →
        </Link>
      )}

      <ul className="mt-6 divide-y divide-hairline dark:divide-hairline-dark">
        {(products as Product[] | null)?.map((p) => (
          <li key={p.id} className="py-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-black/[0.04] dark:bg-white/[0.06]">
                {p.images?.[0] && <Image src={p.images[0]} alt={p.name} fill sizes="56px" className="object-cover" />}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-medium">{p.name}</p>
                <p className="truncate text-[12px] text-content-secondary">
                  {p.categories?.name ?? "Uncategorised"} · {p.is_published ? "Published" : "Hidden"}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 pl-[68px]">
              <ShareButton product={p} number={number} />
              <Link href={`/admin/products/${p.id}`} className="btn-small border border-hairline dark:border-hairline-dark">Edit</Link>
              <DeleteProductButton id={p.id} />
            </div>
          </li>
        ))}
        {products?.length === 0 && <li className="py-10 text-center text-content-secondary">No products yet. Add your first one.</li>}
      </ul>
    </div>
  );
}
