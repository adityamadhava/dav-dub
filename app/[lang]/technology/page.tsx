import type { Metadata } from "next";
import Image from "next/image";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Heading, Label, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { technologyPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/technology", title: technologyPage.metaTitle, description: technologyPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlTechnology({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = technologyPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/drone-cleaning-platform.jpg" />

      {/* the five parts: photograph and words, swapping sides down the page */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="diamonds" at="tl" />
        <div className={container}>
          <Label>{t.systemsLabel}</Label>
          <Heading className="mt-6 max-w-3xl">{t.systemsTitle}</Heading>
          <div className="mt-16 space-y-16 lg:mt-24 lg:space-y-28">
            {t.systems.map((system, i) => (
              <article key={system.id} id={system.id} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                <div className={`relative aspect-[4/3] overflow-hidden lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={system.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                  <span dir="ltr" className="intl-headline absolute start-0 top-0 bg-primary px-5 py-3 text-3xl text-white">
                    {two(i + 1)}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <Heading as="h3" size="card" dot={false} className="!text-3xl md:!text-4xl">
                    {system.title}
                  </Heading>
                  <p className="mt-5 text-base leading-relaxed text-dark/75 md:text-lg">{system.body}</p>
                  <ul className="mt-7 border-t border-dark/15">
                    {system.points.map((point) => (
                      <li key={point} className="flex items-center gap-4 border-b border-dark/15 py-3.5 text-sm text-dark/80">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* why it is built this way: three columns on black */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="brackets" at="tr" />
        <div className={container}>
          <p className="intl-label text-[color:var(--intl-gold)]">{t.whyLabel}</p>
          <Heading className="mt-6 max-w-3xl text-white">{t.whyTitle}</Heading>
          <ul className="mt-14 grid gap-px bg-white/15 md:grid-cols-3">
            {t.why.map((item, i) => (
              <li key={item.title} className="bg-night p-7 md:p-9">
                <p dir="ltr" className="intl-headline text-5xl text-primary-light">
                  {two(i + 1)}
                </p>
                <h3 className="intl-headline mt-8 text-2xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
