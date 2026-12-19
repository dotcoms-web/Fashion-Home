import Image from "next/image";
import { notFound } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import WhatsAppButton from "@/components/WhatsAppButton";
import type { Product } from "@/types";

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const supabase = supabaseServer();
  const { data: product } = await supabase
    .from("products")
    .select("*, categories(*)")
    .eq("slug", params.slug)
    .eq("is_published", true)
    .single();

  if (!product) return notFound();

  const p = product as Product;
  const images = p.images?.length ? p.images : [];

  return (
    <div className="container-apple py-10">
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
            {images[0] && (
              <Image
                src={images[0]}
                alt={p.name}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            )}
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {images.slice(1).map((img, i) => (
                <div
                  key={i}
                  className="relative aspect-square overflow-hidden rounded-xl bg-black/[0.03] dark:bg-white/[0.04]"
                >
                  <Image
                    src={img}
                    alt={`${p.name} ${i + 2}`}
                    fill
                    sizes="20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="md:sticky md:top-28 md:h-fit">
          {p.categories?.name && (
            <p className="text-[12px] uppercase tracking-wideish text-content-secondary">
              {p.categories.name}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-semibold tracking-tightest md:text-4xl">
            {p.name}
          </h1>
          {p.price != null && (
            <p className="mt-4 text-xl text-content-secondary">
              {p.currency} {Number(p.price).toLocaleString()}
            </p>
          )}
          {p.description && (
            <p className="mt-6 whitespace-pre-line text-[15px] leading-relaxed text-content-secondary">
              {p.description}
            </p>
          )}
          <WhatsAppButton product={p} className="mt-8 w-full md:w-auto" />
        </div>
      </div>
    </div>
  );
}
