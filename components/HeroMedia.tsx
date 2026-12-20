import Image from "next/image";
import Link from "next/link";
import ScrollScale from "@/components/ScrollScale";
import { ArrowRight } from "@/components/Icons";

/** Big hero photo that grows as you scroll. Falls back to a tonal studio panel. */
export default function HeroMedia({ src, chipLabel, chipHref }: { src?: string; chipLabel: string; chipHref: string }) {
  return (
    <ScrollScale from={0.88}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-sand sm:aspect-[16/10] md:aspect-[16/9] md:rounded-[44px]">
        {src ? (
          <Image src={src} alt="Fashion Home showroom" fill priority sizes="100vw" className="object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(120%_90%_at_30%_20%,#F4F1EA_0%,#DCE3D6_55%,#B8C7B2_100%)]">
            <Image src="/logo-mark.png" alt="" width={260} height={235} priority className="w-40 opacity-60 md:w-64" />
          </div>
        )}
        <Link href={chipHref} className="glass absolute bottom-4 left-4 inline-flex min-h-[44px] items-center gap-2 rounded-full pl-5 pr-4 text-[14px] font-medium text-walnut transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] md:bottom-7 md:left-7">
          {chipLabel}
          <ArrowRight />
        </Link>
      </div>
    </ScrollScale>
  );
}
