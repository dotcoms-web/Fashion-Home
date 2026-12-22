"use client";

import { useEffect, useState } from "react";
import EnquireLink from "@/components/EnquireLink";
import { WhatsAppIcon } from "@/components/Icons";
import ShareProduct from "@/components/ShareProduct";

type P = { id?: string; name: string; slug: string; price: number | null; currency: string };

/** Glass bar that slides up once you scroll past the product header. */
export default function StickyEnquire({ product, number, siteUrl, price }: { product: P; number: string; siteUrl: string; price: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 380);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`glass fixed bottom-4 left-1/2 z-30 flex w-[calc(100%-1.5rem)] max-w-[560px] -translate-x-1/2 items-center justify-between gap-3 rounded-full py-2 pl-6 pr-2 transition-[transform,opacity] duration-500 ease-apple ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"}`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="min-w-0">
        <p className="truncate text-[15px] font-medium leading-tight text-content">{product.name}</p>
        {price && <p className="text-[13px] tabular-nums text-content-secondary">{price}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
      <ShareProduct product={product} variant="icon" />
      <EnquireLink product={product} number={number} siteUrl={siteUrl} tabIndex={show ? 0 : -1} className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-brand px-6 text-[14px] font-medium text-surface-light transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98]">
        <WhatsAppIcon className="h-4 w-4" /> Enquire
      </EnquireLink>
      </div>
    </div>
  );
}
