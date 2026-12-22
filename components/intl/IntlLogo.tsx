import { intlBrand } from "@/lib/intl/regions";

/** The One Glyde wordmark: a small burgundy diamond and the name in serif. */
export default function IntlLogo({ className = "" }: { className?: string }) {
  return (
    <span dir="ltr" className={`inline-flex items-center gap-3 ${className}`}>
      <span aria-hidden="true" className="relative flex h-7 w-7 items-center justify-center">
        <span className="absolute inset-0.5 rotate-45 bg-primary" />
        <span className="relative h-2 w-2 rotate-45 bg-[color:var(--intl-gold)]" />
      </span>
      <span style={{ fontFamily: 'var(--font-playfair), "Playfair Display", Georgia, serif' }} className="text-[1.45em] font-medium leading-none tracking-[-0.01em]">
        {intlBrand}
      </span>
    </span>
  );
}
