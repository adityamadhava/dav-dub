// The site's languages. `code` is what appears in
// the address (/ar/...), `htmlLang` what the page declares to browsers
// and search engines, `name` the language's own name for the switcher.
export const locales = [
  { code: "en", htmlLang: "en", name: "English", english: "English", dir: "ltr", latin: true, og: "en_AE" },
  { code: "ar", htmlLang: "ar", name: "العربية", english: "Arabic", dir: "rtl", latin: false, og: "ar_AE" },
  { code: "hi", htmlLang: "hi", name: "हिन्दी", english: "Hindi", dir: "ltr", latin: false, og: "hi_IN" },
  { code: "ur", htmlLang: "ur", name: "اردو", english: "Urdu", dir: "rtl", latin: false, og: "ur_PK" },
  { code: "fa", htmlLang: "fa", name: "فارسی", english: "Persian", dir: "rtl", latin: false, og: "fa_IR" },
] as const;

export type Locale = (typeof locales)[number]["code"];

export const localeCodes = locales.map((locale) => locale.code) as Locale[];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string | undefined): value is Locale =>
  !!value && (localeCodes as string[]).includes(value);

export const localeInfo = (code: Locale) => locales.find((locale) => locale.code === code)!;

/**
 * The best of our languages for a browser's Accept-Language header
 * ("ar-AE,ar;q=0.9,en;q=0.8"), or English when none matches.
 */
export function negotiateLocale(header: string | null | undefined): Locale {
  if (!header) return defaultLocale;
  const wanted = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((entry) => entry.tag && !Number.isNaN(entry.q))
    .sort((a, b) => b.q - a.q);

  for (const { tag } of wanted) {
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
