import type { Product } from "@/types";

/**
 * Builds a wa.me deep link that pre-fills a message containing the
 * product name and a direct link to its page, so the owner never has
 * to forward photos manually in WhatsApp.
 */
export function buildProductWhatsAppLink(product: Product) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";
  const productUrl = `${siteUrl}/products/${product.slug}`;

  const priceLine = product.price
    ? `${product.currency} ${Number(product.price).toLocaleString()}`
    : "";

  const message = [
    `Hi Fashion Home, I'm interested in:`,
    `${product.name}${priceLine ? ` — ${priceLine}` : ""}`,
    productUrl,
  ].join("\n");

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

/** The owner's own share link — same link the customer would get, so
 * clicking "Share" in the admin panel opens WhatsApp ready to forward. */
export function buildOwnerShareLink(product: Product) {
  return buildProductWhatsAppLink(product);
}
