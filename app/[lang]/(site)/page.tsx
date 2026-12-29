import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SectionReveal from "@/components/SectionReveal";
import CountUp from "@/components/intl/CountUp";
import Decor from "@/components/intl/Decor";
import { Arrow, ButtonLink, ClosingBand, container, Faq, Heading, sectionPadding } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { getDictionary } from "@/lib/intl/dictionary";
import { localeInfo, type Locale } from "@/lib/intl/locales";
import { intlMetadata } from "@/lib/intl/seo";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  return intlMetadata({ lang, page: "", title: dict.meta.homeTitle, description: dict.meta.homeDescription, absoluteTitle: true });
}

// The "why" rows: the photograph each opens onto, and the page it leads to.
const rows = [
  { image: "/images/residential-towers.jpg", page: "/buildings" },
  { image: "/images/hotel-facade.jpg", page: "/technology" },
  { image: "/images/glass-highrise.jpg", page: "/buildings" },
  { image: "/images/ground-water-system.jpg", page: "/buildings" },
];

const two = (n: number) => String(n).padStart(2, "0");

// One photograph per part of the system, in the order of `home.tech.items`.
const techPhotos = ["/images/drone-cleaning-platform.jpg", "/images/hero-drone-facade.jpg", "/images/ground-water-system.jpg", "/images/residential-towers.jpg"];

