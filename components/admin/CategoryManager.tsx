"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { revalidateSite } from "@/lib/revalidate";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Category } from "@/types";

const slugify = (s: string) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const dupe = (m: string) => (m.includes("duplicate") ? "That category already exists." : m);

export default function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  async function done() { void revalidateSite(); router.refresh(); }

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusyId("new"); setError(null);
    const { error } = await supabase.from("categories").insert({ name: name.trim(), slug: slugify(name) });
    setBusyId(null);
    if (error) return setError(dupe(error.message));
    setName(""); await done();
  }

  async function save(id: string) {
    if (!editName.trim()) return;
    setBusyId(id); setError(null);
    const { error } = await supabase.from("categories").update({ name: editName.trim(), slug: slugify(editName) }).eq("id", id);
    setBusyId(null);
    if (error) return setError(dupe(error.message));
    setEditingId(null); await done();
  }

  async function remove(c: Category) {
    setConfirmId(null);
    const { error } = await supabase.from("categories").delete().eq("id", c.id);
    if (error) return setError(error.message);
    await done();
  }

  async function setPhoto(c: Category, file: File | null) {
    setBusyId(c.id); setError(null);
    try {
      let url: string | null = null;
      if (file) {
        const path = `category-${Date.now()}-${file.name.replace(/[^a-z0-9.]+/gi, "-").toLowerCase()}`;
        const up = await supabase.storage.from("product-images").upload(path, file);
        if (up.error) throw up.error;
        url = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
      }
      const { error } = await supabase.from("categories").update({ image_url: url }).eq("id", c.id);
      if (error) throw error;
      await done();
    } catch (err) {
      const m = err instanceof Error ? err.message : "Upload failed.";
      setError(m.includes("image_url") ? "Run the category-photo SQL in Supabase first (migration-3)." : m);
    }
    setBusyId(null);
  }

  return (
    <div className="max-w-2xl">
      <form onSubmit={add} className="flex flex-col gap-3 sm:flex-row">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New category, e.g. Sofas" aria-label="New category name" className="input flex-1" />
        <button disabled={busyId === "new"} className="btn-primary sm:w-auto">Add category</button>
      </form>
      <p aria-live="polite" className="mt-3 min-h-[1.25rem] text-[13px] text-red-600">{error}</p>

      <ul className="mt-4 divide-y divide-hairline">
        {categories.map((c) => (
          <li key={c.id} className="py-4">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                {c.image_url && <Image src={c.image_url} alt="" fill sizes="64px" className="object-cover" />}
                {busyId === c.id && <div className="absolute inset-0 flex items-center justify-center bg-white/70 text-[11px]">…</div>}
              </div>
              <div className="min-w-0 flex-1">
                {editingId === c.id ? (
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} aria-label="Category name" className="input" autoFocus />
                ) : (
                  <>
                    <p className="truncate text-[16px] font-medium">{c.name}</p>
                    <p className="text-[12px] text-content-secondary">{c.image_url ? "Photo added" : "No photo yet"}</p>
                  </>
                )}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 pl-20">
              {editingId === c.id ? (
                <>
                  <button onClick={() => save(c.id)} className="btn-small bg-brand text-white">Save</button>
                  <button onClick={() => setEditingId(null)} className="btn-small text-content-secondary">Cancel</button>
                </>
              ) : (
                <>
                  <label className="btn-small cursor-pointer border border-hairline hover:border-walnut">
                    {c.image_url ? "Change photo" : "Add photo"}
                    <input type="file" accept="image/*" className="sr-only" disabled={busyId === c.id} onChange={(e) => { const f = e.target.files?.[0]; if (f) setPhoto(c, f); e.target.value = ""; }} />
                  </label>
                  {c.image_url && <button onClick={() => setPhoto(c, null)} className="btn-small text-content-secondary">Remove photo</button>}
                  <button onClick={() => { setEditingId(c.id); setEditName(c.name); }} className="btn-small text-content-secondary">Rename</button>
                  {confirmId === c.id ? (
                    <>
                      <span className="text-[14px]">Delete? Products become uncategorised.</span>
                      <button onClick={() => remove(c)} className="btn-small bg-red-600 text-white">Yes, delete</button>
                      <button onClick={() => setConfirmId(null)} className="btn-small text-content-secondary">Cancel</button>
                    </>
                  ) : (
                    <button onClick={() => setConfirmId(c.id)} className="btn-small text-red-600">Delete</button>
                  )}
                </>
              )}
            </div>
          </li>
        ))}
        {categories.length === 0 && <li className="py-6 text-center text-content-secondary">No categories yet. Add your first one above.</li>}
      </ul>
    </div>
  );
}
