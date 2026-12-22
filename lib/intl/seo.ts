import type { Metadata } from "next";
import { isPreviewDeployment } from "../site";
import { intlHref, intlUrl } from "./config";
import { defaultLocale, localeInfo, locales, type Locale } from "./locales";

/**
 * Metadata for one of the edition's pages in one language: its own address
 * as canonical, and every other language's version as an alternate, so
 * search engines show each reader the page in their language.
 */
export function intlMetadata({
  lang,
  page,
  title,
  description,
  absoluteTitle = false,
  image = { url: "/images/hero-drone-facade.jpg", width: 1280, height: 720, alt: "A One Glyde drone cleaning the glass façade of a high-rise" },
}: {
  lang: Locale;
  page: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
}): Metadata {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [locale.htmlLang, intlHref(locale.code, page)]),
  );
  languages["x-default"] = intlHref(defaultLocale, page);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: intlHref(lang, page), languages },
    openGraph: {
      title,
      description,
      url: intlUrl(lang, page),
      type: "website",
      locale: localeInfo(lang).og,
      siteName: "One Glyde",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
    robots: isPreviewDeployment() ? { index: false, follow: false } : { index: true, follow: true },
  };
}
