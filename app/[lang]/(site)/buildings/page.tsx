import type { Metadata } from "next";
import Image from "next/image";
import SectionReveal from "@/components/SectionReveal";
import Decor from "@/components/intl/Decor";
import { ClosingBand, container, Heading, Label, PageHero, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return intlMetadata({
    lang,
    page: "/buildings",
    title: dict.meta.buildingsTitle,
    description: dict.meta.buildingsDescription,
  });
}

// One photograph per kind of surface, in the order of `buildings.systems.items`.
const surfacePhotos = ["/images/glass-highrise.jpg", "/images/commercial-mall.jpg", "/images/residential-towers.jpg", "/images/heritage-monument.jpg"];

const two = (n: number) => String(n).padStart(2, "0");

export default async function IntlBuildings({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.buildings;

  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} image="/images/glass-highrise.jpg" />

      {/* 01 — surfaces: tall photographs with the words laid over them */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="brackets" at="tr" />
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Label index="01">{t.systems.label}</Label>
              <Heading className="mt-6 text-dark">{t.systems.title}</Heading>
            </div>
            <p className="text-base leading-relaxed text-dark/70 md:text-lg lg:col-span-5">{t.systems.intro}</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {t.systems.items.map((item, i) => (
              <SectionReveal key={item.title} delay={i * 0.06}>
                <article className="group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden p-7 text-white xl:min-h-[32rem]">
                  <Image
                    src={surfacePhotos[i % surfacePhotos.length]}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="-z-20 object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/65 to-night/5 transition-colors duration-500 group-hover:via-[color:var(--intl-burgundy)]/70" />
                  <span dir="ltr" className="absolute start-7 top-7 font-mono text-xs">
                    {two(i + 1)}
                  </span>
                  <Heading as="h3" size="card" dot={false} className="text-white">
                    {item.title}
                  </Heading>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">{item.body}</p>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — the assessment: a pinned heading beside a two-column checklist */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="bars" at="br" />
        <div className={container}>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Label index="02">{t.assess.label}</Label>
                <Heading className="mt-6 text-dark">{t.assess.title}</Heading>
                <p className="mt-6 max-w-md text-base leading-relaxed text-dark/70 md:text-lg">{t.assess.intro}</p>
              </div>
            </div>
            <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {t.assess.items.filter((_, i) => i !== 1).map((item, i) => (
                <li key={item.title} className="flex gap-5 border-t border-dark/15 py-8">
                  <span dir="ltr" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-medium text-white">
                    {two(i + 1)}
                  </span>
                  <div>
                    <Heading as="h3" size="card" dot={false} className="text-dark">
                      {item.title}
                    </Heading>
                    <p className="mt-3 text-[15px] leading-relaxed text-dark/70">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 — height, and its limit: two large panels on black */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="radar" at="tr" />
        <div className={container}>
          <div className="mx-auto max-w-3xl text-center">
            <p className="intl-label text-white/55">
              <span dir="ltr">03</span> · {t.height.label}
            </p>
            <Heading className="mt-6 text-white">{t.height.title}</Heading>
            <p className="mt-6 text-base leading-relaxed text-white/70 md:text-lg">{t.height.body}</p>
          </div>
          <dl className="mt-16 grid gap-5 lg:grid-cols-2">
            {t.height.bands.map((band, i) => (
              <div key={band.range} className={`p-8 md:p-12 ${i === 0 ? "intl-wine" : "border border-white/15"}`}>
                <dt className="intl-headline text-[length:clamp(2.4rem,5vw,4.75rem)] leading-none text-white">
                  <bdi>{band.range}</bdi>
                </dt>
                <dd className="mt-7 max-w-xl border-t border-white/20 pt-6 text-base leading-relaxed text-white/75 md:text-lg">{band.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 04 — climate: three large figures under a heavy rule */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="orbit" at="tr" />
        <div className={container}>
          <Label index="04">{t.climate.label}</Label>
          <Heading className="mt-6 max-w-4xl text-dark">{t.climate.title}</Heading>
          <dl className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {t.climate.items.slice(0, 2).map((item) => (
              <div key={item.value} className="border-t-4 border-primary pt-8">
                <dt className="intl-headline text-[length:clamp(2rem,3.4vw,3.4rem)] leading-tight text-dark">
                  <bdi>{item.value}</bdi>
                </dt>
                <dd className="mt-5 text-base leading-relaxed text-dark/70">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
