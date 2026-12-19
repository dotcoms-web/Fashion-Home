import Link from "next/link";
import Image from "next/image";
import { supabaseServer } from "@/lib/supabase/server";
import { getWhatsAppNumber } from "@/lib/settings";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import type { Category, Product } from "@/types";

const phrases = ["Crafted for comfort", "Made to be lived with", "Timeless pieces", "Enquire on WhatsApp", "Furniture, considered"];

function Words({ text, start = 0, italic = false }: { text: string; start?: number; italic?: boolean }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="word-mask">
          <span className={`word ${italic ? "italic text-accent-dark" : ""}`} style={{ ["--d" as string]: `${start + i * 140}ms` }}>
            {w}&nbsp;
          </span>
        </span>
      ))}
    </>
  );
}

export default async function HomePage() {
  const supabase = supabaseServer();
  const [{ data: featured }, { data: categories }, number] = await Promise.all([
    supabase.from("products").select("*, categories(*)").eq("is_published", true).eq("is_featured", true).order("created_at", { ascending: false }).limit(8),
    supabase.from("categories").select("*").order("name"),
    getWhatsAppNumber(supabase),
  ]);
  const products = (featured ?? []) as Product[];
  const cats = (categories ?? []) as Category[];
  const waHref = number ? `https://wa.me/${number}` : "/products";

  return (
    <div>
      {/* HERO */}
      <section className="relative -mt-16 flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-16 text-center">
        <div className="blob -left-24 top-1/4 h-72 w-72 bg-accent/60 md:h-[26rem] md:w-[26rem]" />
        <div className="blob -right-20 bottom-10 h-64 w-64 bg-[#E8D2B8] md:h-96 md:w-96" style={{ animationDelay: "-6s" }} />
        <Image
          src="/logo-mark.png"
          alt=""
          width={720}
          height={650}
          priority
          className="float-slow pointer-events-none absolute left-1/2 top-1/2 w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
        />

        <div className="relative z-10 max-w-4xl">
          <p className="fade-up eyebrow" style={{ ["--d" as string]: "100ms" }}>Furniture</p>
          <h1 className="mt-6 text-[clamp(3.4rem,13vw,8.5rem)] font-medium leading-[0.95] tracking-tightest text-walnut">
            <Words text="Furniture," start={250} />
            <br />
            <Words text="considered." start={600} italic />
          </h1>
          <p className="fade-up mx-auto mt-8 max-w-md text-[16px] leading-relaxed text-content-secondary md:text-[17px]" style={{ ["--d" as string]: "1100ms" }}>
            Sofas and pieces made to be lived with, not just looked at. Find what feels like home.
          </p>
          <div className="fade-up mx-auto mt-10 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center" style={{ ["--d" as string]: "1300ms" }}>
            <Link href="/products" className="btn-primary sm:w-auto">View the Collection</Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-ghost sm:w-auto">Chat on WhatsApp</a>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 hidden h-12 w-px -translate-x-1/2 bg-hairline sm:block">
          <div className="draw-line h-full w-px bg-walnut" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden bg-surface-dark py-5 text-accent" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {phrases.map((p) => (
                <span key={p} className="flex items-center font-display text-2xl italic md:text-3xl">
                  <span className="px-8">{p}</span>
                  <span className="text-xs not-italic">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FEATURED */}
      {products.length > 0 && (
        <section className="container-apple py-20 md:py-32">
          <Reveal>
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Featured</p>
                <h2 className="mt-4 text-4xl text-walnut md:text-6xl">Pieces we love</h2>
              </div>
              <Link href="/products" className="hidden shrink-0 border-b border-walnut/40 pb-1 text-[12px] uppercase tracking-[0.2em] text-walnut transition hover:border-walnut sm:block">
                See all →
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 md:mt-14 lg:grid-cols-4">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
          <Link href="/products" className="btn-ghost mt-12 sm:hidden">See the whole collection</Link>
        </section>
      )}

      {/* CATEGORIES */}
      {cats.length > 0 && (
        <section className="bg-sand py-20 md:py-28">
          <div className="container-apple">
            <Reveal><p className="eyebrow">Browse by</p></Reveal>
            <ul className="mt-8 divide-y divide-hairline border-y border-hairline">
              {cats.map((c, i) => (
                <li key={c.id}>
                  <Reveal delay={i * 70}>
                    <Link href={`/products?category=${c.slug}`} className="group flex items-center justify-between py-6 md:py-8">
                      <span className="font-display text-4xl text-walnut transition duration-500 ease-apple group-hover:translate-x-3 md:text-6xl">{c.name}</span>
                      <span className="text-2xl text-accent-dark transition duration-500 group-hover:translate-x-2">→</span>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* STORY */}
      <section id="story" className="container-apple scroll-mt-20 py-20 md:py-32">
        <div className="grid gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-5 text-4xl leading-[1.05] text-walnut md:text-6xl">
              A home should feel <span className="italic text-accent-dark">like you.</span>
            </h2>
          </Reveal>
          <div className="space-y-10">
            {[
              ["01", "Crafted with care", "Every sofa and chair is chosen for how it's made, from the frame to the finish."],
              ["02", "Comfort first", "Beautiful pieces you actually want to sink into, day after day."],
              ["03", "Considered design", "Warm, timeless shapes that settle into any room and stay there."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 120}>
                <div className="flex gap-6 border-t border-hairline pt-6">
                  <span className="font-display text-2xl italic text-accent">{n}</span>
                  <div>
                    <h3 className="text-2xl text-walnut">{t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-content-secondary">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section id="how" className="scroll-mt-20 bg-sand py-20 md:py-28">
        <div className="container-apple">
          <Reveal className="text-center">
            <p className="eyebrow">How to order</p>
            <h2 className="mt-4 text-4xl text-walnut md:text-6xl">Three easy steps</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Browse", "Explore the collection and find the piece you love."],
              ["Tap enquire", "Open any product and tap Enquire on WhatsApp."],
              ["Chat with us", "We reply with details, availability and delivery."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 120}>
                <div className="h-full rounded-[22px] bg-surface-light p-8 transition duration-500 ease-apple hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-28px_rgba(94,68,41,0.45)]">
                  <span className="font-display text-5xl italic text-accent">{i + 1}</span>
                  <h3 className="mt-4 text-2xl text-walnut">{t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-content-secondary">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-surface-dark py-24 text-center text-surface-light md:py-32">
        <div className="blob left-1/2 top-0 h-80 w-80 -translate-x-1/2 bg-accent/30" />
        <Reveal className="container-apple relative">
          <h2 className="mx-auto max-w-3xl text-5xl leading-[1.02] md:text-7xl">
            Found something <span className="italic text-accent">you love?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-[16px] text-surface-light/70">Message us on WhatsApp and we'll take it from there.</p>
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex min-h-[52px] items-center justify-center rounded-full bg-surface-light px-9 text-[14px] font-medium tracking-wide text-walnut transition duration-300 hover:bg-accent">
            Chat on WhatsApp
          </a>
        </Reveal>
      </section>
    </div>
  );
}
