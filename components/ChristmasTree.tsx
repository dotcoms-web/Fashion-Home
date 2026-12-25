"use client";

import { useEffect, useRef, useState } from "react";

// "Christmas Tree with Lights" by Eva Schicker, from LottieFiles' free public
// library (Lottie Simple License: free for commercial use, no attribution
// required). Loaded via LottieFiles' own official embed player (the same
// embed they generate for social-media link previews), so there's no new
// npm dependency and no custom canvas sizing to get wrong.
// https://lottiefiles.com/free-animation/christmas-tree-with-lights-CRImviCxwx
const EMBED_SRC = "https://embed.lottiefiles.com/animation/1043418";

/** A real, professionally-animated Christmas tree, loaded only once it scrolls into view. */
export default function ChristmasTree() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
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
    <div ref={ref} aria-hidden="true" className={`xmas-tree mx-auto aspect-[4/3] w-full max-w-[320px] ${inView ? "in-view" : ""}`}>
      {inView && (
        <iframe
          src={EMBED_SRC}
          title="Christmas tree animation"
          className="h-full w-full border-0"
          loading="lazy"
          allow="autoplay"
        />
      )}
    </div>
  );
}
