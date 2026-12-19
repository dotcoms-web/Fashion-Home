"use client";

import { usePathname } from "next/navigation";

// Public nav/footer everywhere except the admin area. They are rendered
// on the server and passed in, so they can fetch data.
export default function SiteChrome({
  nav,
  footer,
  children,
}: {
  nav: React.ReactNode;
  footer: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <>
      {nav}
      <main className="pt-16">{children}</main>
      {footer}
    </>
  );
}
