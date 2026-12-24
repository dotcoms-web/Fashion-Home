import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import Reveal from "@/components/Reveal";
import PriceTag from "@/components/PriceTag";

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
        <div className={`arch relative overflow-hidden bg-sand ${large ? "aspect-[4/5] md:aspect-auto md:min-h-[420px] md:flex-1" : "aspect-[4/5]"}`}>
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
          {product.categories?.name && <span className="glass-dark absolute left-7 top-6 rounded-full px-3.5 py-1.5 text-[12px] font-medium">{product.categories.name}</span>}
        </div>
        <div className="mt-4 px-1">
          <h3 className="line-clamp-2 text-[19px] font-medium leading-tight tracking-tight text-content">{product.name}</h3>
          <p className="mt-1 text-[14px] text-content-secondary">
            <PriceTag price={product.price} compareAtPrice={product.compare_at_price} currency={product.currency} />
          </p>
        </div>
      </Link>
    </Reveal>
  );
}
