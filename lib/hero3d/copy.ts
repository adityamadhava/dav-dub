import type { Locale } from "@/lib/intl/locales";

/**
 * The hero's headline, per language: one line above the drone, set upright,
 * and one line below it, set slanted. Both in the same serif.
 */
type HeroCopy = { top: string; bottom: string; explore?: string };

const copy: Record<string, HeroCopy> = {
  en: { top: "The futuristic drone", bottom: "for tomorrow's skylines", explore: "Explore our technology" },
  ar: { top: "الدرون المستقبلي", bottom: "لآفاق مدن الغد" },
  hi: { top: "भविष्य का ड्रोन", bottom: "कल की ऊँची इमारतों के लिए" },
  ur: { top: "مستقبل کا ڈرون", bottom: "کل کی بلند عمارتوں کے لیے" },
  fa: { top: "پهپاد آینده", bottom: "برای آسمان‌خراش‌های فردا" },
};

export const heroCopy = (lang: Locale): HeroCopy => copy[lang] ?? copy.en;
