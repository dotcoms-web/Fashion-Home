"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { revalidateSite } from "@/lib/revalidate";
import { supabaseBrowser } from "@/lib/supabase/client";
import type { Category } from "@/types";

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function CategoryManager({ categories }: { categories: Category[] }) {
  const router = useRouter();
  const supabase = supabaseBrowser();
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function add(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.from("categories").insert({ name: name.trim(), slug: slugify(name) });
    setBusy(false);
    if (error) return setError(error.message.includes("duplicate") ? "That category already exists." : error.message);
    setName("");
    await revalidateSite();
    router.refresh();
  }

  async function save(id: string) {
    if (!editName.trim()) return;
    setBusy(true);
    setError(null);
    const { error } = await supabase.from("categories").update({ name: editName.trim(), slug: slugify(editName) }).eq("id", id);
    setBusy(false);
    if (error) return setError(error.message.includes("duplicate") ? "That category already exists." : error.message);
    setEditingId(null);
    await revalidateSite();
    router.refresh();
  }

  async function remove(c: Category) {
    if (!confirm(`Delete "${c.name}"? Its products will become uncategorised.`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", c.id);
    if (error) return setError(error.message);
    await revalidateSite();
    router.refresh();
  }

  return (
    <div className="max-w-xl">
      <form onSubmit={add} className="flex flex-col gap-3 sm:flex-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category, e.g. Sofas"
          className="input flex-1"
        />
        <button disabled={busy} className="btn-primary sm:w-auto">Add category</button>
      </form>
      {error && <p className="mt-3 text-[13px] text-red-500">{error}</p>}

      <ul className="mt-6 divide-y divide-hairline dark:divide-hairline-dark">
        {categories.map((c) => (
          <li key={c.id} className="flex flex-wrap items-center gap-3 py-3">
            {editingId === c.id ? (
              <>
                <input value={editName} onChange={(e) => setEditName(e.target.value)} className="input min-w-0 flex-1" autoFocus />
                <button onClick={() => save(c.id)} className="btn-small">Save</button>
                <button onClick={() => setEditingId(null)} className="btn-small text-content-secondary">Cancel</button>
              </>
            ) : (
              <>
                <span className="min-w-0 flex-1 truncate text-[15px]">{c.name}</span>
                <button onClick={() => { setEditingId(c.id); setEditName(c.name); }} className="btn-small">Rename</button>
                <button onClick={() => remove(c)} className="btn-small text-red-500">Delete</button>
              </>
            )}
          </li>
        ))}
        {categories.length === 0 && <li className="py-6 text-center text-content-secondary">No categories yet. Add your first one above.</li>}
      </ul>
    </div>
  );
}
