"use client";

import { revalidateSite } from "@/lib/revalidate";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function HeroImageForm({ initialUrl }: { initialUrl: string }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [url, setUrl] = useState(initialUrl);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function save(value: string) {
    const { error } = await supabase.from("settings").upsert({ key: "hero_image", value, updated_at: new Date().toISOString() });
    if (error) throw error;
    await revalidateSite();
    setUrl(value);
    router.refresh();
  }

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      const path = `hero-${Date.now()}-${file.name.replace(/[^a-z0-9.]+/gi, "-").toLowerCase()}`;
      const { error } = await supabase.storage.from("product-images").upload(path, file);
      if (error) throw error;
      const { data } = supabase.storage.from("product-images").getPublicUrl(path);
      await save(data.publicUrl);
      setMsg({ ok: true, text: "Homepage photo updated." });
    } catch (err) {
      setMsg({ ok: false, text: err instanceof Error ? err.message : "Upload failed." });
    }
    setBusy(false);
  }

  async function remove() {
    setBusy(true);
    try { await save(""); setMsg({ ok: true, text: "Photo removed." }); }
    catch (err) { setMsg({ ok: false, text: err instanceof Error ? err.message : "Could not remove." }); }
    setBusy(false);
  }

  return (
    <div className="max-w-md">
      <label htmlFor="hero-photo" className="mb-1.5 block text-[13px] text-content-secondary">Homepage photo</label>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-sand">
        {url ? <Image src={url} alt="Homepage photo preview" fill sizes="448px" className="object-cover" /> : (
          <div className="flex h-full items-center justify-center px-6 text-center text-[13px] text-content-secondary">No photo yet. The home page shows a plain placeholder until you add one.</div>
        )}
      </div>
      <input id="hero-photo" type="file" accept="image/*" onChange={onFile} disabled={busy} className="mt-3 block w-full text-[14px]" />
      <p className="mt-2 text-[12px] leading-relaxed text-content-secondary">Use a wide, bright photo of a styled room or a hero sofa. Landscape works best.</p>
      {url && <button type="button" onClick={remove} disabled={busy} className="btn-small mt-2 text-red-600">Remove photo</button>}
      <p aria-live="polite" className={`mt-2 text-[13px] ${msg?.ok ? "text-green-700" : "text-red-600"}`}>{busy ? "Working…" : msg?.text}</p>
    </div>
  );
}
