"use client";

import { usePathname } from "next/navigation";

// Public nav/footer everywhere except the admin area. Rendered on the server and passed in.
export default function SiteChrome({ nav, footer, children }: { nav: React.ReactNode; footer: React.ReactNode; children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-walnut focus:px-5 focus:py-3 focus:text-surface-light">
        Skip to content
      </a>
      {nav}
      <main id="main">{children}</main>
      {footer}
    </>
  );
}
