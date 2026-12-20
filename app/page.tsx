import Link from "next/link";
import { supabasePublic } from "@/lib/supabase/public";
import { getHeroImage, getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import HeroMedia from "@/components/HeroMedia";
import ProductChapter from "@/components/ProductChapter";
import CategoryTiles, { type Tile } from "@/components/CategoryTiles";
import { ArrowRight } from "@/components/Icons";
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
  const tiles: Tile[] = ((categories ?? []) as Category[]).map((c) => ({ name: c.name, slug: c.slug, image: coverByCategory.get(c.id) }));
  const first = products[0];

  return (
    <div>
      {/* HERO */}
      <section className="container-apple pb-6 pt-32 text-center md:pb-10 md:pt-44">
        <h1 className="text-[clamp(3.5rem,12.5vw,10.5rem)]">
          <span className="block text-content"><Words text="Furniture," start={120} /></span>
          <span className="block text-accent-mid"><Words text="considered." start={300} /></span>
        </h1>
        <div className="fade-up" style={{ ["--d" as string]: "450ms" }}>
          <p className="mx-auto mt-7 max-w-md text-[19px] leading-snug text-content-secondary md:text-[22px]">
            Sofas and pieces made to be lived with, not just looked at.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            <Link href="/products" className="inline-flex min-h-[48px] items-center rounded-full bg-brand px-8 text-[16px] font-medium text-surface-light transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98]">
              Explore the Collection
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] items-center gap-1.5 text-[16px] font-medium text-walnut transition-opacity hover:opacity-70">
              Chat on WhatsApp <ArrowRight />
            </a>
          </div>
        </div>
        <div className="fade-up mt-12 md:mt-20" style={{ ["--d" as string]: "650ms" }}>
          <HeroMedia src={hero || undefined} chipLabel={first ? `Featured: ${first.name}` : "Explore the collection"} chipHref={first ? `/products/${first.slug}` : "/products"} />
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

      {/* PRODUCT CHAPTERS: one featured piece per screen */}
      {products.map((p, i) => (
        <ProductChapter
          key={p.id}
          product={{ name: p.name, slug: p.slug, price: p.price, currency: p.currency, category: p.categories?.name, image: p.images?.[0] }}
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

      {/* CTA */}
      <section className="container-apple pb-5 md:pb-8">
        <Reveal>
          <div className="grid items-end gap-8 rounded-[32px] bg-surface-dark px-6 py-14 text-surface-light md:grid-cols-12 md:rounded-[44px] md:px-14 md:py-24">
            <h2 className="text-[clamp(2.5rem,7vw,6rem)] md:col-span-8">Found something you love?</h2>
            <div className="md:col-span-4 md:pb-2">
              <p className="max-w-xs text-[17px] leading-relaxed text-surface-light/70">Message us on WhatsApp and we&rsquo;ll take it from there.</p>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-surface-light px-8 text-[15px] font-medium text-walnut transition-[background-color,transform] duration-300 hover:bg-accent active:scale-[0.98] sm:w-auto">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
