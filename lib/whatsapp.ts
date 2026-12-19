import type { Product } from "@/types";

/**
 * wa.me link with the product name, price and page link pre-filled,
 * so the owner never has to forward photos one by one.
 */
export function buildWhatsAppLink({
  product,
  number,
  siteUrl,
}: {
  product: Pick<Product, "name" | "slug" | "price" | "currency">;
  number: string;
  siteUrl: string;
}) {
  const priceLine =
    product.price != null
      ? ` — ${product.currency} ${Number(product.price).toLocaleString()}`
      : "";
  const message = [
    "Hi Fashion Home, I'm interested in:",
    `${product.name}${priceLine}`,
    `${siteUrl}/products/${product.slug}`,
  ].join("\n");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
