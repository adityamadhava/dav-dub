import Link from "next/link";
import Decor, { type DecorKind } from "./Decor";
import type { ReactNode } from "react";
import Image from "next/image";

// The building blocks of the Middle East & Asia edition's pages. They follow
// the main site's look (numbered orange labels, large headlines, hairline
// rules) but use logical spacing (start/end rather than left/right) so the
// same markup reads correctly in Arabic, Persian and Urdu.

export { container } from "../sections/layout";
const heroKinds: DecorKind[] = ["radar", "orbit", "target", "brackets", "bars"];

export const sectionPadding = "py-20 md:py-28 lg:py-32";

/** The small orange line above a heading: "02 —— Regulations". */
export function Label({ index, children, className = "" }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`intl-label flex items-center gap-4 text-primary ${className}`}>
      {index ? <span dir="ltr">{index}</span> : <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-primary" />}
      <span aria-hidden="true" className="h-px w-10 shrink-0 bg-primary/50" />
      <span>{children}</span>
    </p>
  );
}

const sizes = {
  hero: "text-[length:clamp(2.4rem,5vw,5rem)]",
  section: "text-[length:clamp(2rem,3.8vw,3.9rem)]",
  card: "text-[1.4rem] md:text-[1.65rem]",
};

export function Heading({
  as: Tag = "h2",
  size = "section",
  dot = true,
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof sizes;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`intl-headline ${dot ? "intl-dot" : ""} ${sizes[size]} ${className}`}>{children}</Tag>;
}

/** A section's opening: label, heading and an optional paragraph. */
export function Intro({
  index,
  label,
  title,
  body,
  light = false,
}: {
  index?: string;
  label: string;
  title: string;
  body?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-4xl">
      <Label index={index}>{label}</Label>
      <Heading className={`mt-6 ${light ? "text-white" : "text-dark"}`}>{title}</Heading>
      {body ? (
        <p className={`mt-6 max-w-2xl text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-dark/70"}`}>{body}</p>
      ) : null}
    </div>
  );
}

/** An arrow that points the way the text runs. */
export function Arrow() {
  return (
    <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1">
      &rarr;
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light" | "ghost";
}) {
  const look = {
    primary: "bg-primary text-white hover:bg-primary-dark",
    outline: "border border-dark/25 text-dark hover:border-primary hover:text-primary",
    light: "bg-[color:var(--intl-gold)] text-night hover:bg-white",
    ghost: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`intl-label group inline-flex min-h-12 items-center gap-4 px-6 py-3 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${look}`}
    >
      {children}
      <Arrow />
    </Link>
  );
}

/** A numbered card: used for reasons, steps and rules. */
export function NumberedCard({
  number,
  title,
  children,
  tag,
  footer,
}: {
  number: number;
  title: string;
  children: ReactNode;
  /** A short Latin-script tag such as an authority's acronym. */
  tag?: string;
  footer?: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col border border-dark/10 border-t-2 border-t-primary bg-panel p-7 transition-colors duration-300 hover:border-dark/30 hover:border-t-primary md:p-9">
      <div className="flex items-center justify-between gap-4">
        <span dir="ltr" className="font-mono text-xs font-medium text-primary">
          {String(number).padStart(2, "0")}
        </span>
        {tag ? (
          <span dir="ltr" className="border border-dark/15 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-dark/70">
            {tag}
          </span>
        ) : null}
      </div>
      <Heading as="h3" size="card" dot={false} className="mt-5 text-dark">
        {title}
      </Heading>
      <div className="mt-4 flex-1 text-[15px] leading-relaxed text-dark/70">{children}</div>
      {footer ? <div className="mt-6">{footer}</div> : null}
    </article>
  );
}

/** Questions that open in place. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group border border-dark/10 bg-panel transition-colors duration-300 open:border-primary/40 hover:border-dark/30"
        >
          <summary className="flex cursor-pointer list-none items-center gap-5 p-6 marker:content-none md:gap-8 md:p-8 [&::-webkit-details-marker]:hidden">
            <span dir="ltr" className="font-mono text-xs font-medium text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="intl-headline flex-1 text-xl text-dark md:text-[1.7rem]">{item.q}</span>
            <span
              aria-hidden="true"
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dark/20 text-dark transition-colors duration-300 group-open:border-primary group-open:bg-primary group-open:text-white"
            >
              <span className="absolute h-3.5 w-px bg-current transition-transform duration-300 group-open:rotate-90" />
              <span className="absolute h-px w-3.5 bg-current" />
            </span>
          </summary>
          <p className="max-w-3xl px-6 pb-8 text-base leading-relaxed text-dark/70 md:px-8 md:ps-[4.75rem] md:text-lg">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The dark opening of an inner page: label, headline and summary on black, beside a photograph. */
export function PageHero({ eyebrow, title, lede, image, children }: { eyebrow: string; title: string; lede: string; image?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Decor kind={heroKinds[title.length % heroKinds.length]} at="br" className="!opacity-40" />
      {image ? (
        <>
          <div className="absolute inset-y-0 end-0 -z-10 w-full lg:w-3/5">
            <Image src={image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover opacity-45 lg:opacity-80" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/80 to-night/10 rtl:bg-gradient-to-l" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-night to-transparent" />
        </>
      ) : null}
      <div className="mx-auto w-full max-w-[1680px] px-5 pb-20 pt-24 sm:px-8 md:pb-28 md:pt-36 lg:px-12">
        <div className="intl-rise">
          <Label>{eyebrow}</Label>
          <Heading as="h1" size="hero" className="mt-8 max-w-4xl text-white">
            {title}
          </Heading>
          <p className="mt-8 max-w-2xl border-s-2 border-primary-light ps-5 text-base leading-relaxed text-white/75 md:text-lg">{lede}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

/** The closing band above the footer: black over a dimmed photograph. */
export function ClosingBand({ label, title, body, button, href }: { label: string; title: string; body: string; button: string; href: string }) {
  return (
    <section className="intl-wine relative isolate overflow-hidden text-white">
      <Decor kind="path" at="tr" className="!opacity-40" />
      <Image src="/images/glass-highrise.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20 mix-blend-luminosity" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[color:var(--intl-burgundy)] via-[color:var(--intl-burgundy)]/80 to-[color:var(--intl-burgundy)]/50" />
      <div className="mx-auto w-full max-w-[1680px] px-5 py-24 sm:px-8 md:py-32 lg:px-12">
        <Label>{label}</Label>
        <Heading className="mt-7 max-w-4xl text-white">{title}</Heading>
        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-base leading-relaxed text-white/70 md:text-lg">{body}</p>
          <div className="shrink-0">
            <ButtonLink href={href} variant="light">
              {button}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
