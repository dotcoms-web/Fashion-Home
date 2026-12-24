"use client";

import { useState } from "react";

/**
 * A small festive gift box. Tap to "unwrap" it and reveal a holiday offer,
 * with a WhatsApp link to claim it. Edit OFFER_TEXT / OFFER_LINK_LABEL below
 * to match your real promotion before the holidays start.
 */
const OFFER_TITLE = "A little holiday surprise";
const OFFER_TEXT = "Enjoy a special Christmas price on selected pieces this month. Message us on WhatsApp and mention \u201CHoliday Surprise\u201D to claim it.";

export default function GiftBox({ whatsappHref }: { whatsappHref: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="gift-reveal"
        className="gift-box group flex h-20 w-20 items-center justify-center md:h-24 md:w-24"
        aria-label={open ? "Close holiday surprise" : "Open your holiday surprise"}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
          {/* Box base */}
          <rect x="18" y="46" width="64" height="42" rx="4" fill="#B4491F" />
          <rect x="18" y="46" width="64" height="42" rx="4" fill="url(#giftShade)" />
          {/* Vertical ribbon */}
          <rect x="44" y="46" width="12" height="42" fill="#EE9A70" />
          {/* Lid */}
          <g className="gift-lid">
            <rect x="12" y="34" width="76" height="16" rx="4" fill="#963A14" />
            <rect x="44" y="34" width="12" height="16" fill="#EE9A70" />
            {/* Bow */}
            <path d="M50 34 C38 22 24 24 30 34 C24 30 18 40 32 38 Z" fill="#EE9A70" />
            <path d="M50 34 C62 22 76 24 70 34 C76 30 82 40 68 38 Z" fill="#EE9A70" />
            <circle cx="50" cy="33" r="4.5" fill="#C65A33" />
          </g>
          {/* Sparkles, shown only once opened */}
          {open && (
            <g className="gift-sparkles">
              <circle cx="22" cy="30" r="2" fill="#EE9A70" />
              <circle cx="80" cy="26" r="1.6" fill="#C65A33" />
              <circle cx="65" cy="16" r="1.8" fill="#EE9A70" />
              <circle cx="32" cy="14" r="1.6" fill="#C65A33" />
            </g>
          )}
          <defs>
            <linearGradient id="giftShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="1" stopColor="#000000" stopOpacity="0.08" />
            </linearGradient>
          </defs>
        </svg>
      </button>

      <p className="mt-2 text-[13px] font-medium text-content-secondary">
        {open ? "Tap to close" : "Tap for a holiday surprise"}
      </p>

      <div
        id="gift-reveal"
        role="region"
        aria-live="polite"
        className={`gift-reveal mt-4 w-full max-w-sm overflow-hidden transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
        style={{ display: "grid" }}
      >
        <div className="min-h-0">
          <div className="glass rounded-[24px] px-6 py-5 text-center">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-dark">{OFFER_TITLE}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-content-secondary">{OFFER_TEXT}</p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[48px] items-center rounded-full bg-brand px-7 text-[14px] font-medium text-white transition-colors hover:bg-brand-hover"
            >
              Claim on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
