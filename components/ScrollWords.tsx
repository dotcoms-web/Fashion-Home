"use client";

import { useEffect, useRef } from "react";

/** Words light up one by one as the paragraph scrolls through the viewport. */
export default function ScrollWords({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => (w.style.opacity = "1"));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.25)));
      const n = words.length;
      words.forEach((w, i) => {
        const t = Math.min(1, Math.max(0, p * (n + 6) - i));
        w.style.opacity = String(0.16 + 0.84 * t);
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    let listening = false;
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !listening) { listening = true; window.addEventListener("scroll", on, { passive: true }); on(); }
      else if (!en.isIntersecting && listening) { listening = false; window.removeEventListener("scroll", on); }
    }, { rootMargin: "100px 0px" });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w style={{ opacity: 0.16 }}>{w} </span>
      ))}
    </p>
  );
}
