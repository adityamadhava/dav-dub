// The languages of the Middle East & Asia edition. `code` is what appears in
// the address (/intl/ar/...), `htmlLang` what the page declares to browsers
// and search engines, `name` the language's own name for the switcher.
export const locales = [
  { code: "en", htmlLang: "en", name: "English", english: "English", dir: "ltr", latin: true, og: "en_AE" },
  { code: "ar", htmlLang: "ar", name: "العربية", english: "Arabic", dir: "rtl", latin: false, og: "ar_AE" },
  { code: "fa", htmlLang: "fa", name: "فارسی", english: "Persian", dir: "rtl", latin: false, og: "fa_IR" },
  { code: "ur", htmlLang: "ur", name: "اردو", english: "Urdu", dir: "rtl", latin: false, og: "ur_PK" },
  { code: "hi", htmlLang: "hi", name: "हिन्दी", english: "Hindi", dir: "ltr", latin: false, og: "hi_IN" },
  { code: "bn", htmlLang: "bn", name: "বাংলা", english: "Bengali", dir: "ltr", latin: false, og: "bn_BD" },
  { code: "ml", htmlLang: "ml", name: "മലയാളം", english: "Malayalam", dir: "ltr", latin: false, og: "ml_IN" },
  { code: "ta", htmlLang: "ta", name: "தமிழ்", english: "Tamil", dir: "ltr", latin: false, og: "ta_IN" },
  { code: "zh", htmlLang: "zh-Hans", name: "简体中文", english: "Chinese (Simplified)", dir: "ltr", latin: false, og: "zh_CN" },
  { code: "ja", htmlLang: "ja", name: "日本語", english: "Japanese", dir: "ltr", latin: false, og: "ja_JP" },
  { code: "ko", htmlLang: "ko", name: "한국어", english: "Korean", dir: "ltr", latin: false, og: "ko_KR" },
  { code: "id", htmlLang: "id", name: "Bahasa Indonesia", english: "Indonesian", dir: "ltr", latin: true, og: "id_ID" },
  { code: "ms", htmlLang: "ms", name: "Bahasa Melayu", english: "Malay", dir: "ltr", latin: true, og: "ms_MY" },
  { code: "th", htmlLang: "th", name: "ไทย", english: "Thai", dir: "ltr", latin: false, og: "th_TH" },
  { code: "vi", htmlLang: "vi", name: "Tiếng Việt", english: "Vietnamese", dir: "ltr", latin: true, og: "vi_VN" },
  { code: "tl", htmlLang: "fil", name: "Filipino", english: "Filipino", dir: "ltr", latin: true, og: "fil_PH" },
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
    if (base === "fil") return "tl";
    if (isLocale(base)) return base;
  }
  return defaultLocale;
}
