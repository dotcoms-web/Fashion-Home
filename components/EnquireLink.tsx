"use client";

import { useEffect, useState } from "react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type P = { name: string; slug: string; price: number | null; currency: string };

/** WhatsApp link with the product page URL; uses the real browser origin once loaded. */
export default function EnquireLink({ product, number, siteUrl, className, children, tabIndex }: { product: P; number: string; siteUrl: string; className?: string; children: React.ReactNode; tabIndex?: number }) {
  const [origin, setOrigin] = useState(siteUrl);
  useEffect(() => setOrigin(window.location.origin), []);
  return (
    <a href={buildWhatsAppLink({ product, number, siteUrl: origin })} target="_blank" rel="noopener noreferrer" className={className} tabIndex={tabIndex}>
      {children}
    </a>
  );
}
