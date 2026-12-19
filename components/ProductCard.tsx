import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images?.[0];

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group fade-in block"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 ease-apple group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-content-secondary">
            No photo
          </div>
        )}
      </div>
      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <h3 className="text-[15px] font-medium">{product.name}</h3>
          {product.categories?.name && (
            <p className="mt-0.5 text-[12px] uppercase tracking-wideish text-content-secondary">
              {product.categories.name}
            </p>
          )}
        </div>
        {product.price != null && (
          <p className="whitespace-nowrap text-[14px] text-content-secondary">
            {product.currency} {Number(product.price).toLocaleString()}
          </p>
        )}
      </div>
    </Link>
  );
}
