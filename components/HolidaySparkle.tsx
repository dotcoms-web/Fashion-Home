/**
 * Small twinkling sparkles for the hero, visible at every breakpoint
 * (unlike FloatingOrnaments, which is desktop-only). Positioned in the
 * margins, well clear of the headline, CTA buttons and photo, so nothing
 * is ever covered. Decorative only: aria-hidden, pointer-events-none.
 */
const SPARKLES = [
  { top: "2%", left: "90%", size: 14, duration: 2.6, delay: 0 },
  { top: "9%", left: "6%", size: 10, duration: 3.1, delay: -1.1 },
  { top: "40%", left: "95%", size: 11, duration: 2.8, delay: -0.6 },
  { top: "0%", left: "46%", size: 9, duration: 2.4, delay: -1.8 },
];

export default function HolidaySparkle() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-visible">
      {SPARKLES.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="sparkle-twinkle absolute"
          style={
            {
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDuration: `${s.duration}s`,
              animationDelay: `${s.delay}s`,
            } as React.CSSProperties
          }
        >
          <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#EE9A70" />
        </svg>
      ))}
    </div>
  );
}
