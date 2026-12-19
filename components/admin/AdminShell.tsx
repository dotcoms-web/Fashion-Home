"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import SignOutButton from "@/components/admin/SignOutButton";

// Sidebar on admin pages; plain centered content on the login page.
export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin/login") return <>{children}</>;

  const link =
    "block rounded-lg px-3 py-2 text-content-secondary transition hover:bg-black/[0.04] hover:text-content dark:hover:bg-white/[0.06]";

  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-hairline p-6 dark:border-hairline-dark">
        <Link href="/admin" className="text-[15px] font-semibold tracking-tightest">
          Fashion Home
        </Link>
        <p className="mt-0.5 text-[12px] text-content-secondary">Admin</p>
        <nav className="mt-8 space-y-1 text-[14px]">
          <Link href="/admin" className={link}>Products</Link>
          <Link href="/admin/products/new" className={link}>Add product</Link>
          <Link href="/" className={link}>View site ↗</Link>
        </nav>
        <div className="mt-10">
          <SignOutButton />
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-8">{children}</main>
    </div>
  );
}
