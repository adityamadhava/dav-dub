import type { Metadata } from "next";
import Image from "next/image";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Heading, PageHero } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { applicationsPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/applications", title: applicationsPage.metaTitle, description: applicationsPage.metaDescription });
}

const segmentDecor = ["orbit", "dots", "target", "ruler", "brackets", "radar"] as const;

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlApplications({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = applicationsPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/commercial-mall.jpg" />

      {/* one band per kind of building, alternating ivory and black */}
      {t.segments.map((segment, i) => {
        const dark = i % 2 === 1;
        return (
          <section key={segment.id} id={segment.id} className={`scroll-mt-24 ${dark ? "bg-night text-white" : "bg-canvas"} py-16 md:py-24`}>
            <Decor kind={segmentDecor[i % segmentDecor.length]} at={dark ? "tl" : "tr"} />
            <div className={`${container} grid items-center gap-8 lg:grid-cols-12 lg:gap-14`}>
              <div className={`relative aspect-[16/10] overflow-hidden lg:col-span-7 ${dark ? "lg:order-2" : ""}`}>
                <Image src={segment.image} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
              </div>
              <div className="lg:col-span-5">
                <p dir="ltr" className={`intl-headline text-6xl ${dark ? "text-primary-light" : "text-primary"}`}>
                  {two(i + 1)}
                </p>
                <Heading size="card" dot={false} className={`mt-5 !text-3xl md:!text-4xl ${dark ? "text-white" : ""}`}>
                  {segment.title}
                </Heading>
                <p className={`mt-5 text-base leading-relaxed md:text-lg ${dark ? "text-white/70" : "text-dark/75"}`}>{segment.body}</p>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {segment.points.map((point) => (
                    <li key={point} className={`rounded-full border px-4 py-2 text-xs ${dark ? "border-white/25 text-white/80" : "border-primary/30 text-primary"}`}>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
