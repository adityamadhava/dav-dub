import type { Metadata } from "next";
import Image from "next/image";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Heading, Label, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { aboutPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/about", title: aboutPage.metaTitle, description: aboutPage.metaDescription });
}

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlAbout({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = aboutPage;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/glass-highrise.jpg" />

      {/* the company: who One Glyde is, in three short paragraphs beside a burgundy rule */}
      <section className={`bg-white ${sectionPadding}`}>
        <Decor kind="diamonds" at="tr" />
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Label index="01">{t.companyLabel}</Label>
            <Heading className="mt-6">{t.companyTitle}</Heading>
          </div>
          <div className="space-y-6 border-s-2 border-[#7b1830] ps-6 md:ps-10 lg:col-span-6 lg:col-start-7">
            {t.company.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "intl-headline text-2xl leading-snug text-dark md:text-3xl" : "text-base leading-relaxed text-dark/75 md:text-lg"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* mission and vision: two statements side by side on black */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="orbit" at="bl" />
        <div className={container}>
          <Label index="02">{t.purposeLabel}</Label>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {[t.mission, t.vision].map((item, i) => (
              <article key={item.label} className={`flex flex-col rounded-3xl p-8 md:p-12 ${i === 0 ? "bg-[#7b1830]" : "border border-white/15 bg-white/[0.04]"}`}>
                <p className="intl-label text-white/70">{item.label}</p>
                <h2 className="intl-headline mt-8 text-3xl leading-tight text-white md:text-4xl">{item.statement}</h2>
                <div className="mt-auto pt-8">
                  <p className="border-t border-white/20 pt-6 text-base leading-relaxed text-white/75 md:text-lg">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* what we do: a pinned heading beside the story, then a wide photograph */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="target" at="bl" />
        <div className={`${container} grid gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Label>{t.storyLabel}</Label>
              <Heading className="mt-6">{t.storyTitle}</Heading>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6 lg:col-start-7">
            {t.story.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "intl-headline text-2xl leading-snug text-dark md:text-3xl" : "text-base leading-relaxed text-dark/75 md:text-lg"}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className={`${container} mt-16 lg:mt-24`}>
          <div className="relative aspect-[21/9] overflow-hidden">
            <Image src="/images/hero-drone-facade.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* how we work: four values on burgundy */}
      <section className={`intl-wine text-white ${sectionPadding}`}>
        <Decor kind="waves" at="tr" />
        <div className={container}>
          <p className="intl-label text-[color:var(--intl-gold)]">{t.valuesLabel}</p>
          <Heading className="mt-6 max-w-3xl text-white">{t.valuesTitle}</Heading>
          <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((value, i) => (
              <li key={value.title} className="border-t border-white/25 pt-6">
                <p dir="ltr" className="font-mono text-xs text-[color:var(--intl-gold)]">
                  {two(i + 1)}
                </p>
                <h3 className="intl-headline mt-4 text-2xl">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
