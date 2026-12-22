import type { Metadata } from "next";
import Image from "next/image";
import Decor from "@/components/intl/Decor";
import { Arrow, ClosingBand, container, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { intlSolutions, solutionsPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/solutions", title: solutionsPage.metaTitle, description: solutionsPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");
import Link from "next/link";

export default async function IntlSolutions({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = solutionsPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/hero-drone-facade.jpg" />

      {/* the services: tall photograph tiles, two to a row */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="ruler" at="br" />
        <div className={container}>
          <p className="intl-label text-primary">{t.listLabel}</p>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {intlSolutions.map((solution, i) => (
              <li key={solution.slug}>
                <Link href={intlHref(lang, `/solutions/${solution.slug}`)} className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-7 text-white md:min-h-[32rem] md:p-10">
                  <Image src={solution.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/55 to-night/10" />
                  <span dir="ltr" className="intl-headline absolute start-7 top-7 text-5xl text-white/80 md:start-10 md:top-10">
                    {two(i + 1)}
                  </span>
                  <h2 className="intl-headline text-3xl md:text-4xl">{solution.title}</h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75 md:text-base">{solution.summary}</p>
                  <span className="intl-label mt-6 inline-flex items-center gap-3 text-[color:var(--intl-gold)]">
                    {t.more}
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
