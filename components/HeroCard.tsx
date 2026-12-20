"use client";

import { useEffect, useRef } from "react";

/** Full-screen hero card. The photo drifts and the card eases back as you scroll away. */
export default function HeroCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = ref.current;
    if (!card || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const photo = card.querySelector<HTMLElement>("[data-parallax]");
    const content = card.querySelector<HTMLElement>("[data-hero-content]");
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, window.scrollY / window.innerHeight);
      card.style.transform = `scale(${1 - p * 0.05})`;
      if (photo) photo.style.transform = `translate3d(0, ${p * 70}px, 0) scale(${1 + p * 0.05})`;
      if (content) { content.style.transform = `translate3d(0, ${-p * 40}px, 0)`; content.style.opacity = String(1 - p * 0.9); }
    };
    const on = () => { if (!raf && window.scrollY < window.innerHeight * 1.2) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return <div ref={ref} className={className}>{children}</div>;
}
