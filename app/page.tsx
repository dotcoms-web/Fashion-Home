import Link from "next/link";
import { supabaseServer } from "@/lib/supabase/server";
import { getHeroImage, getWhatsAppNumber } from "@/lib/settings";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import ScrollWords from "@/components/ScrollWords";
import HeroMedia from "@/components/HeroMedia";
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

export default async function HomePage() {
  const supabase = supabaseServer();
  const [{ data: featured }, { data: categories }, number, hero] = await Promise.all([
    supabase.from("products").select("*, categories(*)").eq("is_published", true).eq("is_featured", true).order("created_at", { ascending: false }).limit(5),
    supabase.from("categories").select("*").order("name"),
    getWhatsAppNumber(supabase),
    getHeroImage(supabase),
  ]);
  const products = (featured ?? []) as Product[];
  const cats = (categories ?? []) as Category[];
  const bento = products.length === 5;
  const waHref = number ? `https://wa.me/${number}` : "/products";
  const first = products[0];

  return (
    <div>
      {/* HERO: left-aligned headline, photo below, peeking past the fold */}
      <section className="container-apple flex min-h-[100dvh] flex-col pb-5 pt-28 md:pb-8 md:pt-36">
        <div className="grid items-end gap-8 md:grid-cols-12">
          <h1 className="text-[clamp(3.25rem,10.5vw,9.5rem)] md:col-span-8">
            <span className="block text-content"><Words text="Furniture," start={150} /></span>
            <span className="block text-accent-mid"><Words text="considered." start={330} /></span>
          </h1>
          <div className="fade-up md:col-span-4 md:pb-3" style={{ ["--d" as string]: "800ms" }}>
            <p className="max-w-sm text-[17px] leading-relaxed text-content-secondary">
              Sofas and pieces made to be lived with, not just looked at.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary sm:w-auto">View the Collection</Link>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost sm:w-auto">Chat on WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="fade-up mt-10 flex-1 md:mt-14" style={{ ["--d" as string]: "1000ms" }}>
          <HeroMedia
            src={hero || undefined}
            chipLabel={first ? `Featured: ${first.name}` : "Explore the collection"}
            chipHref={first ? `/products/${first.slug}` : "/products"}
          />
        </div>
      </section>

      {/* STATEMENT: words light up as you scroll */}
      <section id="story" className="container-apple scroll-mt-24 py-24 md:py-44">
        <p className="eyebrow">Our Story</p>
        <ScrollWords
          className="mt-6 max-w-[22ch] text-[clamp(2rem,5.6vw,5rem)] font-medium leading-[1.06] tracking-tightest text-walnut md:max-w-[26ch]"
          text="Furniture should feel like it belongs. Soft lines, warm materials and pieces made to be sat in, talked over and lived with."
        />
      </section>

      {/* FEATURED */}
      {products.length > 0 && (
        <section className="container-apple pb-24 md:pb-40">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-[clamp(2.25rem,6vw,5rem)] text-content">Pieces we love.</h2>
              <Link href="/products" className="hidden shrink-0 items-center gap-2 text-[15px] font-medium text-walnut transition-colors hover:text-content sm:inline-flex">
                See all <ArrowRight />
              </Link>
            </div>
          </Reveal>
          <div className={`mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-14 md:gap-x-5 ${bento ? "md:grid-cols-4" : "md:grid-cols-4"}`}>
            {products.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} large={bento && i === 0} />
            ))}
          </div>
          <Link href="/products" className="btn-ghost mt-12 sm:hidden">See the whole collection</Link>
        </section>
      )}

      {/* CATEGORIES */}
      {cats.length > 0 && (
        <section className="bg-sand py-20 md:py-32">
          <div className="container-apple">
            <p className="eyebrow">Browse By Room</p>
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {cats.map((c, i) => (
                <li key={c.id}>
                  <Reveal delay={i * 60}>
                    <Link href={`/products?category=${c.slug}`} className="group flex items-center justify-between py-6 md:py-9">
                      <span className="text-[clamp(2.25rem,6.5vw,5.5rem)] font-medium leading-none tracking-tightest text-walnut transition-transform duration-500 ease-apple group-hover:translate-x-3">{c.name}</span>
                      <ArrowRight className="h-7 w-7 shrink-0 text-accent-dark transition-transform duration-500 ease-apple group-hover:translate-x-2" />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* HOW TO ORDER: hairlines, no cards */}
      <section id="how" className="container-apple scroll-mt-24 py-24 md:py-40">
        <Reveal>
          <p className="eyebrow">How To Order</p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2.25rem,6vw,5rem)] text-content">Three steps. No checkout.</h2>
        </Reveal>
        <ol className="mt-12 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <Reveal delay={i * 110}>
                <div className="border-t border-walnut/30 pt-6">
                  <span className="text-[14px] font-medium tabular-nums text-accent-mid">0{i + 1}</span>
                  <h3 className="mt-6 text-[28px] tracking-tight text-content">{t}</h3>
                  <p className="mt-3 max-w-xs text-[16px] leading-relaxed text-content-secondary">{d}</p>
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
