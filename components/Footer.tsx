import Image from "next/image";
import Link from "next/link";

export default function Footer({ whatsapp }: { whatsapp: string }) {
  return (
    <footer className="bg-surface-dark text-surface-light">
      <div className="container-apple grid gap-12 py-16 md:grid-cols-[1.3fr_1fr_1fr] md:py-24">
        <div>
          <Image src="/logo-full-light.png" alt="Fashion Home Furniture" width={300} height={219} className="h-auto w-44 md:w-52" />
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow !text-accent">Explore</p>
          <ul className="mt-5 space-y-3 text-[16px]">
            <li><Link href="/products" className="transition-colors hover:text-accent">Collection</Link></li>
            <li><Link href="/#story" className="transition-colors hover:text-accent">Our Story</Link></li>
            <li><Link href="/#how" className="transition-colors hover:text-accent">How to Order</Link></li>
          </ul>
        </nav>
        <div>
          <p className="eyebrow !text-accent">Enquire</p>
          <p className="mt-5 max-w-xs text-[16px] leading-relaxed text-surface-light/70">Message us and we&rsquo;ll send you the details of any piece.</p>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block border-b border-accent pb-0.5 text-[16px] transition-colors hover:text-accent">
              Chat on WhatsApp
            </a>
          )}
        </div>
      </div>
      <div className="border-t border-hairline-dark">
        <p className="container-apple py-6 text-[12px] text-surface-light/50">&copy; {new Date().getFullYear()} <span translate="no">Fashion Home</span>. All rights reserved.</p>
      </div>
    </footer>
  );
}