/** The picture's water, carried on behind what follows it; it fades in at the top so the join is soft. */
function Water({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_5rem)] ${className}`}>
      <Image src="/images/dubai-water.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#06224a]/25 to-[#041632]/70" />
    </div>
  );
}

export default async function IntlHome({ params }: Props) {
  const { lang } = await params;
  const dict = await getDictionary(lang);
  const t = dict.home;

  // The opening statement, in pieces a few words long, so it can light up as
  // it scrolls into view (languages without spaces are split into words too).
  const pieces = [...new Intl.Segmenter(localeInfo(lang).htmlLang, { granularity: "word" }).segment(t.lede)].map((part) => part.segment);

  return (
    <>
      {/* opening: the skyline filling the screen, the headline in its sky,
          and its water carrying on under the words and figures below */}
      <section className="relative overflow-hidden bg-[#0a2a55] text-white">
        <div className="relative isolate aspect-square w-full overflow-hidden lg:aspect-auto lg:h-[calc(100svh-4.5rem)] lg:min-h-[36rem]">
          <Image src="/images/dubai-hero-square.webp" alt={t.skylineAlt} fill priority quality={90} sizes="100vw" className="-z-10 object-cover lg:hidden" />
          <Image
            src="/images/dubai-hero-wide.webp"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="intl-kenburns -z-10 hidden object-cover object-[50%_60%] lg:block"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 hidden h-2/5 bg-gradient-to-b from-[#0b2f6b]/45 to-transparent lg:block" />
        </div>

        <div className="relative isolate -mt-16 pt-16 lg:static lg:mt-0 lg:pt-0">
          <Water className="lg:hidden" />
          <div className="px-5 pb-4 pt-8 sm:px-8 lg:absolute lg:inset-x-0 lg:top-0 lg:px-12 lg:pt-9 lg:text-center">
            <Heading as="h1" dot={false} className="intl-rise mx-auto max-w-4xl text-[length:clamp(2.3rem,3.5vw,3.6rem)] text-white">
              {t.title}
            </Heading>
            <div className="intl-rise mt-6 flex flex-wrap items-center gap-3 [animation-delay:0.25s] lg:justify-center">
              <Link
                href={intlHref(lang, "/contact")}
                className="intl-label group inline-flex min-h-11 items-center gap-3 rounded-full bg-primary px-6 py-2.5 text-white transition-colors hover:bg-primary-light"
              >
                {t.primaryCta}
                <Arrow />
              </Link>
              <Link
                href={intlHref(lang, "/technology")}
                className="intl-label inline-flex min-h-11 items-center rounded-full border border-white/60 px-6 py-2.5 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary"
              >
                {t.tech.cta}
              </Link>
            </div>
          </div>

          <div className="lg:relative lg:isolate lg:-mt-28 lg:pt-24">
            <Water className="hidden lg:block" />
            <div className={container}>
              <dl className="grid grid-cols-2 gap-3 pb-10 pt-2 sm:gap-4 lg:grid-cols-4 lg:pb-14">
                {t.facts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className="intl-rise relative overflow-hidden rounded-2xl border border-white/25 bg-[#06224a]/45 p-5 shadow-[0_20px_50px_-25px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-7"
                    style={{ animationDelay: `${0.35 + i * 0.12}s` }}
                  >
                    <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-light via-primary to-transparent" />
                    <dd className="intl-headline text-[length:clamp(2.6rem,4.6vw,4.5rem)] leading-none text-white">
                      <bdi>
                        <CountUp value={fact.value} />
                      </bdi>
                    </dd>
                    <dt className="mt-4 max-w-[16rem] text-sm leading-snug text-white/85 md:text-base">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* the name set large in burgundy serif, then the statement that lights up */}
      <section className="overflow-hidden bg-canvas pt-16 md:pt-24">
        <Decor kind="diamonds" at="tl" />
        <div aria-hidden="true" dir="ltr" className="select-none px-5 text-center">
          <p className="intl-wordmark" data-reveal>
            One <em>Glyde</em>
          </p>
          <div className="mx-auto mt-8 flex max-w-md items-center gap-5 md:mt-10">
            <span className="h-px flex-1 bg-primary/35" />
            <span className="h-2.5 w-2.5 rotate-45 bg-primary" />
            <span className="h-px flex-1 bg-primary/35" />
          </div>
        </div>
        <div className={`${container} pb-24 pt-14 md:pb-36 md:pt-20`}>
          <p className="intl-reveal intl-headline mx-auto max-w-5xl text-center text-[length:clamp(1.6rem,3.3vw,3.25rem)] text-dark">
            {pieces.map((piece, i) => (
              <span key={i}>{piece}</span>
            ))}
          </p>
        </div>
      </section>

      {/* 01 — why: large rows on burgundy, each opening onto a photograph */}
      <section className={`intl-wine text-white ${sectionPadding}`}>
        <Decor kind="brackets" at="tr" />
        <div className={container}>
          <div className="grid gap-6 lg:grid-cols-12">
            <p className="intl-label text-[color:var(--intl-gold)] lg:col-span-3">{t.why.label}</p>
            <Heading className="max-w-xl text-white lg:col-span-6" dot={false}>
              {t.why.title}
            </Heading>
          </div>

          <ul className="mt-16 border-b border-white/15">
            {t.why.items.map((item, i) => (
              <li key={item.title}>
                <Link
                  href={intlHref(lang, rows[i].page)}
                  className="group relative isolate grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 overflow-hidden lg:gap-x-10 border-t border-white/15 px-2 transition-colors duration-500 hover:bg-night/45 focus-visible:bg-night/45 py-9 md:px-6 md:py-12 lg:grid-cols-12"
                >
                  <Image
                    src={rows[i].image}
                    alt=""
                    fill
                    sizes="100vw"
                    className="-z-10 object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-35 group-focus-visible:opacity-35"
                  />
                  <p className="order-3 col-span-2 flex gap-4 text-sm leading-relaxed opacity-70 transition-opacity group-hover:opacity-90 lg:order-none lg:col-span-4">
                    <span dir="ltr" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[10px]">
                      {i + 1}
                    </span>
                    {item.body}
                  </p>
                  <h3 className="intl-headline text-[length:clamp(2.1rem,6.5vw,6.5rem)] underline decoration-transparent decoration-2 underline-offset-[0.18em] transition-colors group-hover:decoration-current lg:col-span-6">
                    {item.title}
                  </h3>
                  <span aria-hidden="true" className="text-4xl font-light text-white/50 transition-all duration-500 group-hover:translate-x-2 group-hover:text-white lg:col-span-2 lg:text-end lg:text-7xl rtl:-scale-x-100 rtl:group-hover:-translate-x-2">
                    &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">{t.why.intro}</p>
        </div>
      </section>

      {/* 02 — how a job runs: the heading stays put while the steps scroll */}
      <section className={`bg-canvas ${sectionPadding}`}>
        <Decor kind="bars" at="br" />
        <div className={container}>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <p className="intl-label text-primary">{t.process.label}</p>
                <Heading className="mt-6 text-dark">{t.process.title}</Heading>
                <div className="mt-8">
                  <ButtonLink href={intlHref(lang, "/contact")}>{t.primaryCta}</ButtonLink>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <p className="max-w-2xl text-lg leading-relaxed text-dark/60">{t.process.intro}</p>
              <ol className="mt-10">
                {t.process.steps.map((step, i) => (
                  <li key={step.title} className="grid gap-x-8 gap-y-2 border-t border-dark/15 py-9 sm:grid-cols-[3.5rem_1fr]">
                    <span dir="ltr" className="font-mono text-sm text-primary">
                      {two(i + 1)}
                    </span>
                    <p className="text-[length:clamp(1.25rem,2vw,1.75rem)] leading-snug text-dark/45">
                      <strong className="font-medium text-dark">{step.title}.</strong> {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — buildings: two photographs set against the text */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="radar" at="tr" />
        <div className={container}>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <SectionReveal className="lg:col-span-3">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src="/images/hero-drone-facade.jpg" alt={t.imageAlt} fill sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
              </div>
              <p className="mt-3 text-sm text-dark/55">{t.imageCaption}</p>
            </SectionReveal>
            <div className="lg:col-span-8 lg:col-start-5">
              <SectionReveal delay={0.1}>
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image src="/images/glass-highrise.jpg" alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
                </div>
              </SectionReveal>
              <div className="mt-12 grid gap-8 md:grid-cols-12">
                <div className="md:col-span-5">
                  <p className="intl-label text-primary">{t.buildings.label}</p>
                  <Heading className="mt-6 text-dark">{t.buildings.title}</Heading>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <p className="text-base leading-relaxed text-dark/70 md:text-lg">{t.buildings.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-2.5">
                    {dict.buildings.systems.items.map((system) => (
                      <li key={system.title} className="rounded-full border border-dark/20 px-4 py-2 text-sm text-dark/75">
                        {system.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <ButtonLink href={intlHref(lang, "/buildings")}>{t.buildings.cta}</ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — the technology: on black, four parts of the system, each with its photograph */}
      <section className={`bg-night text-white ${sectionPadding}`}>
        <Decor kind="orbit" at="tr" />
        <div className={container}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="intl-label text-[color:var(--intl-gold)]">{t.tech.label}</p>
              <Heading className="mt-6 text-white">{t.tech.title}</Heading>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-base leading-relaxed text-white/70 md:text-lg">{t.tech.body}</p>
              <div className="mt-7">
                <ButtonLink href={intlHref(lang, "/technology")} variant="light">
                  {t.tech.cta}
                </ButtonLink>
              </div>
            </div>
          </div>

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {t.tech.items.map((item, i) => (
              <li key={item.title} className={`group flex flex-col border-t-2 border-primary-light bg-white/[0.04] ${i % 2 ? "lg:mt-12" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={techPhotos[i]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/70 to-transparent" />
                  <span dir="ltr" className="intl-headline absolute bottom-3 start-5 text-4xl text-white">
                    {two(i + 1)}
                  </span>
                </div>
                <div className="flex-1 p-6">
                  <h3 className="intl-headline text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 — questions: a centred heading over large question cards */}
      <section className={`bg-studio ${sectionPadding}`}>
        <Decor kind="path" at="br" />
        <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
          <div className="text-center">
            <p className="intl-label text-primary">{t.faq.label}</p>
            <Heading className="mt-6 text-dark">{t.faq.title}</Heading>
          </div>
          <div className="mt-14">
            <Faq items={t.faq.items.filter((_, i) => i !== 0 && i !== 4)} />
          </div>
          <div className="intl-wine mt-4 flex flex-col gap-6 p-7 text-white sm:flex-row sm:items-center sm:justify-between md:p-10">
            <p className="intl-headline max-w-xl text-2xl md:text-3xl">{dict.cta.title}</p>
            <ButtonLink href={intlHref(lang, "/contact")} variant="light">
              {t.primaryCta}
            </ButtonLink>
          </div>
        </div>
      </section>

      <ClosingBand {...dict.cta} href={intlHref(lang, "/contact")} />
    </>
  );
}
