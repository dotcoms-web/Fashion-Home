import Image from "next/image";
import { notFound } from "next/navigation";
import { supabasePublic } from "@/lib/supabase/public";
import { getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";
import WhatsAppButton from "@/components/WhatsAppButton";
import StickyEnquire from "@/components/StickyEnquire";
import ShareProduct from "@/components/ShareProduct";
import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PriceTag from "@/components/PriceTag";
import type { Product } from "@/types";

export const revalidate = 60;

// Pre-build every published product; new products are built on first visit, then cached.
export async function generateStaticParams() {
  const { data } = await supabasePublic().from("products").select("slug").eq("is_published", true);
  return (data ?? []).map((p: { slug: string }) => ({ slug: p.slug }));
}

// Rich link preview (photo, name, price) when the link is pasted into WhatsApp.
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { data: p } = await supabasePublic().from("products").select("name,description,price,currency,images").eq("slug", params.slug).eq("is_published", true).maybeSingle();
  if (!p) return {};
  const price = p.price != null ? ` - ${p.currency} ${Number(p.price).toLocaleString()}` : "";
  const title = `${p.name}${price} | Fashion Home`;
  const description = (p.description || "See photos and details, and enquire on WhatsApp.").replace(/\s+/g, " ").slice(0, 160);
  const image = p.images?.[0];
  return {
    title, description,
    openGraph: { title, description, type: "website", siteName: "Fashion Home", images: image ? [{ url: image, alt: p.name, type: "image/jpeg" }] : [] },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : [] },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const supabase = supabasePublic();
  const { data: product } = await supabase.from("products").select("*, categories(*)").eq("slug", params.slug).eq("is_published", true).single();
  if (!product) return notFound();

  const p = product as Product;
  const images = p.images ?? [];
  const number = await getWhatsAppNumber(supabase);
  const siteUrl = getSiteUrl();
  const mini = { name: p.name, slug: p.slug, price: p.price, currency: p.currency };
  const miniWithId = { ...mini, id: p.id };
  const price = p.price != null ? `${p.currency}\u00A0${Number(p.price).toLocaleString()}` : "";

  return (
    <div className="pb-32">
      <header className="container-apple pt-16 text-center md:pt-24">
        {p.categories?.name && <p className="eyebrow">{p.categories.name}</p>}
        <h1 className="mx-auto mt-4 max-w-5xl text-[clamp(2.75rem,8vw,7rem)] text-content">{p.name}</h1>
        {price && (
          <p className="mt-3 text-[20px] text-content-secondary md:text-[24px]">
            <PriceTag price={p.price} compareAtPrice={p.compare_at_price} currency={p.currency} />
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton product={mini} number={number} siteUrl={siteUrl} />
          <ShareProduct product={miniWithId} />
        </div>
      </header>

      {/* Mobile: swipe strip. Desktop: big lead photo, then a two-up grid. */}
      <div className="mt-6 md:mt-10">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 md:hidden">
          {images.length === 0 && <div className="aspect-[4/5] w-full rounded-[28px] bg-sand" />}
          {images.map((img, i) => (
            <div key={img} className="relative aspect-[4/5] w-[86vw] shrink-0 snap-center overflow-hidden rounded-[28px] bg-sand">
              <Image src={img} alt={`${p.name}, photo ${i + 1}`} fill sizes="86vw" className="object-cover" priority={i === 0} />
            </div>
          ))}
        </div>
        {images.length > 1 && <p className="mt-3 text-center text-[13px] text-content-secondary md:hidden">Swipe for more photos</p>}

        <div className="container-apple hidden space-y-5 md:block">
          {images[0] && (
            <Reveal>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[44px] bg-sand">
                <Image src={images[0]} alt={p.name} fill sizes="1320px" className="object-cover" priority />
              </div>
            </Reveal>
          )}
          {images.length > 1 && (
            <div className="grid grid-cols-2 gap-5">
              {images.slice(1).map((img, i) => (
                <Reveal key={img} delay={(i % 2) * 90}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] bg-sand">
                    <Image src={img} alt={`${p.name}, photo ${i + 2}`} fill sizes="660px" className="object-cover" loading="lazy" />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>

      {p.description && (
        <section className="container-apple py-20 md:py-32">
          <Reveal>
            <p className="mx-auto max-w-2xl whitespace-pre-line text-[19px] leading-[1.55] text-content md:text-[24px]">{p.description}</p>
          </Reveal>
        </section>
      )}

      <StickyEnquire product={miniWithId} number={number} siteUrl={siteUrl} price={price} />
    </div>
  );
}
