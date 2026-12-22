import type { Metadata } from "next";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { safetyPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/about/safety", title: safetyPage.metaTitle, description: safetyPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlSafety({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = safetyPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/residential-towers.jpg" />

      {/* five measures as cards with a burgundy edge */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="ruler" at="br" />
        <div className={container}>
          <p className="intl-label text-primary">{t.stepsLabel}</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.steps.map((step, i) => (
              <li key={step.title} className="border-s-4 border-primary bg-white p-7 shadow-sm md:p-8">
                <p dir="ltr" className="intl-headline text-4xl text-primary/40">
                  {two(i + 1)}
                </p>
                <h2 className="intl-headline mt-5 text-2xl text-dark">{step.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-dark/70">{step.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-3xl border-s-2 border-primary ps-5 text-sm leading-relaxed text-dark/70">{t.note}</p>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
