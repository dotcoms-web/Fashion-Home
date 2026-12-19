import Image from "next/image";
import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Product } from "@/types";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const supabase = supabaseServer();
  const { data: product } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("slug", params.slug)
    .eq("is_published", true)
    .single();

  if (!product) return notFound();

  const p = product as Product;
  const images = p.images ?? [];
  const number = await getWhatsAppNumber(supabase);
  const href = buildWhatsAppLink({ product: p, number, siteUrl: getSiteUrl() });

  return (
    <div className="pb-28 md:pb-0">
      <div className="mx-auto grid max-w-[1200px] gap-6 md:grid-cols-2 md:gap-14 md:px-10 md:py-10">
        {/* Photos: full-bleed swipe strip on mobile, stacked grid on desktop */}
        <div>
          <div className="flex snap-x snap-mandatory gap-2 overflow-x-auto md:hidden [scrollbar-width:none]">
            {images.length === 0 && <div className="aspect-square w-full bg-black/[0.04]" />}
            {images.map((img, i) => (
              <div key={img} className="relative aspect-square w-full shrink-0 snap-center bg-black/[0.03]">
                <Image src={img} alt={`${p.name} ${i + 1}`} fill sizes="100vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
          <div className="hidden space-y-4 md:block">
            {images.map((img, i) => (
              <div key={img} className="relative aspect-square overflow-hidden rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
                <Image src={img} alt={`${p.name} ${i + 1}`} fill sizes="50vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
          {images.length > 1 && (
            <p className="mt-2 text-center text-[12px] text-content-secondary md:hidden">
              Swipe for more photos · {images.length}
            </p>
          )}
        </div>

        <div className="px-6 md:sticky md:top-24 md:h-fit md:px-0">
          {p.categories?.name && (
            <p className="text-[12px] uppercase tracking-wideish text-content-secondary">{p.categories.name}</p>
          )}
          <h1 className="mt-2 text-3xl font-semibold tracking-tightest md:text-4xl">{p.name}</h1>
          {p.price != null && (
            <p className="mt-3 text-xl text-content-secondary">
              {p.currency} {Number(p.price).toLocaleString()}
            </p>
          )}
          {p.description && (
            <p className="mt-6 whitespace-pre-line text-[16px] leading-relaxed text-content-secondary">{p.description}</p>
          )}
          <WhatsAppButton href={href} className="mt-8 hidden md:inline-flex" />
        </div>
      </div>

      {/* Sticky enquire bar, mobile only */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-surface-light/90 px-4 pt-3 backdrop-blur-xl md:hidden dark:border-hairline-dark dark:bg-surface-dark/90"
           style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <WhatsAppButton href={href} className="w-full" />
      </div>
    </div>
  );
}
