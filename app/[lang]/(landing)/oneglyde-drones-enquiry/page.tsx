import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import IntlLogo from "@/components/intl/IntlLogo";
import LandingForm from "@/components/intl/LandingForm";
import { SocialRail } from "@/components/intl/SocialLinks";
import { container } from "@/components/intl/parts";
import Icon, { type IconName } from "@/components/ui/Icon";
import { intlHref } from "@/lib/intl/config";
import { localeInfo, type Locale } from "@/lib/intl/locales";
import { landingPage } from "@/lib/intl/pages";
import { intlEmail, intlPhone, intlSocial } from "@/lib/intl/regions";

type Props = { params: Promise<{ lang: Locale }> };

// An ads page: kept out of search so it does not compete with the site's own pages.
export const metadata: Metadata = {
  title: { absolute: landingPage.metaTitle },
  description: landingPage.metaDescription,
  robots: { index: false, follow: false },
};

const two = (n: number) => String(n).padStart(2, "0");
const pad = "py-16 md:py-24";

const PhoneIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
);
const MailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** The burgundy pill that leads to the form. */
function QuoteButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="#quote"
      className={`inline-flex min-h-12 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-[#7b1830] px-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_30px_-12px_rgba(123,24,48,0.8)] transition-colors hover:bg-[#55101f] ${className}`}
    >
      {landingPage.cta}
      <span aria-hidden="true" className="rtl:-scale-x-100">
        &rarr;
      </span>
    </a>
  );
}

