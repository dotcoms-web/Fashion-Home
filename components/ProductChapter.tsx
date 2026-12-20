"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import EnquireLink from "@/components/EnquireLink";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

type P = { name: string; slug: string; price: number | null; currency: string; category?: string; image?: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * One featured piece. The page scrolls normally (nothing is pinned); the photo simply
 * grows from an inset rounded card to edge-to-edge as it scrolls into view.
 */
export default function ProductChapter({ product, dark, number, siteUrl }: { product: P; dark: boolean; number: string; siteUrl: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current, f = frame.current, ph = photo.current;
    if (!w || !f || !ph) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { f.style.clipPath = "none"; ph.style.transform = "none"; return; }

    let raf = 0;
    const apply = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = clamp((vh * 0.95 - w.getBoundingClientRect().top) / (vh * 0.8));
      const e = ease(p);
      const mobile = window.innerWidth < 768;
      f.style.clipPath = `inset(0 ${(mobile ? 4 : 6) * (1 - e)}% 0 ${(mobile ? 4 : 6) * (1 - e)}% round ${(mobile ? 28 : 44) * (1 - e)}px)`;
      ph.style.transform = `scale(${1.14 - 0.14 * e})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };
    let listening = false;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !listening) { listening = true; window.addEventListener("scroll", on, { passive: true }); on(); }
      else if (!en.isIntersecting && listening) { listening = false; window.removeEventListener("scroll", on); }
    }, { rootMargin: "120px 0px" });
    io.observe(w);
    apply();
    window.addEventListener("resize", on);
    return () => { io.disconnect(); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const price = product.price != null ? `${product.currency}\u00A0${Number(product.price).toLocaleString()}` : "";

  return (
    <section className={dark ? "bg-surface-dark text-surface-light" : "bg-sand text-content"}>
      <div className="container-apple pb-10 pt-20 text-center md:pb-16 md:pt-32">
        <Reveal>
          {product.category && <p className={`eyebrow ${dark ? "!text-accent" : ""}`}>{product.category}</p>}
          <h2 className="mx-auto mt-4 max-w-5xl text-[clamp(2.75rem,9vw,7.5rem)]">{product.name}</h2>
          {price && <p className={`mt-4 text-[19px] tabular-nums md:text-[22px] ${dark ? "text-surface-light/70" : "text-content-secondary"}`}>{price}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <EnquireLink product={product} number={number} siteUrl={siteUrl} className="inline-flex min-h-[48px] items-center rounded-full bg-brand px-8 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98]">
              Enquire
            </EnquireLink>
            <Link href={`/products/${product.slug}`} className={`inline-flex min-h-[48px] items-center gap-1.5 text-[16px] font-medium transition-opacity hover:opacity-70 ${dark ? "text-accent" : "text-walnut"}`}>
              View details <ArrowRight />
            </Link>
          </div>
        </Reveal>
      </div>

      <div ref={wrap} className="relative h-[72svh] overflow-hidden md:h-[88svh]">
        <div ref={frame} className="absolute inset-0" style={{ clipPath: "inset(0 4% 0 4% round 28px)" }}>
          <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`} className="absolute inset-0 block">
            <div ref={photo} className="absolute inset-0" style={{ transform: "scale(1.14)" }}>
              {product.image ? (
                <Image src={product.image} alt={product.name} fill sizes="100vw" className="object-cover" loading="lazy" />
              ) : (
                <div className="h-full w-full bg-[radial-gradient(120%_90%_at_30%_20%,#F4F1EA_0%,#DCE3D6_55%,#B8C7B2_100%)]" />
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-8">
              {price ? <span className="glass-dark rounded-full px-5 py-3 text-[15px] font-medium tabular-nums">{price}</span> : <span />}
              <span className="glass-dark flex h-12 w-12 items-center justify-center rounded-full" aria-hidden="true"><ArrowRight className="h-5 w-5" /></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
