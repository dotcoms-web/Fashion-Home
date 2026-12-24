/**
 * Quiet CSS-only snowfall for the festive season. Fixed over the whole page,
 * behind content interactions (pointer-events-none), so it never blocks taps.
 * Respects prefers-reduced-motion via the global rule in globals.css, which
 * freezes all animations (flakes just sit still rather than falling).
 */
const FLAKES = Array.from({ length: 28 }, (_, i) => {
  // Deterministic "random" spread so server and client render the same markup.
  const seed = i * 137.5;
  const left = seed % 100;
  const size = 3 + (i % 4) * 1.5;
  const duration = 11 + (i % 7) * 2.2;
  const delay = -(i * 1.8) % duration;
  const drift = 14 + (i % 5) * 6;
  const opacity = 0.35 + (i % 4) * 0.12;
  return { left, size, duration, delay, drift, opacity, id: i };
});

export default function Snowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[45] overflow-hidden"
    >
      {FLAKES.map((f) => (
        <span
          key={f.id}
          className="snowflake"
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.duration}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
