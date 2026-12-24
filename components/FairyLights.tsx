/**
 * A warm-white fairy-light strand draped right along the top edge of the
 * floating nav pill (same width and position as NavBar itself), so it reads
 * clearly as "lights on the navigation bar" rather than a faint line at the
 * very top of the viewport. CSS-only glow + flicker, each bulb on its own
 * randomized timing so they don't blink in unison. Decorative only:
 * aria-hidden and pointer-events-none throughout.
 */
const BULB_COUNT = 13;

const BULBS = Array.from({ length: BULB_COUNT }, (_, i) => {
  const left = (i / (BULB_COUNT - 1)) * 100;
  // Sag like a real strung cable: lowest in the middle, higher at the ends.
  const t = i / (BULB_COUNT - 1);
  const sag = Math.sin(t * Math.PI) * 7;
  const duration = 3.2 + ((i * 53) % 7) * 0.5;
  const delay = -((i * 97) % 40) / 10;
  return { id: i, left, sag, duration, delay };
});

export default function FairyLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-2 z-[39] px-3 pt-[env(safe-area-inset-top)] md:top-4">
      <div className="relative mx-auto h-0 max-w-[1100px]">
        <svg
          className="absolute left-0 top-[-11px] h-5 w-full opacity-35 md:top-[-13px]"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
        >
          <path d="M 2 2 Q 50 16 98 2" fill="none" stroke="#173B2C" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
        </svg>
        {BULBS.map((b) => (
          <span
            key={b.id}
            className="fairy-bulb"
            style={
              {
                left: `${b.left}%`,
                top: `${-12 + b.sag}px`,
                animationDuration: `${b.duration}s`,
                animationDelay: `${b.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
