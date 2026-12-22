import type { Metadata } from "next";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Heading, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { howPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/how-it-works", title: howPage.metaTitle, description: howPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlHow({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = howPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/ground-water-system.jpg" />

      {/* the four steps: a vertical line with a numbered stop for each */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="waves" at="tr" />
        <div className={container}>
          <p className="intl-label text-primary">{t.stepsLabel}</p>
          <ol className="mt-12 max-w-4xl border-s border-primary/30">
            {t.steps.map((step, i) => (
              <li key={step.title} className="relative pb-14 ps-10 last:pb-0 md:ps-16">
                <span dir="ltr" className="intl-headline absolute -start-6 top-0 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg text-white">
                  {two(i + 1)}
                </span>
                <h2 className="intl-headline text-3xl text-dark md:text-4xl">{step.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-dark/75 md:text-lg">{step.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {step.tags.map((tag) => (
                    <li key={tag} className="rounded-full bg-primary/10 px-4 py-1.5 text-xs text-primary">
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* drone against traditional access: a table on black */}
      <section id="comparison" className={`scroll-mt-24 bg-night text-white ${sectionPadding}`}>
        <Decor kind="ruler" at="br" />
        <div className={container}>
          <p className="intl-label text-[color:var(--intl-gold)]">{t.compareLabel}</p>
          <Heading className="mt-6 max-w-3xl text-white">{t.compareTitle}</Heading>
          <div className="mt-14 border-t border-white/15">
            <div className="hidden grid-cols-12 gap-6 py-4 md:grid">
              <p className="intl-label col-span-5 col-start-3 text-white/50">{t.compareHead.traditional}</p>
              <p className="intl-label col-span-5 text-[color:var(--intl-gold)]">{t.compareHead.drone}</p>
            </div>
            {t.compare.map((row) => (
              <div key={row.criterion} className="grid gap-3 border-t border-white/15 py-7 md:grid-cols-12 md:gap-6">
                <h3 className="intl-headline text-2xl md:col-span-2">{row.criterion}</h3>
                <p className="text-sm leading-relaxed text-white/55 md:col-span-5">{row.traditional}</p>
                <p className="border-s-2 border-primary-light ps-4 text-sm leading-relaxed text-white md:col-span-5">{row.drone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
