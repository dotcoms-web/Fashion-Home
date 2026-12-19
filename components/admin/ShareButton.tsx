"use client";

import type { Product } from "@/types";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function ShareButton({ product, number }: { product: Product; number: string }) {
  function share() {
    // Opens WhatsApp so the owner can pick a chat; the message already holds the product link.
    const href = buildWhatsAppLink({ product, number: "", siteUrl: window.location.origin });
    window.open(href, "_blank", "noopener,noreferrer");
  }
  return (
    <button
      onClick={share}
      className="btn-small bg-[#25D366]/10 text-[#128C4A] hover:bg-[#25D366]/20"
      title="Open WhatsApp with this product's link ready to send"
    >
      Share
    </button>
  );
}
