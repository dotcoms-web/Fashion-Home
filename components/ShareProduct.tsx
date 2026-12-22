"use client";

import { useState } from "react";
import { ShareIcon } from "@/components/Icons";
import { buildShareMessage } from "@/lib/whatsapp";

type P = { id?: string; name: string; slug: string; price: number | null; currency: string };

/**
 * Simple share button for everyone, owner and visitor alike (like Pinterest's).
 * Opens the phone's share sheet when available, otherwise copies the link.
 * The rich preview (photo, name, price) when the link lands in WhatsApp
 * comes from the page's own Open Graph tags, not from this button.
 */
export default function ShareProduct({ product, variant = "full" }: { product: P; variant?: "full" | "icon" }) {
  const [note, setNote] = useState("");

  const flash = (t: string) => { setNote(t); window.setTimeout(() => setNote(""), 2500); };
  const url = () => `${window.location.origin}/products/${product.slug}`;

  async function copy() {
    try { await navigator.clipboard.writeText(url()); flash("Link copied"); }
    catch { flash(url()); }
  }

  async function share() {
    const siteUrl = window.location.origin;
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: product.name, text: buildShareMessage({ product, siteUrl }).split("\n")[0], url: url() });
      } catch { /* cancelled */ }
      return;
    }
    await copy();
  }

  if (variant === "icon") {
    return (
      <button type="button" onClick={share} aria-label="Share" title="Share" className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-walnut active:scale-[0.96]">
        <ShareIcon />
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={share} className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-medium text-walnut ring-1 ring-inset ring-walnut/30 transition-[background-color,color,transform] duration-300 hover:bg-walnut hover:text-surface-light active:scale-[0.98]">
        <ShareIcon /> Share
      </button>
      <p aria-live="polite" className="basis-full text-center text-[13px] text-content-secondary empty:hidden">{note}</p>
    </>
  );
}
