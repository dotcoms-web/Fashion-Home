import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display" });
const sans = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Fashion Home — Furniture, considered.",
  description: "Sofas and furniture pieces designed to be lived with. Browse the collection and enquire directly on WhatsApp.",
};
export const viewport: Viewport = { themeColor: "#FAF1E8" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const whatsapp = await getWhatsAppNumber(supabaseServer());
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SiteChrome nav={<NavBar whatsapp={whatsapp} />} footer={<Footer whatsapp={whatsapp} />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