/** A section's centred opening: small label, title, one line. */
function Opening({ label, title, lede, dark = false }: { label: string; title: string; lede?: string; dark?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${dark ? "text-[color:var(--intl-gold)]" : "text-[#7b1830]"}`}>{label}</p>
      <h2 className={`intl-headline mt-4 text-3xl leading-tight md:text-[2.75rem] ${dark ? "text-white" : "text-dark"}`}>{title}</h2>
      {lede ? <p className={`mt-4 text-base leading-relaxed md:text-lg ${dark ? "text-white/70" : "text-dark/65"}`}>{lede}</p> : null}
    </div>
  );
}

/** A rounded band between sections: one line, the button and the phone. */
function Band({ title, body }: { title: string; body: string }) {
  return (
    <div className={container}>
      <div className="intl-wine flex flex-col gap-6 rounded-3xl px-7 py-9 text-white md:flex-row md:items-center md:justify-between md:px-12">
        <div>
          <p className="intl-headline text-2xl md:text-3xl">{title}</p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/75">{body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#quote" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#55101f] transition-colors hover:bg-[color:var(--intl-gold)]">
            {landingPage.cta}
            <span aria-hidden="true" className="rtl:-scale-x-100">
              &rarr;
            </span>
          </a>
          <a href={intlPhone.href} dir="ltr" className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:underline">
            <PhoneIcon />
            {intlPhone.display}
          </a>
        </div>
      </div>
    </div>
  );
}

export default async function Landing({ params }: Props) {
  const { lang } = await params;
  const t = landingPage;
  const pill = "min-h-11 whitespace-nowrap items-center gap-2 rounded-full border border-dark/15 bg-white px-4 text-sm font-medium text-dark transition-colors hover:border-[#7b1830] hover:text-[#7b1830]";

  return (
    <>
      {/* a header with no menus: the logo, email, phone and the one button */}
      <header className="sticky top-0 z-40 border-b border-dark/10 bg-white/95 backdrop-blur">
        <div className={`${container} flex items-center justify-between gap-3 py-3`}>
          <Link href={intlHref(lang)} aria-label="One Glyde" className="flex items-center">
            <IntlLogo className="whitespace-nowrap text-base sm:text-lg" />
          </Link>
          <div className="flex items-center gap-2.5">
            <a href={`mailto:${intlEmail}`} aria-label={intlEmail} className={`${pill} hidden md:inline-flex`}>
              <MailIcon />
              <span className="hidden xl:inline">{intlEmail}</span>
            </a>
            <a href={intlPhone.href} dir="ltr" className={`${pill} hidden sm:inline-flex`}>
              <PhoneIcon />
              {intlPhone.display}
            </a>
            <QuoteButton className="!min-h-11 !px-5" />
          </div>
        </div>
      </header>

      <main id="main-content" className="bg-white pb-14 md:pb-0">
        {/* the offer on the left, the form on the right */}
        <section className="relative isolate overflow-hidden bg-[#2a0810] text-white">
          <Image src="/images/hero-drone-facade.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-30" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#55101f]/95 via-[#2a0810]/90 to-[#141313]/95" />
          <div className={`${container} grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-8`}>
            <div className="lg:col-span-6 lg:pt-6">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[color:var(--intl-gold)]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[color:var(--intl-gold)]" />
                {t.badge}
              </p>
              <h1 className="intl-headline mt-6 text-[2.5rem] leading-[1.08] md:text-6xl">{t.title}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{t.lede}</p>

              <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-white/15 py-6">
                {t.stats.map((stat) => (
                  <div key={stat.label} className="border-s-2 border-[color:var(--intl-gold)] ps-4">
                    <dd className="text-[15px] font-semibold uppercase tracking-[0.08em] text-white">{stat.value}</dd>
                    <dt className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/55">{stat.label}</dt>
                  </div>
                ))}
              </dl>

              <ul className="mt-7 space-y-5">
                {t.assurances.map((item) => (
                  <li key={item.title} className="flex gap-4">
                    <Icon name={item.icon as IconName} className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--intl-gold)]" />
                    <span>
                      <span className="block text-[15px] font-semibold text-white">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-white/65">{item.body}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-8 text-sm text-white/70">
                {t.talk}{" "}
                <a href={intlPhone.href} dir="ltr" className="font-semibold text-white underline underline-offset-4">
                  {intlPhone.display}
                </a>
              </p>
            </div>

            <div id="quote" className="scroll-mt-24 self-start rounded-3xl bg-white p-6 text-dark shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:p-9 lg:col-span-5 lg:col-start-8">
              <h2 className="intl-headline text-3xl">{t.formTitle}</h2>
              <p className="mb-6 mt-2 text-xs text-dark/55">{t.formLede}</p>
              <LandingForm language={localeInfo(lang).english} />
            </div>
          </div>
        </section>

        {/* why: six cards */}
        <section className={`bg-[#faf7f4] ${pad}`}>
          <div className={container}>
            <Opening label={t.whyLabel} title={t.whyTitle} lede={t.whyLede} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.why.map((item) => (
                <li key={item.title} className="rounded-2xl border border-dark/10 bg-white p-7 transition-shadow hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.35)]">
                  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#7b1830]/10 text-[#7b1830]">
                    <Icon name={item.icon as IconName} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-dark">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-dark/65">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-[#faf7f4] pb-16 md:pb-24">
          <Band {...t.band1} />
        </section>

        {/* buildings: photo cards */}
        <section className={`bg-white ${pad}`}>
          <div className={container}>
            <Opening label={t.buildingsLabel} title={t.buildingsTitle} lede={t.buildingsLede} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.buildings.map((building) => (
                <li key={building.title} className="overflow-hidden rounded-2xl border border-dark/10 bg-white">
                  <div className="relative aspect-[16/10]">
                    <Image src={building.image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-dark">{building.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-dark/65">{building.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* steps: a list, one row each */}
        <section className={`bg-[#faf7f4] ${pad}`}>
          <div className={container}>
            <Opening label={t.stepsLabel} title={t.stepsTitle} lede={t.stepsLede} />
            <ol className="mx-auto mt-12 max-w-4xl">
              {t.steps.map((step, i) => (
                <li key={step.title} className="flex gap-5 border-b border-dark/10 py-6 last:border-b-0">
                  <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7b1830]/10 text-[#7b1830]">
                    <Icon name={step.icon as IconName} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="flex flex-wrap items-baseline gap-x-3 text-lg font-semibold text-dark">
                      {step.title}
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b1830]">
                        {t.step} <bdi>{two(i + 1)}</bdi>
                      </span>
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-dark/65">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#faf7f4] pb-16 md:pb-24">
          <Band {...t.band2} />
        </section>

        {/* questions */}
        <section className={`bg-white ${pad}`}>
          <div className={container}>
            <Opening label={t.faqLabel} title={t.faqTitle} />
            <div className="mx-auto mt-10 max-w-3xl">
              {t.faq.map((item) => (
                <details key={item.q} className="group border-b border-dark/10">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-dark [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7b1830]/10 text-xl leading-none text-[#7b1830] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 text-base leading-relaxed text-dark/70">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* the close */}
        <section className="bg-night text-white">
          <div className={`${container} py-16 text-center md:py-24`}>
            <h2 className="intl-headline mx-auto max-w-3xl text-3xl leading-tight md:text-5xl">{t.closeTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/70 md:text-lg">{t.closeBody}</p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <QuoteButton />
              <a href={intlPhone.href} dir="ltr" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white hover:bg-white/10">
                <PhoneIcon />
                {intlPhone.display}
              </a>
              <a href={intlSocial.WhatsApp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-sm font-semibold text-white hover:bg-white/10">
                {t.whatsapp}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-night py-8 text-center text-sm text-white/60">
        <p>
          © {new Date().getFullYear()} One Glyde ·{" "}
          <a href={`mailto:${intlEmail}`} className="hover:text-white">
            {intlEmail}
          </a>{" "}
          ·{" "}
          <a href={intlPhone.href} dir="ltr" className="hover:text-white">
            {intlPhone.display}
          </a>
        </p>
      </footer>

      <SocialRail />

      {/* phone: the three ways to reach us, always in reach of the thumb */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-dark/10 bg-white text-xs font-semibold uppercase tracking-[0.12em] md:hidden">
        <a href={intlPhone.href} className="flex min-h-14 items-center justify-center gap-2 text-dark">
          <PhoneIcon />
          {t.call}
        </a>
        <a href={intlSocial.WhatsApp} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center border-x border-dark/10 text-dark">
          {t.whatsapp}
        </a>
        <a href="#quote" className="flex min-h-14 items-center justify-center bg-[#7b1830] text-white">
          {t.cta}
        </a>
      </div>
    </>
  );
}
