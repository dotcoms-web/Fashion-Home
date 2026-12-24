"use client";

import { useEffect, useRef, useState } from "react";

// Lights scattered across the three tiers (SVG user-space coordinates).
const LIGHTS = [
  { x: 90, y: 95 }, { x: 78, y: 106 }, { x: 103, y: 106 },
  { x: 90, y: 136 }, { x: 64, y: 149 }, { x: 116, y: 149 }, { x: 48, y: 161 }, { x: 132, y: 161 },
  { x: 90, y: 181 }, { x: 60, y: 196 }, { x: 120, y: 196 }, { x: 34, y: 207 }, { x: 146, y: 207 }, { x: 90, y: 207 },
];

// Ornaments hang from a branch point with a short string, swinging from that attach point.
const ORNAMENTS = [
  { attachX: 65, attachY: 129, dropY: 141, r: 5, fill: "#C65A33" },
  { attachX: 116, attachY: 129, dropY: 141, r: 5, fill: "#EE9A70" },
  { attachX: 48, attachY: 189, dropY: 201, r: 5.5, fill: "#EE9A70" },
  { attachX: 132, attachY: 189, dropY: 201, r: 5.5, fill: "#C65A33" },
];

/** A compact, gradually-revealed Christmas tree: lights ignite one by one, ornaments sway, star glows. */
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
    <div
      ref={ref}
      aria-hidden="true"
      className={`xmas-tree mx-auto w-full max-w-[220px] ${inView ? "in-view" : ""}`}
    >
      <svg viewBox="0 0 180 240" className="h-auto w-full overflow-visible">
        {/* Trunk */}
        <rect x="78" y="214" width="24" height="20" rx="2" fill="#5C584E" />

        {/* Tiers, bottom to top so higher tiers overlap lower ones */}
        <polygon points="22,214 158,214 90,162" fill="#173B2C" />
        <polygon points="40,168 140,168 90,112" fill="#1E4A37" />
        <polygon points="58,122 122,122 90,70" fill="#255A42" />

        {/* Ornaments: string + swinging bauble, each its own group pivoting at the attach point */}
        {ORNAMENTS.map((o, i) => (
          <g key={i} className="tree-ornament" style={{ transformOrigin: `${o.attachX}px ${o.attachY}px`, animationDelay: `${i * 260}ms` }}>
            <line x1={o.attachX} y1={o.attachY} x2={o.attachX} y2={o.dropY - o.r} stroke="#5C584E" strokeWidth="0.8" />
            <circle cx={o.attachX} cy={o.dropY} r={o.r} fill={o.fill} />
            <circle cx={o.attachX - o.r * 0.35} cy={o.dropY - o.r * 0.35} r={o.r * 0.28} fill="#FFF7E8" opacity="0.55" />
          </g>
        ))}

        {/* Lights */}
        {LIGHTS.map((l, i) => (
          <circle
            key={i}
            cx={l.x}
            cy={l.y}
            r="2.6"
            className="tree-light"
            style={{ animationDelay: `${i * 130}ms`, animationDuration: `${2200 + (i % 5) * 220}ms` }}
          />
        ))}

        {/* Star */}
        <g className="tree-star">
          <path
            d="M90 40 L94 52 L107 52 L96 60 L100 73 L90 65 L80 73 L84 60 L73 52 L86 52 Z"
            fill="#EE9A70"
          />
        </g>
      </svg>
    </div>
  );
}
