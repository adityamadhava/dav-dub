import type { MetadataRoute } from "next";
import { intlPages, intlUrl } from "@/lib/intl/config";
import { defaultLocale, locales } from "@/lib/intl/locales";
import { intlSolutions } from "@/lib/intl/pages";

// Every page in every language, each listing its other-language versions.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages = [...intlPages, ...intlSolutions.map((solution) => `/solutions/${solution.slug}`)];

  return pages.flatMap((page) => {
    const languages = Object.fromEntries(locales.map((locale) => [locale.htmlLang, intlUrl(locale.code, page)]));
    return locales.map((locale) => ({
      url: intlUrl(locale.code, page),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page === "" ? (locale.code === defaultLocale ? 1 : 0.9) : 0.7,
      alternates: { languages },
    }));
  });
}
