import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import Reveal from "@/components/Reveal";

export default function ProductCard({
  product,
  index = 0,
  large = false,
}: {
  product: Product;
  index?: number;
  large?: boolean;
}) {
  const image = product.images?.[0];
  return (
    <Reveal delay={(index % 4) * 80} className={large ? "md:col-span-2 md:row-span-2" : ""}>
      <Link href={`/products/${product.slug}`} className={`group flex flex-col rounded-[28px] ${large ? "md:h-full" : ""}`}>
        <div className={`relative overflow-hidden rounded-[28px] bg-sand ${large ? "aspect-[4/5] md:aspect-auto md:min-h-[420px] md:flex-1" : "aspect-[4/5]"}`}>
          {image ? (
            <Image
              src={image}
              alt={product.name}
              fill
              sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              className="object-cover transition-transform duration-[1400ms] ease-apple group-hover:scale-[1.05]"
              loading="lazy"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-[13px] text-accent-dark">Photo coming soon</div>
          )}
        </div>
        <div className="mt-4 px-1">
          <h3 className="line-clamp-2 text-[19px] font-medium leading-tight tracking-tight text-content">{product.name}</h3>
          <p className="mt-1 text-[14px] tabular-nums text-content-secondary">
            {[product.categories?.name, product.price != null ? `${product.currency}\u00A0${Number(product.price).toLocaleString()}` : null].filter(Boolean).join(" · ")}
          </p>
        </div>
      </Link>
    </Reveal>
  );
}
