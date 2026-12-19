"use client";

import { useEffect, useRef } from "react";

/** Grows from `from` to full size as the element scrolls into view (Apple-style reveal). */
export default function ScrollScale({ children, className = "", from = 0.9 }: { children: React.ReactNode; className?: string; from?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.transform = "none"; return; }
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - el.getBoundingClientRect().top) / (vh * 0.75)));
      el.style.transform = `scale(${from + (1 - from) * p})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [from]);

  return <div ref={ref} className={`will-change-transform ${className}`} style={{ transform: `scale(${from})` }}>{children}</div>;
}
