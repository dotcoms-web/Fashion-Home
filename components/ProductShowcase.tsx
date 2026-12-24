"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import EnquireLink from "@/components/EnquireLink";
import Reveal from "@/components/Reveal";
import ScrollScale from "@/components/ScrollScale";
import { ArrowRight } from "@/components/Icons";
import PriceTag from "@/components/PriceTag";

export type ShowcaseProduct = {
  name: string; slug: string; price: number | null; compare_at_price?: number | null; currency: string;
  category?: string; description?: string | null; images: string[];
};

/** One featured product: swipeable photo card beside its details. Reads as a product, not a banner. */
export default function ProductShowcase({ product, index, total, dark, number, siteUrl }: { product: ShowcaseProduct; index: number; total: number; dark: boolean; number: string; siteUrl: string }) {
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const images = product.images.slice(0, 5);
  const price = product.price != null ? `${product.currency}\u00A0${Number(product.price).toLocaleString()}` : "";
  const flip = index % 2 === 1;
  const num = String(index + 1).padStart(2, "0");

  function onScroll() {
    const el = strip.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== active) setActive(i);
  }
  function go(dir: number) {
    const el = strip.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  }

  return (
    <section className={dark ? "bg-surface-dark text-surface-light" : "bg-sand text-content"}>
      <div className="container-apple py-14 md:py-24">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-12 lg:gap-20">
          {/* Photo card */}
          <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
            <ScrollScale from={0.94}>
              <div className="relative overflow-hidden rounded-[32px] bg-surface-light/10">
                <div ref={strip} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto">
                  {images.length === 0 && <div className="aspect-[4/5] w-full shrink-0 bg-[radial-gradient(120%_90%_at_30%_20%,#F4F1EA_0%,#DCE3D6_55%,#B8C7B2_100%)] md:aspect-[4/3]" />}
                  {images.map((img, i) => (
                    <Link key={img} href={`/products/${product.slug}`} aria-label={`View ${product.name}`} className="relative block aspect-[4/5] w-full shrink-0 snap-center md:aspect-[4/3]">
                      <Image src={img} alt={`${product.name}, photo ${i + 1}`} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" loading="lazy" />
                    </Link>
                  ))}
                </div>
                {images.length > 1 && (
                  <>
                    <span className="glass-dark pointer-events-none absolute right-4 top-4 rounded-full px-3.5 py-1.5 text-[12px] font-medium tabular-nums">{active + 1} / {images.length}</span>
                    <div className="absolute bottom-4 right-4 hidden gap-2 md:flex">
                      <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="glass-dark flex h-11 w-11 items-center justify-center rounded-full"><ArrowRight className="h-5 w-5 rotate-180" /></button>
                      <button type="button" onClick={() => go(1)} aria-label="Next photo" className="glass-dark flex h-11 w-11 items-center justify-center rounded-full"><ArrowRight className="h-5 w-5" /></button>
                    </div>
                  </>
                )}
              </div>
            </ScrollScale>
            {images.length > 1 && (
              <div className="mt-4 flex justify-center gap-1.5 md:justify-start" aria-hidden="true">
                {images.map((_, i) => <span key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-brand" : "w-1.5 bg-current opacity-30"}`} />)}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:col-span-5">
            <Reveal>
              <p className={`eyebrow tabular-nums ${dark ? "!text-accent" : ""}`}>{num} / {String(total).padStart(2, "0")}{product.category ? ` \u00B7 ${product.category}` : ""}</p>
              <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">{product.name}</h2>
              {price && (
                <p className="mt-4 text-[26px] font-medium tracking-tight">
                  <PriceTag price={product.price} compareAtPrice={product.compare_at_price} currency={product.currency} />
                </p>
              )}
              {product.description && (
                <p className={`mt-5 line-clamp-3 max-w-md text-[17px] leading-relaxed ${dark ? "text-surface-light/75" : "text-content-secondary"}`}>{product.description}</p>
              )}
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <EnquireLink product={product} number={number} siteUrl={siteUrl} className="inline-flex min-h-[52px] items-center rounded-full bg-brand px-8 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98]">
                  Enquire on WhatsApp
                </EnquireLink>
                <Link href={`/products/${product.slug}`} className={`inline-flex min-h-[48px] items-center gap-1.5 text-[16px] font-medium transition-opacity hover:opacity-70 ${dark ? "text-accent" : "text-walnut"}`}>
                  View details <ArrowRight />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
