/** A tiny decorative Santa hat, perched on the logo mark for the holidays. */
export default function SantaHat({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M2 15.5 C1 7.5 6 1.5 13 2.2 C18 2.8 17 7.5 13.5 9.5 C17 10.5 15.5 14.5 12 15.5 Z"
        fill="#B4491F"
      />
      <circle cx="14.5" cy="8" r="2.1" fill="#FFF7E8" />
      <ellipse cx="9" cy="15.5" rx="7.5" ry="2.6" fill="#FFF7E8" />
    </svg>
  );
}
