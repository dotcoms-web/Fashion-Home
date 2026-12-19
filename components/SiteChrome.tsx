"use client";

import { usePathname } from "next/navigation";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

// Shows the public nav/footer everywhere except the admin area.
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;

  return (
    <>
      <NavBar />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  );
}
