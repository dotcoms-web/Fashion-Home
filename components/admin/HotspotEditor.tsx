"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { revalidateSite } from "@/lib/revalidate";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Hotspot } from "@/types";

const MAX = 5;
const clamp = (v: number) => Math.min(96, Math.max(4, v));

export default function HotspotEditor({ image, products, initial }: { image: string; products: { id: string; name: string }[]; initial: Hotspot[] }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef<string | null>(null);
  const [spots, setSpots] = useState<Hotspot[]>(initial);
  const [sel, setSel] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const point = (clientX: number, clientY: number) => {
    const r = box.current!.getBoundingClientRect();
    return { x: clamp(((clientX - r.left) / r.width) * 100), y: clamp(((clientY - r.top) / r.height) * 100) };
  };

  function addAt(e: React.MouseEvent) {
    if (spots.length >= MAX) return setMsg({ ok: false, text: `You can place up to ${MAX} dots.` });
    const id = crypto.randomUUID();
    setSpots((s) => [...s, { id, ...point(e.clientX, e.clientY), product_id: "" }]);
    setSel(id);
    setMsg(null);
  }

  function onMove(e: React.PointerEvent) {
    const id = dragging.current;
    if (!id) return;
    const p = point(e.clientX, e.clientY);
    setSpots((s) => s.map((h) => (h.id === id ? { ...h, ...p } : h)));
  }

  async function save() {
    const valid = spots.filter((h) => h.product_id);
    if (valid.length !== spots.length) return setMsg({ ok: false, text: "Choose a product for every dot (or remove the empty ones)." });
    setSaving(true);
    setMsg(null);
    const { error } = await supabase.from("settings").upsert({ key: "hero_hotspots", value: JSON.stringify(valid), updated_at: new Date().toISOString() });
    if (error) { setSaving(false); return setMsg({ ok: false, text: error.message }); }
    await revalidateSite();
    setSaving(false);
    setMsg({ ok: true, text: "Saved. The dots are live on the home page." });
    router.refresh();
  }

  if (!image) {
    return (
      <p className="max-w-md text-[15px] text-content-secondary">
        Add a homepage photo first, then come back to place dots on it.{" "}
        <Link href="/admin/settings" className="text-walnut underline">Go to Settings</Link>
      </p>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
      <div>
        <p className="mb-3 text-[14px] text-content-secondary">Tap the photo to add a dot. Drag a dot to move it. This is exactly how the home page crops the photo.</p>
        <div
          ref={box}
          onClick={addAt}
          onPointerMove={onMove}
          onPointerUp={() => (dragging.current = null)}
          onPointerCancel={() => (dragging.current = null)}
          className="arch relative aspect-[4/5] w-full max-w-[420px] cursor-crosshair overflow-hidden bg-sand"
        >
          <Image src={image} alt="Homepage photo" fill sizes="420px" className="pointer-events-none select-none object-cover" />
          {spots.map((h, i) => (
            <button
              key={h.id}
              type="button"
              aria-label={`Dot ${i + 1}`}
              aria-expanded={sel === h.id}
              className="hotspot"
              style={{ left: `${h.x}%`, top: `${h.y}%`, touchAction: "none", cursor: "grab" }}
              onClick={(e) => { e.stopPropagation(); setSel(h.id); }}
              onPointerDown={(e) => { e.stopPropagation(); dragging.current = h.id; setSel(h.id); (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }}
            >
              <span />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-xl">
        <h2 className="text-[20px] tracking-tight">Dots ({spots.length}/{MAX})</h2>
        <ul className="mt-4 space-y-3">
          {spots.map((h, i) => (
            <li key={h.id} className={`flex items-center gap-3 rounded-2xl border p-3 ${sel === h.id ? "border-brand" : "border-hairline"}`} onClick={() => setSel(h.id)}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-[13px] font-medium text-white">{i + 1}</span>
              <select
                aria-label={`Product for dot ${i + 1}`}
                value={h.product_id}
                onChange={(e) => setSpots((s) => s.map((x) => (x.id === h.id ? { ...x, product_id: e.target.value } : x)))}
                className="input min-w-0 flex-1"
              >
                <option value="">Choose a product…</option>
                {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
              <button type="button" onClick={(e) => { e.stopPropagation(); setSpots((s) => s.filter((x) => x.id !== h.id)); }} className="btn-small text-red-600">Remove</button>
            </li>
          ))}
          {spots.length === 0 && <li className="rounded-2xl border border-dashed border-hairline p-5 text-[14px] text-content-secondary">No dots yet. Tap the sofa, chair or table in the photo to add one.</li>}
        </ul>
        <button onClick={save} disabled={saving} className="btn-primary mt-6 sm:w-auto">{saving ? "Saving…" : "Save dots"}</button>
        <p aria-live="polite" className={`mt-3 text-[14px] ${msg?.ok ? "text-green-700" : "text-red-600"}`}>{msg?.text}</p>
      </div>
    </div>
  );
}
