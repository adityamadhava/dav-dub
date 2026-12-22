import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Decor from "@/components/intl/Decor";
import { Arrow, ClosingBand, container, Heading, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import { locales, type Locale } from "@/lib/intl/locales";
import { intlSolutions, solutionsPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => intlSolutions.map((solution) => ({ lang: locale.code, slug: solution.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const solution = intlSolutions.find((item) => item.slug === slug);
  if (!solution) return {};
  return intlMetadata({ lang, page: `/solutions/${slug}`, title: solution.metaTitle, description: `${solution.summary} ${solution.intro[0]}`.slice(0, 300) });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlSolution({ params }: Props) {
  const { lang, slug } = await params;
  const solution = intlSolutions.find((item) => item.slug === slug);
  if (!solution) notFound();
  const dict = await getDictionary(lang);
  const others = intlSolutions.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero eyebrow={solutionsPage.eyebrow} title={solution.title} lede={solution.summary} image={solution.image} />

      {/* the service in two paragraphs, the first set large */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="dots" at="tr" />
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <p className="intl-headline text-2xl leading-snug text-dark md:text-3xl lg:col-span-7">{solution.intro[0]}</p>
          <p className="text-base leading-relaxed text-dark/75 md:text-lg lg:col-span-4 lg:col-start-9">{solution.intro[1]}</p>
        </div>
      </section>

      {/* what it covers: numbered rows on black */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="target" at="bl" />
        <div className={container}>
          <Heading className="max-w-3xl text-white">{solution.highlightsTitle}</Heading>
          <ul className="mt-14 border-b border-white/15">
            {solution.highlights.map((item, i) => (
              <li key={item.title} className="grid gap-3 border-t border-white/15 py-8 md:grid-cols-12 md:items-baseline md:gap-8">
                <p dir="ltr" className="font-mono text-xs text-[color:var(--intl-gold)] md:col-span-1">
                  {two(i + 1)}
                </p>
                <h3 className="intl-headline text-2xl md:col-span-5 md:text-3xl">{item.title}</h3>
                <p className="text-sm leading-relaxed text-white/65 md:col-span-6 md:text-base">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* the other services */}
      <section className="bg-studio py-16 md:py-24">
        <Decor kind="waves" at="tr" />
        <div className={container}>
          <p className="intl-label text-primary">{solutionsPage.otherLabel}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((item) => (
              <li key={item.slug}>
                <Link href={intlHref(lang, `/solutions/${item.slug}`)} className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden p-6 text-white">
                  <Image src={item.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/50 to-transparent" />
                  <h2 className="intl-headline flex items-center justify-between gap-4 text-2xl">
                    {item.title}
                    <Arrow />
                  </h2>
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
