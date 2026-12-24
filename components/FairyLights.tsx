/**
 * A thin strand of warm-white fairy lights draped along the very top edge
 * of the viewport, behind the floating nav pill. CSS-only glow + flicker,
 * each bulb on its own randomized timing so they don't blink in unison.
 * Decorative only: aria-hidden and pointer-events-none throughout.
 */
const BULB_COUNT = 16;

const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => {
  const left = (i / (BULB_COUNT - 1)) * 100;
  // Sag like a real strung cable: lowest in the middle, higher at the ends.
  const t = i / (BULB_COUNT - 1);
  const sag = Math.sin(t * Math.PI) * 10;
  const duration = 3.2 + ((i * 53) % 7) * 0.5;
  const delay = -((i * 97) % 40) / 10;
  return { id: i, left, sag, duration, delay };
});

export default function FairyLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[39] h-8 overflow-hidden md:h-10">
      <svg
        className="absolute inset-x-0 top-0 h-full w-full opacity-40"
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 2 Q 50 18 100 2"
          fill="none"
          stroke="#173B2C"
          strokeWidth="0.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {BULBS.map((b) => (
        <span
          key={b.id}
          className="fairy-bulb"
          style={
            {
              left: `${b.left}%`,
              top: `${4 + b.sag}px`,
              animationDuration: `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
