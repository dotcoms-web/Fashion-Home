import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import Reveal from "@/components/Reveal";
import ScrollScale from "@/components/ScrollScale";
import { ArrowRight } from "@/components/Icons";

/** One product, one screen: giant name, price, two actions, huge photo. */
export default function ProductChapter({ product, dark, waHref }: { product: Product; dark: boolean; waHref: string }) {
  const img = product.images?.[0];
  return (
    <section className={dark ? "bg-surface-dark text-surface-light" : "bg-sand text-content"}>
      <div className="container-apple py-20 text-center md:py-36">
        <Reveal>
          {product.categories?.name && <p className={`eyebrow ${dark ? "!text-accent" : ""}`}>{product.categories.name}</p>}
          <h2 className="mx-auto mt-5 max-w-5xl text-[clamp(3rem,9.5vw,8rem)]">{product.name}</h2>
          {product.price != null && (
            <p className={`mt-5 text-[19px] tabular-nums md:text-[22px] ${dark ? "text-surface-light/70" : "text-content-secondary"}`}>
              {product.currency}&nbsp;{Number(product.price).toLocaleString()}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <a href={waHref} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-[46px] items-center rounded-full px-7 text-[15px] font-medium transition-[background-color,transform] duration-300 active:scale-[0.98] ${dark ? "bg-surface-light text-walnut hover:bg-accent" : "bg-walnut text-surface-light hover:bg-content"}`}>
              Enquire
            </a>
            <Link href={`/products/${product.slug}`} className={`inline-flex min-h-[46px] items-center gap-1.5 text-[16px] font-medium transition-opacity hover:opacity-70 ${dark ? "text-accent" : "text-walnut"}`}>
              View details <ArrowRight />
            </Link>
          </div>
        </Reveal>

        <ScrollScale className="mt-12 md:mt-20" from={0.86}>
          <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[28px] bg-surface-light/10 sm:aspect-[16/10] md:rounded-[44px]" aria-label={`View ${product.name}`}>
            {img && <Image src={img} alt={product.name} fill sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" loading="lazy" />}
          </Link>
        </ScrollScale>
      </div>
    </section>
  );
}
