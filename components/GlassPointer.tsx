"use client";

import { useEffect } from "react";

/** Moves the glass sheen to wherever the finger or cursor is on a glass element. */
export default function GlassPointer() {
  useEffect(() => {
    let raf = 0;
    let el: HTMLElement | null = null;
    let x = 0, y = 0;
    const move = (e: PointerEvent) => {
      const t = (e.target as Element | null)?.closest<HTMLElement>(".glass, .glass-dark");
      if (!t) return;
      el = t; x = e.clientX; y = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${x - r.left}px`);
        el.style.setProperty("--my", `${y - r.top}px`);
      });
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", move, { passive: true });
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerdown", move); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return null;
}
