import Link from "next/link";
import { supabasePublic } from "@/lib/supabase/public";
import { getHeroImage, getWhatsAppNumber } from "@/lib/settings";
import { getSiteUrl } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import HeroCard from "@/components/HeroCard";
import ProductChapter from "@/components/ProductChapter";
import CategoryTiles, { type Tile } from "@/components/CategoryTiles";
import Image from "next/image";
import { ArrowRight, WhatsAppIcon } from "@/components/Icons";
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
  const first = products[0];

  return (
    <div>
      {/* HERO: the photo is the hero. Headline sits over it; glass floats on top. */}
      <section className="p-3 md:p-4">
        <HeroCard className="relative flex h-[calc(100svh-1.5rem)] min-h-[560px] overflow-hidden rounded-[32px] bg-surface-dark text-white will-change-transform md:h-[calc(100svh-2rem)] md:rounded-[48px]">
          <div data-parallax className="absolute inset-0">
            {hero ? (
              <Image src={hero} alt="Fashion Home showroom" fill priority sizes="100vw" className="scale-in object-cover" />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(90%_80%_at_72%_18%,#2E6B52_0%,#173B2C_55%,#0E261C_100%)]">
                <Image src="/logo-mark-light.png" alt="" width={520} height={470} priority className="absolute right-[8%] top-[22%] w-48 opacity-20 md:w-80" />
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,18,14,0.86)_0%,rgba(10,18,14,0.5)_36%,rgba(10,18,14,0.12)_68%,rgba(10,18,14,0.28)_100%)]" />

          {first && (
            <Link href={`/products/${first.slug}`} className="glass-dark absolute right-4 top-[88px] hidden items-center gap-4 rounded-full py-2 pl-6 pr-2 transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:flex md:right-8 md:top-[104px]">
              <span className="text-left">
                <span className="block text-[11px] uppercase tracking-[0.18em] opacity-80">Featured</span>
                <span className="block text-[15px] font-medium leading-tight">{first.name}</span>
              </span>
              <span className="glass-dark flex h-11 w-11 items-center justify-center rounded-full"><ArrowRight className="h-5 w-5" /></span>
            </Link>
          )}

          <div data-hero-content className="relative z-10 mt-auto w-full px-5 pb-6 md:px-12 md:pb-12">
            <div className="grid items-end gap-6 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-8">
                <p className="fade-up eyebrow !text-white/80" style={{ ["--d" as string]: "100ms" }}>Fashion Home &middot; Furniture</p>
                <h1 className="type-display mt-4 text-white">
                  <span className="block"><Words text="Furniture," start={150} /></span>
                  <span className="block font-light text-white/90"><Words text="considered." start={330} /></span>
                </h1>
              </div>
              <div className="fade-up md:col-span-4 md:pb-2" style={{ ["--d" as string]: "500ms" }}>
                <p className="type-lead max-w-[30ch] text-white/90">Sofas and pieces made to be lived with, not just looked at.</p>
                <div className="mt-6 flex items-center gap-3">
                  <Link href="/products" className="inline-flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-brand px-7 text-[15px] font-medium text-white transition-[background-color,transform] duration-300 hover:bg-brand-hover active:scale-[0.98] sm:flex-none">
                    Explore the Collection
                  </Link>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="glass-dark inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center gap-2 rounded-full text-[15px] font-medium transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] sm:w-auto sm:px-6">
                    <WhatsAppIcon className="h-5 w-5" /> <span className="hidden sm:inline">WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </HeroCard>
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
