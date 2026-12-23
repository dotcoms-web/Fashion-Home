"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import EnquireLink from "@/components/EnquireLink";

export type ShopSpot = {
  id: string;
  x: number;
  y: number;
  product: { name: string; slug: string; price: number | null; currency: string; image?: string };
};

/** Arch-shaped room photo with tappable dots. Tap a dot to see the product and enquire. */
export default function HeroShop({ src, spots, number, siteUrl }: { src?: string; spots: ShopSpot[]; number: string; siteUrl: string }) {
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const cur = spots.find((s) => s.id === open);
  const price = cur?.product.price != null ? `${cur.product.currency}\u00A0${Number(cur.product.price).toLocaleString()}` : "";

  return (
    <div className="mx-auto w-[min(100%,calc((100svh-9rem)*0.8))] md:mr-0">
      <div className="arch relative aspect-[4/5] overflow-hidden bg-sand" onClick={() => setOpen(null)}>
        {src ? (
          <Image src={src} alt="Fashion Home showroom" fill priority sizes="(min-width: 768px) 45vw, 100vw" className="scale-in object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(90%_80%_at_70%_18%,#2E6B52_0%,#173B2C_60%,#0E261C_100%)]">
            <Image src="/logo-mark-light.png" alt="" width={260} height={235} priority className="w-32 opacity-30 md:w-44" />
          </div>
        )}

        {spots.map((s) => (
          <button
            key={s.id}
            type="button"
            className="hotspot"
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={`Show ${s.product.name}`}
            aria-expanded={open === s.id}
            onClick={(e) => { e.stopPropagation(); setOpen(open === s.id ? null : s.id); }}
          >
            <span />
          </button>
        ))}

        {cur ? (
          <div key={cur.id} onClick={(e) => e.stopPropagation()} className="glass fade-up absolute inset-x-3 bottom-3 z-10 flex items-center gap-3 rounded-[24px] p-2.5" style={{ ["--d" as string]: "0ms" }}>
            <Link href={`/products/${cur.product.slug}`} className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl">
              <span className="relative block h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-sand">
                {cur.product.image && <Image src={cur.product.image} alt="" fill sizes="56px" className="object-cover" />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-medium leading-tight text-content">{cur.product.name}</span>
                {price && <span className="block text-[13px] tabular-nums text-content-secondary">{price}</span>}
              </span>
            </Link>
            <EnquireLink product={cur.product} number={number} siteUrl={siteUrl} className="inline-flex min-h-[44px] shrink-0 items-center rounded-full bg-brand px-5 text-[14px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98]">
              Enquire
            </EnquireLink>
          </div>
        ) : (
          spots.length > 0 && (
            <span className="glass-dark fade-up pointer-events-none absolute bottom-4 left-1/2 max-w-[90%] -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-medium" style={{ ["--d" as string]: "1400ms" }}>
              <span className="sm:hidden">Tap to shop</span>
              <span className="hidden sm:inline">Tap the dots to shop the room</span>
            </span>
          )
        )}
      </div>
    </div>
  );
}
