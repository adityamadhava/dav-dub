import type { Metadata } from "next";
import Link from "next/link";
import Decor from "@/components/intl/Decor";
import { Arrow, ClosingBand, container, Heading, Label, PageHero, sectionPadding } from "@/components/intl/parts";
import Icon from "@/components/ui/Icon";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import { type Locale } from "@/lib/intl/locales";
import { intlSolutions, salesPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/drone-sales", title: salesPage.metaTitle, description: salesPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function DroneSales({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = salesPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/drone-cleaning-platform.jpg" />

      {/* the two things on offer, each leading to the enquiry page with its side chosen */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="orbit" at="tr" />
        <div className={container}>
          <Label index="01">{t.offersLabel}</Label>
          <Heading className="mt-7 max-w-3xl">{t.offersTitle}</Heading>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {t.offers.map((offer, i) => (
              <article key={offer.id} className={`flex flex-col rounded-2xl p-8 lg:p-10 ${i === 0 ? "intl-wine text-white" : "border border-dark/10 bg-white"}`}>
                <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-xl ${i === 0 ? "bg-white/10 text-white" : "bg-[#7b1830] text-white"}`}>
                  <Icon name={i === 0 ? "drone" : "contract"} className="h-5 w-5" />
                </span>
                <h3 className="intl-headline mt-7 text-3xl md:text-4xl">{offer.title}</h3>
                <p className={`mt-4 max-w-md text-base leading-relaxed md:text-lg ${i === 0 ? "text-white/75" : "text-dark/70"}`}>{offer.body}</p>
                <Link
                  href={`${intlHref(lang, "/drone-sales/enquiry")}?intent=${offer.id}`}
                  className={`intl-label mt-8 inline-flex items-center gap-3 self-start border-b pb-1 lg:mt-auto lg:pt-10 ${i === 0 ? "border-white/50 text-white" : "border-[#7b1830] text-[#7b1830]"}`}
                >
                  {offer.action}
                  <Arrow />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* how the drone is supplied */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="brackets" at="br" />
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Label index="02">{t.systemLabel}</Label>
            <Heading className="mt-7 text-white">{t.systemTitle}</Heading>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-white/70 md:text-lg lg:col-span-6 lg:col-start-7">
            {t.system.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* the purchase, step by step */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="ruler" at="tr" />
        <div className={container}>
          <Label index="03">{t.stepsLabel}</Label>
          <Heading className="mt-7 max-w-3xl">{t.stepsTitle}</Heading>
          <ol className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {t.steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-[#7b1830] pt-6">
                <span dir="ltr" className="intl-headline text-4xl text-[#7b1830]">
                  {two(i + 1)}
                </span>
                <h3 className="intl-headline mt-5 text-2xl">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-dark/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* the alternative: let One Glyde do the cleaning */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="dots" at="br" />
        <div className={`${container} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Label index="04">{t.altLabel}</Label>
            <Heading className="mt-7">{t.altTitle}</Heading>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-relaxed text-dark/70 md:text-lg">{t.altBody}</p>
            <ul className="mt-8 border-t border-dark/15">
              {intlSolutions.map((solution) => (
                <li key={solution.slug} className="border-b border-dark/10">
                  <Link href={intlHref(lang, `/solutions/${solution.slug}`)} className="group flex items-center justify-between gap-6 py-4 text-base font-medium text-dark transition-colors hover:text-[#7b1830] md:text-lg">
                    {solution.title}
                    <span className="text-[#7b1830] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      <Arrow />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
