"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SantaHat from "@/components/SantaHat";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Collection" },
  { href: "/#story", label: "Our Story" },
  { href: "/#how", label: "How to Order" },
];

export default function NavBar({ whatsapp }: { whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wa = whatsapp ? `https://wa.me/${whatsapp}` : undefined;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-2 z-40 px-3 pt-[env(safe-area-inset-top)] md:top-4">
      <nav aria-label="Main" className="glass mx-auto flex h-12 max-w-[1100px] md:h-14 items-center justify-between rounded-full pl-4 pr-2 md:pl-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-full" aria-label="Fashion Home, home">
          <span className="relative inline-flex h-6 w-auto md:h-7">
            <Image src="/logo-mark.png" alt="" width={44} height={40} className="h-6 w-auto md:h-7" priority />
            <SantaHat className="absolute left-[1px] -top-[7px] h-[13px] w-[13px] -rotate-[12deg] md:-top-[8px] md:h-[15px] md:w-[15px]" />
          </span>
          <span translate="no" className="text-[12px] font-semibold uppercase tracking-[0.2em] text-walnut md:text-[13px]">Fashion Home</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-[14px] text-content-secondary transition-colors hover:text-walnut">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="hidden h-10 items-center rounded-full bg-brand px-5 text-[13px] font-medium text-surface-light transition-colors hover:bg-brand-hover md:inline-flex">
              WhatsApp
            </a>
          )}
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full md:hidden"
          >
            <span className={`h-[1.5px] w-5 bg-walnut transition-transform duration-300 ${open ? "translate-y-[3.75px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] w-5 bg-walnut transition-transform duration-300 ${open ? "-translate-y-[3.75px] -rotate-45" : ""}`} />
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass mx-auto mt-2 max-w-[1100px] rounded-[28px] p-6 md:hidden">
          <ul className="space-y-1">
            {links.map((l, i) => (
              <li key={l.href} className="menu-item" style={{ ["--d" as string]: `${60 + i * 70}ms` }}>
                <Link href={l.href} className="block py-2 text-[32px] font-medium tracking-tightest text-walnut">{l.label}</Link>
              </li>
            ))}
          </ul>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary menu-item mt-6" style={{ ["--d" as string]: "300ms" }}>
              Chat on WhatsApp
            </a>
          )}
        </div>
      )}
    </header>
  );
}
