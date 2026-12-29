import type { Locale } from "./locales";
import { localeInfo } from "./locales";

// One Glyde's contact details and the countries it answers, the same in every language.

/** One Glyde's phone, with its country code. */
export const intlPhone = { display: "+971 58 548 7299", href: "tel:+971585487299" };

/**
 * One Glyde's social channels, in the order shown. WhatsApp opens a chat with
 * the phone number above; the others are shown as icons and become links once
 * their page addresses are filled in here.
 */
export const intlSocial = {
  WhatsApp: "https://wa.me/971585487299",
  Facebook: "",
  Instagram: "",
  LinkedIn: "",
  YouTube: "",
};

/** The edition's own address for enquiries. */
export const intlEmail = "oneglyde.drones@gmail.com";

/** A country's name in the page's language: countryName("AE", "ar"). */
export function countryName(code: string, lang: Locale): string {
  try {
    return new Intl.DisplayNames([localeInfo(lang).htmlLang], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
}

export const marketGroups = [
  { id: "gulf", countries: ["SA", "QA", "OM", "BH", "KW"] },
  { id: "southAsia", countries: ["IN"] },
  { id: "southeastAsia", countries: ["SG", "MY", "TH", "ID", "PH", "VN"] },
  { id: "eastAsia", countries: ["CN", "HK", "JP", "KR"] },
] as const;

/** The name the edition trades under. */
export const intlBrand = "One Glyde";
