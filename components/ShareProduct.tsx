"use client";

import Link from "next/link";
import { useState } from "react";
import { ShareIcon, WhatsAppIcon } from "@/components/Icons";
import { buildShareLink, buildShareMessage } from "@/lib/whatsapp";
import { useIsOwner } from "@/lib/useIsOwner";

type P = { id?: string; name: string; slug: string; price: number | null; currency: string };

/**
 * Share a product link instead of photos.
 * Owner (signed in): opens WhatsApp with the link ready to send to a customer, plus Copy link and Edit.
 * Everyone else: the phone's share sheet, or copies the link.
 */
export default function ShareProduct({ product, variant = "full" }: { product: P; variant?: "full" | "icon" }) {
  const owner = useIsOwner();
  const [note, setNote] = useState("");

  const flash = (t: string) => { setNote(t); window.setTimeout(() => setNote(""), 2500); };
  const url = () => `${window.location.origin}/products/${product.slug}`;

  async function copy() {
    try { await navigator.clipboard.writeText(url()); flash("Link copied"); }
    catch { flash(url()); }
  }

  async function share() {
    const siteUrl = window.location.origin;
    if (owner) { window.open(buildShareLink({ product, siteUrl }), "_blank", "noopener,noreferrer"); return; }
    if (typeof navigator.share === "function") {
      try { await navigator.share({ title: product.name, text: buildShareMessage({ product, siteUrl }).split("\n")[0], url: url() }); } catch { /* cancelled */ }
      return;
    }
    await copy();
  }

  const label = owner ? "Send to customer" : "Share";

  if (variant === "icon") {
    return (
      <button type="button" onClick={share} aria-label={label} title={label} className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-walnut active:scale-[0.96]">
        {owner ? <WhatsAppIcon className="h-5 w-5 text-[#128C4A]" /> : <ShareIcon />}
      </button>
    );
  }

  return (
    <>
      <button type="button" onClick={share} className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-medium text-walnut ring-1 ring-inset ring-walnut/30 transition-[background-color,color,transform] duration-300 hover:bg-walnut hover:text-surface-light active:scale-[0.98]">
        {owner ? <WhatsAppIcon className="h-5 w-5" /> : <ShareIcon />} {label}
      </button>
      {owner && (
        <div className="flex basis-full flex-wrap items-center justify-center gap-x-6 gap-y-1 rounded-2xl bg-[#25D366]/10 px-4 py-2 text-[14px]">
          <span className="text-[#0B6B47]">Signed in as owner</span>
          <button type="button" onClick={copy} className="min-h-[44px] font-medium text-walnut underline underline-offset-4">Copy link</button>
          {product.id && <Link href={`/admin/products/${product.id}`} className="inline-flex min-h-[44px] items-center font-medium text-walnut underline underline-offset-4">Edit product</Link>}
        </div>
      )}
      <p aria-live="polite" className="basis-full text-center text-[13px] text-content-secondary empty:hidden">{note}</p>
    </>
  );
}
