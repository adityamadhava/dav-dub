import type { Metadata } from "next";
import Link from "next/link";
import IntlLogo from "@/components/intl/IntlLogo";
import { container } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import type { Locale } from "@/lib/intl/locales";
import { thanksPage } from "@/lib/intl/pages";
import { intlEmail, intlPhone, intlSocial } from "@/lib/intl/regions";

type Props = { params: Promise<{ lang: Locale }> };

// Every form on the site and the landing page ends here, so one page view
// stands for one lead. Kept out of search: nobody should arrive without sending a form.
export const metadata: Metadata = {
  title: { absolute: thanksPage.metaTitle },
  robots: { index: false, follow: false },
};

export default async function ThankYou({ params }: Props) {
  const { lang } = await params;
  const t = thanksPage;
  const line = "inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 px-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10";

  return (
    <>
      <header className="border-b border-dark/10 bg-white">
        <div className={`${container} flex items-center justify-between gap-3 py-3`}>
          <Link href={intlHref(lang)} aria-label="One Glyde" className="flex items-center">
            <IntlLogo className="whitespace-nowrap text-base sm:text-lg" />
          </Link>
          <a href={intlPhone.href} dir="ltr" className="text-sm font-semibold text-dark hover:text-[#7b1830]">
            {intlPhone.display}
          </a>
        </div>
      </header>

      <main id="main-content" className="relative isolate flex min-h-[calc(100svh-8rem)] items-center overflow-hidden bg-[#2a0810] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-[#55101f] via-[#2a0810] to-[#141313]" />
        <div className={`${container} py-16 text-center md:py-24`}>
          <span aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[color:var(--intl-gold)]">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12.5 4.5 4.5L19 7.5" />
            </svg>
          </span>
          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--intl-gold)]">{t.label}</p>
          <h1 className="intl-headline mx-auto mt-4 max-w-3xl text-[2.5rem] leading-[1.08] md:text-6xl">{t.title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">{t.body}</p>

          <ol className="mx-auto mt-10 grid max-w-3xl gap-4 text-start sm:grid-cols-3">
            {t.next.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:var(--intl-gold)]">0{i + 1}</p>
                <p className="mt-2 font-semibold text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/65">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href={intlHref(lang)} className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#55101f] transition-colors hover:bg-[color:var(--intl-gold)]">
              {t.home}
            </Link>
            <a href={intlPhone.href} className={line}>
              {t.call}
            </a>
            <a href={intlSocial.WhatsApp} target="_blank" rel="noopener noreferrer" className={line}>
              {t.whatsapp}
            </a>
          </div>
          <p className="mt-8 text-sm text-white/60">
            {t.mail}{" "}
            <a href={`mailto:${intlEmail}`} className="font-semibold text-white hover:underline">
              {intlEmail}
            </a>
          </p>
        </div>
      </main>

      <footer className="border-t border-dark/10 bg-white py-5 text-center text-xs text-dark/55">
        &copy; {new Date().getFullYear()} One Glyde
      </footer>
    </>
  );
}
