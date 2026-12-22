import type { Metadata } from "next";
import IntlEnquiryForm from "@/components/intl/IntlEnquiryForm";
import Decor from "@/components/intl/Decor";
import { container } from "@/components/intl/parts";
import { getDictionary } from "@/lib/intl/dictionary";
import { localeInfo, type Locale } from "@/lib/intl/locales";
import { countryName, intlEmail, intlPhone, marketGroups } from "@/lib/intl/regions";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return intlMetadata({
    lang,
    page: "/contact",
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
  });
}

export default async function IntlContact({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.contact;

  const countries = marketGroups
    .flatMap((group) => group.countries)
    .map((code) => ({ code, name: countryName(code, lang), english: countryName(code, "en") }))
    .sort((a, b) => a.name.localeCompare(b.name, localeInfo(lang).htmlLang));

  const cards = [
    { icon: "mail", label: t.details.email, value: intlEmail, href: `mailto:${intlEmail}`, ltr: true },
    { icon: "phone", label: t.details.phone, value: intlPhone.display, href: intlPhone.href, ltr: true },
  ] as const;

  return (
    <>
      {/* one dark screen: the word very large and faint behind, the ways to
          reach us as cards on one side, the form in a glass panel on the other */}
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Decor kind="path" at="br" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-[46rem] bg-[radial-gradient(60%_70%_at_50%_0%,rgba(123,24,48,0.75),rgba(85,16,31,0.28)_48%,transparent_78%)]" />
        <p aria-hidden="true" className="intl-contact-word pointer-events-none absolute inset-x-0 top-10 -z-10 select-none text-center md:top-12">
          {t.eyebrow}
        </p>
        <Lines className="absolute start-0 top-6 -z-10 hidden w-72 lg:block rtl:-scale-x-100" />
        <Lines className="absolute end-0 top-28 -z-10 hidden w-72 -scale-x-100 lg:block rtl:scale-x-100" />

        <div className={`${container} grid gap-12 pb-20 pt-40 md:pb-28 md:pt-56 lg:grid-cols-2 lg:items-start lg:gap-8`}>
          <div className="intl-rise">
            <p className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pe-5 ps-1.5 text-sm text-white backdrop-blur">
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#7b1830]">
                <span className="h-2 w-2 rotate-45 bg-[color:var(--intl-gold)]" />
              </span>
              {t.eyebrow}
            </p>
            <h1 className="intl-headline mt-7 text-[length:clamp(2.4rem,4.4vw,4.2rem)] leading-[1.05]">{t.title}</h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">{t.lede}</p>

            <address className="mt-12 space-y-3 not-italic">
              {cards.map((card) => {
                const inner = (
                  <>
                    <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white">
                      <Icon name={card.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-medium text-white">{card.label}</span>
                      <span dir="ltr" className="mt-0.5 block break-words text-sm text-white/60 rtl:text-right">
                        {card.value}
                      </span>
                    </span>
                    <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-colors group-hover:bg-primary">
                      <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </>
                );
                const box = "group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur transition-colors";
                return (
                  <a key={card.label} href={card.href} className={`${box} hover:border-primary-light/60 hover:bg-white/[0.07]`}>
                    {inner}
                  </a>
                );
              })}
            </address>
          </div>

          <div className="intl-glassform intl-rise rounded-3xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur [animation-delay:0.15s]">
            <IntlEnquiryForm t={t.form} language={localeInfo(lang).english} countries={countries} />
          </div>
        </div>
      </section>

      {/* what happens next: three steps in a row on burgundy */}
      <section className="intl-wine text-white">
        <Decor kind="dots" at="tr" />
        <div className={`${container} py-16 md:py-20`}>
          <p className="intl-label text-[color:var(--intl-gold)]">{t.next.title}</p>
          <ol className="mt-10 grid gap-10 md:grid-cols-2">
            {t.next.steps.filter((_, i) => i !== 1).map((step, i) => (
              <li key={step.title} className="border-t border-white/25 pt-6">
                <span dir="ltr" className="intl-headline text-4xl text-[color:var(--intl-gold)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="intl-headline mt-4 block text-2xl">{step.title}</span>
                <span className="mt-2 block text-sm leading-relaxed text-white/70">{step.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

function Icon({ name }: { name: "mail" | "phone" }) {
  const paths = {
    mail: "M4 6h16v12H4zM4 7l8 6 8-6",
    phone: "M6 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 4 5a2 2 0 0 1 2-2z",
  };
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

/** Thin circuit-like lines for the corners of the contact screen. */
function Lines({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 280 160" className={className} fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={1}>
      <path d="M0 20h60l50 50h70" />
      <circle cx="184" cy="70" r="4" />
      <path d="M0 80h40l50 50h150" />
      <circle cx="244" cy="130" r="4" />
    </svg>
  );
}
