/**
 * A few gold and champagne baubles drifting slowly around the hero section.
 * Positioned in the margins so they never sit over the headline, CTAs or
 * product photo. Decorative only: aria-hidden, pointer-events-none.
 *
 * Note: gold/champagne are used here only for this seasonal decoration, not
 * as a change to the site's Forest & Terracotta palette.
 */
const ORNAMENTS = [
  { top: "4%", left: "2%", size: 26, duration: 13, delay: 0, colorA: "#E7C27D", colorB: "#C9A227" },
  { top: "16%", left: "92%", size: 18, duration: 10.5, delay: -3, colorA: "#F3DDB5", colorB: "#D4AF7A" },
  { top: "72%", left: "6%", size: 20, duration: 12, delay: -6, colorA: "#D4AF7A", colorB: "#B9893F" },
  { top: "86%", left: "88%", size: 24, duration: 14.5, delay: -2, colorA: "#F3DDB5", colorB: "#C9A227" },
  { top: "46%", left: "97%", size: 15, duration: 9.5, delay: -5, colorA: "#E7C27D", colorB: "#D4AF7A" },
];

export default function FloatingOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden overflow-visible md:block">
      {ORNAMENTS.map((o, i) => (
        <span
          key={i}
          className="ornament-float absolute rounded-full"
          style={
            {
              top: o.top,
              left: o.left,
              width: `${o.size}px`,
              height: `${o.size}px`,
              background: `radial-gradient(circle at 32% 28%, #FFFBF0 0%, ${o.colorA} 38%, ${o.colorB} 100%)`,
              boxShadow: `0 4px 14px rgba(185,137,63,0.25)`,
              animationDuration: `${o.duration}s`,
              animationDelay: `${o.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
