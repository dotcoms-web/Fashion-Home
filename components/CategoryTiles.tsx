import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

export type Tile = { name: string; slug: string; image?: string };

/** Swipeable photo tiles, one per category. */
export default function CategoryTiles({ tiles }: { tiles: Tile[] }) {
  return (
    <section className="py-24 md:py-40">
      <div className="container-apple">
        <Reveal><h2 className="text-[clamp(2.25rem,6vw,5rem)] text-content">Browse by room.</h2></Reveal>
      </div>
      <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mt-14 md:gap-5 md:px-10">
        {tiles.map((t) => (
          <Link key={t.slug} href={`/products?category=${t.slug}`} className="group relative aspect-[3/4] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[28px] bg-sand sm:w-[360px] md:w-[440px] md:rounded-[36px]">
            {t.image ? (
              <Image src={t.image} alt="" fill sizes="(min-width: 768px) 440px, 78vw" className="object-cover transition-transform duration-[1400ms] ease-apple group-hover:scale-[1.05]" loading="lazy" />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_30%_20%,#F4F1EA_0%,#DCE3D6_55%,#B8C7B2_100%)]" />
            )}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-6">
              <span className={`${t.image ? "glass-dark" : "glass"} rounded-full px-6 py-3.5 text-[clamp(1.25rem,2.4vw,1.6rem)] font-medium leading-none tracking-tight`}>{t.name}</span>
              <span className={`${t.image ? "glass-dark" : "glass"} flex h-12 w-12 shrink-0 items-center justify-center rounded-full`} aria-hidden="true"><ArrowRight className="h-5 w-5 transition-transform duration-500 ease-apple group-hover:translate-x-0.5" /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
