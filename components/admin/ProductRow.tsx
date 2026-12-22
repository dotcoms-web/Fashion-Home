"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { revalidateSite } from "@/lib/revalidate";
import { supabaseBrowser } from "@/lib/supabase/client";
import ShareButton from "@/components/admin/ShareButton";
import type { Product } from "@/types";

/** One product in the admin list. Delete asks for confirmation inline and the row disappears instantly. */
export default function ProductRow({ product: p, number }: { product: Product; number: string }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [state, setState] = useState<"idle" | "confirm" | "deleting" | "gone">("idle");
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setState("deleting");
    setError(null);
    const { error } = await supabase.from("products").delete().eq("id", p.id);
    if (error) { setState("idle"); return setError(error.message); }
    setState("gone");
    void revalidateSite();
    router.refresh();
  }

  if (state === "gone") return null;

  return (
    <li className="py-4">
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-sand">
          {p.images?.[0] && <Image src={p.images[0]} alt="" fill sizes="56px" className="object-cover" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-medium">{p.name}</p>
          <p className="truncate text-[12px] text-content-secondary">{p.categories?.name ?? "Uncategorised"} · {p.is_published ? "Published" : "Hidden"}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 pl-[68px]">
        {state === "idle" ? (
          <>
            <ShareButton product={p} number={number} />
            <Link href={`/admin/products/${p.id}`} className="btn-small border border-hairline hover:border-walnut">Edit</Link>
            <button type="button" onClick={() => setState("confirm")} className="btn-small text-red-600">Delete</button>
          </>
        ) : (
          <>
            <span className="text-[14px]">Delete this product?</span>
            <button type="button" onClick={remove} disabled={state === "deleting"} className="btn-small bg-red-600 text-white disabled:opacity-60">{state === "deleting" ? "Deleting…" : "Yes, delete"}</button>
            <button type="button" onClick={() => setState("idle")} disabled={state === "deleting"} className="btn-small text-content-secondary">Cancel</button>
          </>
        )}
      </div>
      {error && <p className="mt-2 pl-[68px] text-[13px] text-red-600">{error}</p>}
    </li>
  );
}
