"use client";

import EnquireLink from "@/components/EnquireLink";
import { WhatsAppIcon } from "@/components/Icons";

type P = { name: string; slug: string; price: number | null; currency: string };

export default function WhatsAppButton({ product, number, siteUrl, className = "" }: { product: P; number: string; siteUrl: string; className?: string }) {
  return (
    <EnquireLink
      product={product}
      number={number}
      siteUrl={siteUrl}
      className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-brand px-8 text-[15px] font-medium text-surface-light transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98] ${className}`}
    >
      <WhatsAppIcon />
      Enquire on WhatsApp
    </EnquireLink>
  );
}
