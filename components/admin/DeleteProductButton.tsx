"use client";

import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function DeleteProductButton({ id }: { id: string }) {
  const router = useRouter();
  const supabase = supabaseBrowser();

  async function handleDelete() {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    await supabase.from("products").delete().eq("id", id);
    router.refresh();
  }

  return (
    <button
      onClick={handleDelete}
      className="text-[13px] text-red-500/80 transition hover:text-red-500"
    >
      Delete
    </button>
  );
}
