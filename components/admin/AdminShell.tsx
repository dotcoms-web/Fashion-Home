"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import SignOutButton from "@/components/admin/SignOutButton";

const links = [
  { href: "/admin", label: "Products" },
  { href: "/admin/products/new", label: "Add product" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/hotspots", label: "Shop the room" },
  { href: "/admin/settings", label: "Settings" },
  { href: "/", label: "View site ↗" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  if (pathname === "/admin/login") return <>{children}</>;

  const nav = (
    <nav className="space-y-1 text-[15px]">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`flex min-h-[44px] items-center rounded-lg px-3 transition hover:bg-black/[0.04] dark:hover:bg-white/[0.06] ${
            pathname === l.href ? "bg-black/[0.05] font-medium dark:bg-white/[0.08]" : "text-content-secondary"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen md:flex">
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-hairline bg-surface-light/90 px-4 backdrop-blur-xl md:hidden dark:border-hairline-dark dark:bg-surface-dark/90">
        <span className="text-[15px] font-semibold tracking-tightest">Fashion Home · Admin</span>
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="flex h-11 w-11 items-center justify-center rounded-lg">
          <span className="text-xl">{open ? "✕" : "☰"}</span>
        </button>
      </header>
      {open && (
        <div className="fixed inset-x-0 top-14 z-20 border-b border-hairline bg-surface-light p-4 md:hidden dark:border-hairline-dark dark:bg-surface-dark">
          {nav}
          <div className="mt-3 px-3"><SignOutButton /></div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-hairline p-6 md:block dark:border-hairline-dark">
        <Link href="/admin" className="text-[15px] font-semibold tracking-tightest">Fashion Home</Link>
        <p className="mb-8 mt-0.5 text-[12px] text-content-secondary">Admin</p>
        {nav}
        <div className="mt-10 px-3"><SignOutButton /></div>
      </aside>

      <main className="min-w-0 flex-1 p-4 pb-16 md:p-8">{children}</main>
    </div>
  );
}
