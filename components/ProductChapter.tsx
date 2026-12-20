"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import EnquireLink from "@/components/EnquireLink";
import { ArrowRight } from "@/components/Icons";

type P = { name: string; slug: string; price: number | null; currency: string; category?: string; image?: string };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Apple-style pinned chapter: the photo stays on screen while it expands from an inset
 * rounded card to full-bleed, then the product name and Enquire button rise over it.
 */
export default function ProductChapter({ product, dark, number, siteUrl }: { product: P; dark: boolean; number: string; siteUrl: string }) {
  const sec = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const over = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = sec.current, f = frame.current, ph = photo.current, sh = shade.current, t = title.current, o = over.current;
    if (!s || !f || !ph || !sh || !t || !o) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.style.height = "100dvh";
      f.style.clipPath = "none"; ph.style.transform = "none"; sh.style.opacity = "1";
      t.style.opacity = "0"; o.style.opacity = "1"; o.style.transform = "none"; o.style.pointerEvents = "auto";
      return;
    }

    let raf = 0;
    const apply = () => {
      raf = 0;
      const r = s.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - window.innerHeight));
      const e = ease(clamp(p / 0.5));
      const mobile = window.innerWidth < 768;
      const top = (mobile ? 30 : 27) * (1 - e), side = (mobile ? 5 : 6) * (1 - e), bottom = 5 * (1 - e), rad = (mobile ? 28 : 40) * (1 - e);
      f.style.clipPath = `inset(${top}% ${side}% ${bottom}% ${side}% round ${rad}px)`;
      ph.style.transform = `scale(${1.16 - 0.16 * e})`;
      sh.style.opacity = String(e);
      const tt = clamp(p / 0.28);
      t.style.opacity = String(1 - tt);
      t.style.transform = `translate3d(0, ${-34 * tt}px, 0)`;
      const ov = clamp((p - 0.55) / 0.25);
      o.style.opacity = String(ov);
      o.style.transform = `translate3d(0, ${(1 - ov) * 32}px, 0)`;
      o.style.pointerEvents = ov > 0.4 ? "auto" : "none";
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };

    // Only listen to scroll while this chapter is on screen
    let listening = false;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !listening) { listening = true; window.addEventListener("scroll", on, { passive: true }); on(); }
      else if (!en.isIntersecting && listening) { listening = false; window.removeEventListener("scroll", on); }
    }, { rootMargin: "100px 0px" });
    io.observe(s);
    apply();
    window.addEventListener("resize", on);
    return () => { io.disconnect(); window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const price = product.price != null ? `${product.currency}\u00A0${Number(product.price).toLocaleString()}` : "";

  return (
    <section ref={sec} className={`relative h-[250dvh] ${dark ? "bg-surface-dark text-surface-light" : "bg-sand text-content"}`}>
      <div className="sticky top-0 h-[100dvh] overflow-hidden">
        {/* Title, visible before the photo expands */}
        <div ref={title} className="absolute inset-x-0 top-[12dvh] px-5 text-center">
          {product.category && <p className={`eyebrow ${dark ? "!text-accent" : ""}`}>{product.category}</p>}
          <h2 className="mx-auto mt-4 max-w-5xl text-[clamp(2.75rem,9vw,7.5rem)]">{product.name}</h2>
        </div>

        {/* The photo */}
        <div ref={frame} className="absolute inset-0" style={{ clipPath: "inset(30% 5% 5% 5% round 28px)" }}>
          <div ref={photo} className="absolute inset-0" style={{ transform: "scale(1.16)" }}>
            {product.image ? (
              <Image src={product.image} alt={product.name} fill sizes="100vw" className="object-cover" loading="lazy" />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(120%_90%_at_30%_20%,#F7E8D8_0%,#E6D0B7_55%,#D3B999_100%)]" />
            )}
          </div>
          <div ref={shade} className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" style={{ opacity: 0 }} />
        </div>

        {/* Name + actions, rising over the full-bleed photo */}
        <div ref={over} className="chapter-over absolute inset-x-0 bottom-0 z-10 px-5 pb-12 text-center text-surface-light md:pb-20" style={{ opacity: 0, pointerEvents: "none" }}>
          <h2 className="mx-auto max-w-5xl text-[clamp(2.75rem,9vw,7.5rem)]">{product.name}</h2>
          {price && <p className="mt-3 text-[19px] tabular-nums text-surface-light/80 md:text-[22px]">{price}</p>}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <EnquireLink product={product} number={number} siteUrl={siteUrl} className="inline-flex min-h-[48px] items-center rounded-full bg-surface-light px-8 text-[15px] font-medium text-walnut transition-[background-color,transform] duration-300 hover:bg-accent active:scale-[0.98]">
              Enquire
            </EnquireLink>
            <Link href={`/products/${product.slug}`} className="inline-flex min-h-[48px] items-center gap-1.5 text-[16px] font-medium text-surface-light transition-opacity hover:opacity-70">
              View details <ArrowRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
