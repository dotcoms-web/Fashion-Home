import Link from "next/link";
import SignOutButton from "@/components/admin/SignOutButton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 shrink-0 border-r border-hairline p-6 dark:border-hairline-dark">
        <Link href="/admin" className="text-[15px] font-semibold tracking-tightest">
          Fashion Home
        </Link>
        <p className="mt-0.5 text-[12px] text-content-secondary">Admin</p>

        <nav className="mt-8 space-y-1 text-[14px]">
          <Link
            href="/admin"
            className="block rounded-lg px-3 py-2 text-content-secondary transition hover:bg-black/[0.04] hover:text-content dark:hover:bg-white/[0.06]"
          >
            Products
          </Link>
          <Link
            href="/admin/products/new"
            className="block rounded-lg px-3 py-2 text-content-secondary transition hover:bg-black/[0.04] hover:text-content dark:hover:bg-white/[0.06]"
          >
            Add product
          </Link>
        </nav>

        <div className="mt-10">
          <SignOutButton />
        </div>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
