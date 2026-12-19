import Link from "next/link";

export default function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline bg-surface-light/80 backdrop-blur-xl dark:border-hairline-dark dark:bg-surface-dark/80">
      <nav className="container-apple flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tightest"
        >
          Fashion Home
        </Link>
        <div className="flex items-center gap-8 text-[13px] text-content-secondary">
          <Link href="/products" className="transition hover:text-accent">
            Collection
          </Link>
          <Link href="/#story" className="transition hover:text-accent">
            Our Story
          </Link>
        </div>
      </nav>
    </header>
  );
}
