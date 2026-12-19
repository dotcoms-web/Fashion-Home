import { WhatsAppIcon } from "@/components/Icons";

export default function WhatsAppButton({ href, className = "" }: { href: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-walnut px-8 text-[15px] font-medium text-surface-light transition-[background-color,transform] duration-300 hover:bg-content active:scale-[0.98] ${className}`}
    >
      <WhatsAppIcon />
      Enquire on WhatsApp
    </a>
  );
}
