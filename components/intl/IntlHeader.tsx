import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { aboutPage, applicationsPage, faqPage, howPage, intlSolutions, safetyPage, salesPage, solutionsPage, technologyPage } from "@/lib/intl/pages";
import IntlLogo from "./IntlLogo";
import IntlNav, { type Menu } from "./IntlNav";
import { intlHref } from "@/lib/intl/config";
import type { Dictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";

/**
 * The edition's header: logo, the same menus as the main site (plus this
 * edition's own Regulations and Buildings pages), the language menu and the
 * one call to action. Below the widest screens the menus fold into a panel.
 */
export default function IntlHeader({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  // The edition's own menu: its pages and their sections, under translated headings.
  const to = (page: string) => intlHref(lang, page);
  const menus: Menu[] = [
    { label: t.technology, href: to("/technology"), intro: "The drone takes the nozzle up to the glass. The water, the pump and our crew stay on the ground.", links: technologyPage.systems.map((system) => ({ href: to(`/technology#${system.id}`), label: system.title, description: system.summary })) },
    { label: t.solutions, href: to("/solutions"), intro: solutionsPage.lede, links: [
        ...intlSolutions.map((solution) => ({ href: to(`/solutions/${solution.slug}`), label: solution.title, description: solution.summary })),
        { href: to("/drone-sales"), label: salesPage.menuLabel, description: salesPage.menuSummary },
      ],
    },
    {
      label: t.applications,
      href: to("/applications"),
      intro: applicationsPage.lede,
      links: [
        { href: to("/buildings"), label: t.buildings, description: "The façade types we clean, from glass curtain walls to cladding and stone." },
        ...applicationsPage.segments.map((segment) => ({ href: to(`/applications#${segment.id}`), label: segment.title, description: segment.summary })),
      ],
    },
    {
      label: t.about,
      href: to("/about"),
      intro: aboutPage.lede,
      links: [
        { href: to("/about"), label: aboutPage.eyebrow, description: aboutPage.storyTitle },
        { href: to("/about/safety"), label: safetyPage.eyebrow, description: safetyPage.title },
      ],
    },
    {
      label: t.resources,
      href: to("/how-it-works"),
      intro: howPage.lede,
      links: [
        { href: to("/how-it-works"), label: howPage.eyebrow, description: howPage.title },
        { href: to("/how-it-works#comparison"), label: howPage.compareLabel, description: howPage.compareTitle },
        { href: to("/faq"), label: faqPage.eyebrow, description: faqPage.title },
      ],
    },
  ];

  return (
    <header className="og-site-header sticky top-0 z-40 border-b border-dark/10 bg-white/95 text-dark shadow-[0_1px_20px_-12px_rgba(0,0,0,0.35)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-[1680px] items-center gap-3 px-5 py-3 sm:px-8 lg:px-12 xl:gap-9 xl:py-5">
        <Link href={intlHref(lang)} className="flex shrink-0 items-center gap-3" aria-label={t.siteName}>
          <IntlLogo className="text-base sm:text-lg" />
        </Link>

        <IntlNav menus={menus} label={t.menu} openLabel={t.open} contact={{ href: intlHref(lang, "/contact"), label: t.contactUs }}>
          <LanguageSwitcher lang={lang} label={t.language} />
        </IntlNav>
      </div>
    </header>
  );
}
