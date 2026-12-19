import type { Product } from "@/types";
import { buildProductWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppButton({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const href = buildProductWhatsAppLink(product);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-content px-7 py-3.5 text-[14px] font-medium text-content-inverse transition hover:opacity-85 active:scale-[0.98] dark:bg-content-inverse dark:text-content ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.71.45 3.37 1.3 4.84L2 22l5.4-1.41a9.9 9.9 0 0 0 4.64 1.18h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.64-1.03-5.13-2.9-6.99A9.84 9.84 0 0 0 12.04 2zm0 1.67c2.18 0 4.23.85 5.77 2.39a8.12 8.12 0 0 1 2.39 5.79c0 4.52-3.69 8.2-8.2 8.2a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.81.83-3.03-.2-.31a8.15 8.15 0 0 1-1.27-4.39c0-4.52 3.69-8.14 8.26-8.14zm-4.3 4.59c-.15 0-.4.06-.6.28-.2.23-.8.78-.8 1.9s.82 2.2.93 2.36c.12.15 1.6 2.52 3.95 3.44 1.95.76 2.35.6 2.77.56.42-.04 1.37-.56 1.56-1.1.2-.54.2-1 .14-1.1-.06-.1-.2-.16-.42-.28-.22-.11-1.37-.68-1.58-.75-.2-.08-.36-.11-.5.11-.16.22-.6.75-.73.9-.13.15-.26.17-.48.06-.22-.11-.94-.35-1.8-1.11-.66-.59-1.11-1.33-1.24-1.55-.13-.22-.01-.34.1-.45.1-.1.22-.26.33-.4.11-.12.15-.22.22-.37.07-.15.04-.28-.02-.39-.06-.11-.5-1.26-.7-1.72-.18-.44-.37-.38-.5-.39-.13-.01-.28-.01-.43-.01z" />
      </svg>
      Enquire on WhatsApp
    </a>
  );
}
