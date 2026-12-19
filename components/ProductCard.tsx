import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import Reveal from "@/components/Reveal";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const image = product.images?.[0];
  return (
    <Reveal delay={(index % 4) * 90}>
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-sand">
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
              className="object-cover transition duration-[1200ms] ease-apple group-hover:scale-[1.06]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[13px] text-accent-dark">No photo yet</div>
          )}
          <div className="absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-surface-light/90 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-walnut opacity-0 backdrop-blur transition duration-500 ease-apple group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden">
            View piece
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-display text-[22px] leading-tight text-walnut">{product.name}</h3>
            {product.categories?.name && (
              <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-accent-dark">{product.categories.name}</p>
            )}
          </div>
          {product.price != null && (
            <p className="whitespace-nowrap pt-1 text-[13px] text-content-secondary">
              {product.currency} {Number(product.price).toLocaleString()}
            </p>
          )}
        </div>
      </Link>
    </Reveal>
  );
}
