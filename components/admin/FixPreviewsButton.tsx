"use client";

import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { compressImage } from "@/lib/compressImage";
import { revalidateSite } from "@/lib/revalidate";
import type { Product } from "@/types";

const BUCKET = "product-images";
const BUCKET_MARKER = `/${BUCKET}/`;
// WhatsApp's crawler silently drops images bigger than this; anything already
// under it is left untouched.
const SIZE_LIMIT = 350 * 1024;

type Line = { text: string; kind: "ok" | "skip" | "error" };

/**
 * One-click fix for product photos that predate image compression (or were
 * uploaded some other way) and are too large for WhatsApp's link-preview
 * crawler. Re-downloads each photo, compresses it the same way new uploads
 * are compressed, and overwrites it at its existing storage path — so the
 * product's images and link never change, only the file size does.
 */
export default function FixPreviewsButton({ products }: { products: Product[] }) {
  const supabase = supabaseBrowser();
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);

  function pathFromUrl(url: string): string | null {
    const i = url.indexOf(BUCKET_MARKER);
    if (i === -1) return null;
    return decodeURIComponent(url.slice(i + BUCKET_MARKER.length));
  }

  async function run() {
    setRunning(true);
    setDone(false);
    setLines([]);
    const log = (text: string, kind: Line["kind"]) => setLines((prev) => [...prev, { text, kind }]);

    let fixed = 0;
    let skipped = 0;
    let failed = 0;

    for (const product of products) {
      for (const url of product.images ?? []) {
        const path = pathFromUrl(url);
        if (!path) {
          failed++;
          log(`${product.name}: couldn't read a storage path from this image's link, skipped it.`, "error");
          continue;
        }

        try {
          const res = await fetch(url);
          if (!res.ok) throw new Error(`fetch failed (${res.status})`);
          const blob = await res.blob();

          if (blob.size <= SIZE_LIMIT) {
            skipped++;
            continue;
          }

          const file = new File([blob], path.split("/").pop() || "image.jpg", { type: blob.type || "image/jpeg" });
          const compressed = await compressImage(file);
          const { error } = await supabase.storage.from(BUCKET).upload(path, compressed, {
            upsert: true,
            contentType: "image/jpeg",
          });
          if (error) throw error;

          fixed++;
          log(
            `${product.name}: ${(blob.size / 1024).toFixed(0)}KB \u2192 ${(compressed.size / 1024).toFixed(0)}KB`,
            "ok"
          );
        } catch (e) {
          failed++;
          log(`${product.name}: ${e instanceof Error ? e.message : "failed"}`, "error");
        }
      }
    }

    revalidateSite();
    setRunning(false);
    setDone(true);
    log(`Done: ${fixed} photo${fixed === 1 ? "" : "s"} compressed, ${skipped} already fine, ${failed} failed.`, failed ? "error" : "ok");
  }

  return (
    <div className="mt-5 rounded-xl bg-accent/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-medium">Fix WhatsApp photo previews</p>
          <p className="mt-0.5 text-[13px] text-content-secondary">
            Re-compresses every product photo that&rsquo;s too large for WhatsApp to preview. Safe to run anytime; photos that are already fine are left alone.
          </p>
        </div>
        <button
          type="button"
          onClick={run}
          disabled={running}
          className="btn-small !w-auto shrink-0 bg-brand px-5 text-surface-light hover:bg-brand-hover disabled:opacity-60"
        >
          {running ? "Checking photos\u2026" : done ? "Run again" : "Run check"}
        </button>
      </div>

      {lines.length > 0 && (
        <ul className="mt-4 max-h-56 space-y-1 overflow-y-auto rounded-lg bg-surface-light p-3 text-[12px] leading-relaxed">
          {lines.map((l, i) => (
            <li key={i} className={l.kind === "error" ? "text-brand" : "text-content-secondary"}>
              {l.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
