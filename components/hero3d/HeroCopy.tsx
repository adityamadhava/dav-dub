import Link from "next/link";

/**
 * The hero's words and buttons. Plain markup rendered on the server, so the
 * headline is in the page before any 3D loads. The headline is split round
 * the drone in one serif: a line above it set upright, a line below it set
 * slanted. The site's own search headline stays inside the <h1>, set small
 * at the top.
 */
export default function HeroCopy({
  keyline,
  top,
  bottom,
  primary,
  secondary,
}: {
  keyline: string;
  top: string;
  bottom: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <div className="mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 pb-8 pt-24 sm:px-8 md:pb-10 lg:px-12 xl:pt-28">
      <h1 className="flex flex-1 flex-col justify-between text-center">
        <span className="block">
          <span className="og-hero-fade og-hero-key mx-auto max-w-5xl" style={{ animationDelay: "0.1s" }}>
            {keyline}
          </span>
          <span className="og-hero-title og-hero-line mt-2 md:mt-3">
            <span style={{ animationDelay: "0.2s" }}>{top}</span>
          </span>
        </span>
        <span className="og-hero-title og-hero-slant og-hero-line">
          <span style={{ animationDelay: "0.35s" }}>{bottom}</span>
        </span>
      </h1>
      <div className="og-hero-fade mt-5 flex flex-wrap items-center justify-center gap-3 md:mt-7" style={{ animationDelay: "0.6s" }}>
        <Link href={primary.href} className="og-hero-primary group">
          {primary.label}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
            &rarr;
          </span>
        </Link>
        <Link href={secondary.href} className="og-hero-secondary">
          {secondary.label}
        </Link>
      </div>
    </div>
  );
}
