"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/products", label: "Collection" },
  { href: "/#story", label: "Our Story" },
  { href: "/#how", label: "How to Order" },
];

export default function NavBar({ whatsapp }: { whatsapp: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const wa = whatsapp ? `https://wa.me/${whatsapp}` : undefined;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition duration-500 ${
          scrolled || open ? "border-b border-hairline bg-surface-light/85 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav className="container-apple flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Fashion Home">
            <Image src="/logo-mark.png" alt="" width={44} height={40} className="h-9 w-auto" priority />
            <span className="font-display text-[20px] font-semibold uppercase tracking-[0.16em] text-walnut">
              Fashion Home
            </span>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="group relative text-[13px] uppercase tracking-[0.16em] text-content-secondary transition hover:text-walnut">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-walnut transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-walnut px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.16em] text-surface-light transition hover:bg-content">
                WhatsApp
              </a>
            )}
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
          >
            <span className={`h-px w-6 bg-walnut transition duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-6 bg-walnut transition duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`h-px w-6 bg-walnut transition duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-30 flex flex-col justify-center bg-surface-light px-8 pt-16 md:hidden">
          <ul className="space-y-6">
            {links.map((l, i) => (
              <li key={l.href} className="menu-item" style={{ ["--d" as string]: `${120 + i * 90}ms` }}>
                <Link href={l.href} className="font-display text-5xl text-walnut">{l.label}</Link>
              </li>
            ))}
          </ul>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-primary menu-item mt-12" style={{ ["--d" as string]: "480ms" }}>
              Chat on WhatsApp
            </a>
          )}
        </div>
      )}
    </>
  );
}
