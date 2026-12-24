import Link from "next/link";
import { supabasePublic } from "@/lib/supabase/public";
import { getHeroImage, getHotspots, getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import HeroShop, { type ShopSpot } from "@/components/HeroShop";
import ProductShowcase from "@/components/ProductShowcase";
import CategoryTiles, { type Tile } from "@/components/CategoryTiles";
import Image from "next/image";
import { ArrowRight, WhatsAppIcon } from "@/components/Icons";
import FloatingOrnaments from "@/components/FloatingOrnaments";
import HolidaySparkle from "@/components/HolidaySparkle";
import ChristmasTree from "@/components/ChristmasTree";
import GiftBox from "@/components/GiftBox";
import type { Category, Product } from "@/types";

function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="word-mask">
          <span className="word" style={{ ["--d" as string]: `${start + i * 120}ms` }}>{w}&nbsp;</span>
        </span>
      ))}
    </>
  );
}

const steps = [
  ["Browse", "Explore the collection and find the piece you love."],
  ["Tap Enquire", "Open any product and tap the WhatsApp button."],
  ["Chat With Us", "We reply with details, availability and delivery."],
];

export const revalidate = 60;

export default async function HomePage() {
  const supabase = supabasePublic();
  const [{ data: featured }, { data: categories }, { data: covers }, number, hero] = await Promise.all([
    supabase.from("products").select("*, categories(*)").eq("is_published", true).eq("is_featured", true).order("created_at", { ascending: false }).limit(3),
    supabase.from("categories").select("*").order("name"),
    supabase.from("products").select("category_id, images").eq("is_published", true).order("created_at", { ascending: false }),
    getWhatsAppNumber(supabase),
    getHeroImage(supabase),
  ]);
  const products = (featured ?? []) as Product[];
  const siteUrl = getSiteUrl();
  const waHref = number ? `https://wa.me/${number}` : "/products";

  const coverByCategory = new Map<string, string>();
  (covers ?? []).forEach((p: { category_id: string | null; images: string[] | null }) => {
    if (p.category_id && p.images?.[0] && !coverByCategory.has(p.category_id)) coverByCategory.set(p.category_id, p.images[0]);
  });
  const tiles: Tile[] = ((categories ?? []) as Category[]).map((c) => ({ name: c.name, slug: c.slug, image: c.image_url || coverByCategory.get(c.id) }));
  const spotRows = await getHotspots(supabase);
  const spotIds = spotRows.map((h) => h.product_id);
  const { data: spotProducts } = spotIds.length
    ? await supabase.from("products").select("id,name,slug,price,currency,images").in("id", spotIds).eq("is_published", true)
    : { data: [] };
  const byId = new Map((spotProducts ?? []).map((p: { id: string; name: string; slug: string; price: number | null; currency: string; images: string[] | null }) => [p.id, p]));
  const spots: ShopSpot[] = spotRows.flatMap((h) => {
    const p = byId.get(h.product_id);
    return p ? [{ id: h.id, x: h.x, y: h.y, product: { name: p.name, slug: p.slug, price: p.price, currency: p.currency, image: p.images?.[0] } }] : [];
  });

  return (
    <div>
      {/* HERO: light and airy. Text on the left, arch photo with shoppable dots on the right. */}
      <section className="container-apple relative isolate pb-12 pt-24 md:pb-20 md:pt-28">
        <FloatingOrnaments />
        <HolidaySparkle />
        <div className="grid items-center gap-9 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div className="md:col-span-6">
            <p className="fade-up eyebrow" style={{ ["--d" as string]: "80ms" }}>Fashion Home &middot; Furniture</p>
            <h1 className="type-display mt-4 text-content">
              <span className="block"><Words text="Furniture," start={120} /></span>
              <span className="block font-light text-accent-mid"><Words text="considered." start={300} /></span>
            </h1>
            <div className="fade-up" style={{ ["--d" as string]: "500ms" }}>
              <p className="type-lead mt-6 max-w-[30ch] text-content-secondary">Sofas and pieces made to be lived with, not just looked at.</p>
              <div className="mt-7 flex items-center gap-3">
                <Link href="/products" className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-brand px-7 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98] sm:flex-none">
                  Explore the Collection
                </Link>
                <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center gap-2 rounded-full text-[15px] font-medium text-walnut ring-1 ring-inset ring-walnut/30 transition-[background-color,color,transform] duration-300 hover:bg-walnut hover:text-surface-light active:scale-[0.98] sm:w-auto sm:px-6">
                  <WhatsAppIcon className="h-5 w-5" /> <span className="hidden sm:inline">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
          <div className="fade-up md:col-span-6" style={{ ["--d" as string]: "350ms" }}>
            <HeroShop src={hero || undefined} spots={spots} number={number} siteUrl={siteUrl} />
          </div>
        </div>
      </section>

      {/* STATEMENT (dark) */}
      <section id="story" className="scroll-mt-0 bg-surface-dark py-28 text-surface-light md:py-48">
        <div className="container-apple">
          <p className="eyebrow !text-accent">Our Story</p>
          <ScrollWords
            className="mt-7 max-w-[24ch] text-[clamp(2.1rem,6vw,5.5rem)] font-medium leading-[1.05] tracking-tightest md:max-w-[28ch]"
            text="Furniture should feel like it belongs. Soft lines, warm materials and pieces made to be sat in, talked over and lived with."
          />
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      {products.length > 0 && (
        <section className="container-apple pb-10 pt-24 md:pb-14 md:pt-40">
          <Reveal>
            <p className="eyebrow">Featured</p>
            <h2 className="type-h1 mt-4 text-content">Pieces we love.</h2>
          </Reveal>
        </section>
      )}
      {products.map((p, i) => (
        <ProductShowcase
          key={p.id}
          product={{ name: p.name, slug: p.slug, price: p.price, compare_at_price: p.compare_at_price, currency: p.currency, category: p.categories?.name, description: p.description, images: p.images ?? [] }}
          index={i}
          total={products.length}
          dark={i % 2 === 1}
          number={number}
          siteUrl={siteUrl}
        />
      ))}
      {products.length > 0 && (
        <div className="container-apple py-14 text-center md:py-20">
          <Link href="/products" className="inline-flex min-h-[48px] items-center gap-2 text-[17px] font-medium text-walnut transition-opacity hover:opacity-70">
            See the whole collection <ArrowRight />
          </Link>
        </div>
      )}

      {/* CATEGORY TILES */}
      {tiles.length > 0 && <CategoryTiles tiles={tiles} />}

      {/* HOW TO ORDER */}
      <section id="how" className="container-apple scroll-mt-24 py-24 md:py-40">
        <Reveal>
          <h2 className="max-w-4xl text-[clamp(2.5rem,7vw,6rem)] text-content">Three steps.<br /><span className="text-accent-mid">No checkout.</span></h2>
        </Reveal>
        <ol className="mt-14 grid gap-10 md:mt-24 md:grid-cols-3 md:gap-10">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 110}>
                <div className="border-t border-walnut/30 pt-6">
                  <span className="text-[clamp(3.5rem,7vw,5.5rem)] font-medium leading-none tabular-nums tracking-tightest text-accent-mid">0{i + 1}</span>
                  <h3 className="mt-6 text-[28px] tracking-tight text-content">{t}</h3>
                  <p className="mt-3 max-w-xs text-[17px] leading-relaxed text-content-secondary">{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* SEASONAL: Christmas tree reveal + gift box surprise */}
      <section className="container-apple py-20 text-center md:py-32">
        <Reveal>
          <p className="eyebrow">Season&rsquo;s Greetings</p>
          <h2 className="type-h1 mt-4 text-content">
            Happy Holidays<br /><span className="text-accent-mid">from Fashion Home.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid items-center gap-14 md:grid-cols-2 md:gap-20">
          <ChristmasTree />
          <GiftBox whatsappHref={waHref} />
        </div>
      </section>

      {/* CTA: WhatsApp greens */}
      <section className="container-apple pb-5 md:pb-8">
        <Reveal>
          <div
            className="relative isolate overflow-hidden rounded-[32px] px-6 py-14 text-white md:rounded-[44px] md:px-14 md:py-24"
            style={{ background: "radial-gradient(75% 95% at 96% 120%, #25D366 0%, rgba(37,211,102,0) 62%), radial-gradient(55% 80% at 0% -10%, #128C7E 0%, rgba(18,140,126,0) 70%), #075E54" }}
          >
            <WhatsAppIcon className="float-slow pointer-events-none absolute -bottom-20 -right-12 -z-10 h-[400px] w-[400px] text-white/[0.13] md:-bottom-28 md:-right-8 md:h-[560px] md:w-[560px]" />
            <div className="relative grid items-end gap-8 md:grid-cols-12">
              <h2 className="text-[clamp(2.5rem,7vw,6rem)] md:col-span-8">Found something you love?</h2>
              <div className="md:col-span-4 md:pb-2">
                <p className="max-w-xs text-[17px] leading-relaxed text-white/90">Message us on WhatsApp and we&rsquo;ll take it from there.</p>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-white px-8 text-[15px] font-medium text-[#075E54] transition-[background-color,transform] duration-300 hover:bg-[#DCF8C6] active:scale-[0.98] sm:w-auto">
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
