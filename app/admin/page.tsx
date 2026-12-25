import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";
import type { Product } from "@/types";
import ProductRow from "@/components/admin/ProductRow";
import FixPreviewsButton from "@/components/admin/FixPreviewsButton";

export default async function AdminProductsPage() {
  const supabase = supabaseServer();
  const [{ data: products }, number] = await Promise.all([
    supabase.from("products").select("*, categories(*)").order("created_at", { ascending: false }),
    getWhatsAppNumber(supabase),
  ]);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tightest">Products</h1>
        <Link href="/admin/products/new" className="btn-primary !w-auto px-5">+ Add</Link>
      </div>

      {!number && (
        <Link href="/admin/settings" className="mt-5 block rounded-xl bg-accent/20 p-4 text-[14px]">
          Add your WhatsApp number in Settings so customers can reach you →
        </Link>
      )}

      <p className="mt-5 text-[13px] text-content-secondary">Tap <b>Share</b> on a product to send its link to a customer on WhatsApp. They see all the photos on the page.</p>

      <FixPreviewsButton products={(products as Product[] | null) ?? []} />

      <ul className="mt-4 divide-y divide-hairline">
        {(products as Product[] | null)?.map((p) => <ProductRow key={p.id} product={p} number={number} />)}
        {products?.length === 0 && <li className="py-10 text-center text-content-secondary">No products yet. Add your first one.</li>}
      </ul>
    </div>
  );
}
