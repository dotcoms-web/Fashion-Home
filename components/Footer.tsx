import Image from "next/image";
import Link from "next/link";

export default function Footer({ whatsapp }: { whatsapp: string }) {
  return (
    <footer className="bg-surface-dark text-surface-light">
      <div className="container-apple grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/logo-mark-light.png" alt="Fashion Home" width={120} height={108} className="h-20 w-auto" />
          <p className="mt-5 max-w-xs font-display text-2xl leading-snug text-accent">Furniture, considered.</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Explore</p>
          <ul className="mt-4 space-y-3 text-[15px]">
            <li><Link href="/products" className="transition hover:text-accent">Collection</Link></li>
            <li><Link href="/#story" className="transition hover:text-accent">Our Story</Link></li>
            <li><Link href="/#how" className="transition hover:text-accent">How to Order</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-accent">Enquire</p>
          <p className="mt-4 text-[15px] text-surface-light/70">Message us and we'll send you the details.</p>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block border-b border-accent pb-0.5 text-[15px] transition hover:text-accent">
              Chat on WhatsApp →
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-hairline-dark py-6 text-center text-[12px] text-surface-light/50">
        © {new Date().getFullYear()} Fashion Home. All rights reserved.
      </div>
    </footer>
  );
}
