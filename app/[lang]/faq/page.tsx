import type { Metadata } from "next";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Faq, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { faqPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/faq", title: faqPage.metaTitle, description: faqPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlFaq({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = faqPage;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.groups.flatMap((group) => group.items).map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} />

      {/* each group: its name pinned on one side, its questions on the other */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="target" at="bl" />
        <div className={`${container} space-y-16 lg:space-y-24`}>
          {t.groups.map((group, i) => (
            <div key={group.title} className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <p dir="ltr" className="intl-headline text-5xl text-primary">
                    {two(i + 1)}
                  </p>
                  <h2 className="intl-headline mt-4 text-3xl text-dark md:text-4xl">{group.title}</h2>
                </div>
              </div>
              <div className="lg:col-span-8">
                <Faq items={group.items} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
