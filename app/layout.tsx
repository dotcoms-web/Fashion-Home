import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import GlassPointer from "@/components/GlassPointer";
import Snowfall from "@/components/Snowfall";
import FairyLights from "@/components/FairyLights";
import { supabasePublic } from "@/lib/supabase/public";
import { getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";

const font = Outfit({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: getSiteUrl() ? new URL(getSiteUrl()) : undefined,
  title: "Fashion Home | Furniture, Considered",
  description: "Sofas and furniture made to be lived with. Browse the collection and enquire on WhatsApp.",
};
export const viewport: Viewport = { themeColor: "#FAF8F4", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const whatsapp = await getWhatsAppNumber(supabasePublic());
  return (
    <html lang="en" className={font.variable}>
      <body>
        <GlassPointer />
        <FairyLights />
        <Snowfall />
        <SiteChrome nav={<NavBar whatsapp={whatsapp} />} footer={<Footer whatsapp={whatsapp} />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
