"use client";

import type { Product } from "@/types";
import { buildOwnerShareLink } from "@/lib/whatsapp";

export default function ShareButton({ product }: { product: Product }) {
  return (
    <a
      href={buildOwnerShareLink(product)}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded-full bg-[#25D366]/10 px-4 py-2 text-[13px] font-medium text-[#128C4A] transition hover:bg-[#25D366]/20"
      title="Open WhatsApp with this product's link pre-filled"
    >
      Share
    </a>
  );
}
