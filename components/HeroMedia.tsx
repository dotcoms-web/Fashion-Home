"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowRight } from "@/components/Icons";

/** Large hero photo with a gentle scroll parallax. Falls back to a tonal studio panel. */
export default function HeroMedia({
  src,
  chipLabel,
  chipHref,
}: {
  src?: string;
  chipLabel: string;
  chipHref: string;
}) {
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = inner.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, window.scrollY / (window.innerHeight * 0.9));
      el.style.transform = `translate3d(0, ${p * 70}px, 0) scale(${1 + p * 0.07})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-[28px] bg-sand md:rounded-[40px]">
      <div ref={inner} className="absolute inset-0 will-change-transform">
        {src ? (
          <Image src={src} alt="Fashion Home showroom" fill priority sizes="100vw" className="scale-in object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(120%_90%_at_30%_20%,#F7E8D8_0%,#E6D0B7_55%,#D3B999_100%)]">
            <Image src="/logo-mark.png" alt="" width={260} height={235} priority className="w-40 opacity-60 md:w-64" />
          </div>
        )}
      </div>
      <Link
        href={chipHref}
        className="glass absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-full pl-5 pr-4 text-[14px] font-medium text-walnut transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] md:bottom-6 md:left-6"
      >
        {chipLabel}
        <ArrowRight />
      </Link>
    </div>
  );
}
