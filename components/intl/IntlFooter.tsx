import Link from "next/link";
import IntlLogo from "./IntlLogo";
import SocialLinks from "./SocialLinks";
import { intlHref } from "@/lib/intl/config";
import type { Dictionary } from "@/lib/intl/dictionary";
import { locales, type Locale } from "@/lib/intl/locales";
import { intlBrand, intlEmail, intlPhone } from "@/lib/intl/regions";

export default function IntlFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.footer;
  const pages = [
    { href: intlHref(lang), label: dict.nav.home },
    { href: intlHref(lang, "/technology"), label: dict.nav.technology },
    { href: intlHref(lang, "/buildings"), label: dict.nav.buildings },
    { href: intlHref(lang, "/contact"), label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-white/10 bg-night text-white">
      <div className="mx-auto w-full max-w-[1680px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <IntlLogo className="text-xl text-white" />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/65">{t.blurb}</p>
            <SocialLinks className="mt-8" />
          </div>

          <nav aria-label={t.pages} className="lg:col-span-3">
            <p className="intl-label text-primary">{t.pages}</p>
            <ul className="mt-6 space-y-3 text-[15px]">
              {pages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="text-white/80 transition-colors hover:text-white">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic lg:col-span-4">
            <p className="intl-label text-primary">{t.contact}</p>
            <ul className="mt-6 space-y-3 text-[15px] text-white/80">
              <li>
                <a href={`mailto:${intlEmail}`} dir="ltr" className="transition-colors hover:text-white">
                  {intlEmail}
                </a>
              </li>
              <li>
                <a href={intlPhone.href} dir="ltr" className="transition-colors hover:text-white">
                  {intlPhone.display}
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* every language, so each one is a link away without the menu */}
        <ul className="mt-14 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-8 text-sm text-white/60">
          {locales.map((locale) => (
            <li key={locale.code}>
              <Link
                href={intlHref(locale.code)}
                hrefLang={locale.htmlLang}
                lang={locale.htmlLang}
                className={`transition-colors hover:text-white ${locale.code === lang ? "text-white" : ""}`}
              >
                {locale.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-3 text-sm leading-relaxed text-white/50">
          <p>{t.disclaimer}</p>
          <p>
            © <span dir="ltr">{new Date().getFullYear()}</span> {intlBrand} {t.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
