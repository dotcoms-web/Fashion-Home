"use client";

import { useEffect, useRef, useState } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

// "Christmas Tree with Lights" by Eva Schicker, from LottieFiles' free public
// library (Lottie Simple License: free for commercial use). Fetched directly
// from LottieFiles' own CDN at runtime, not bundled into the site.
// https://lottiefiles.com/free-animation/christmas-tree-with-lights-CRImviCxwx
const SRC = "https://assets-v2.lottiefiles.com/a/1851d364-bfbc-11ef-afc8-cfa6c8012a8f/qotqqW0Cx8.lottie";

/** A real, professionally-animated Christmas tree, loaded only once it scrolls into view. */
export default function ChristmasTree() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`xmas-tree mx-auto w-full max-w-[260px] ${inView ? "in-view" : ""}`}>
      {inView && (
        <DotLottieReact
          src={SRC}
          autoplay={!reducedMotion}
          loop={!reducedMotion}
          className="h-auto w-full"
        />
      )}
    </div>
  );
}
