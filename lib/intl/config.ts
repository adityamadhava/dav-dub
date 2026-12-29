import { absoluteUrl } from "../site";
import type { Locale } from "./locales";

// Every page's address starts with its language: /en, /ar/contact, ...
// (middleware.ts sends an address without one to the visitor's language).

export const intlPages = [
  "",
  "/buildings",
  "/contact",
  "/technology",
  "/solutions",
  "/drone-sales",
  "/drone-sales/enquiry",
  "/applications",
  "/about",
  "/about/safety",
  "/how-it-works",
  "/faq",
] as const;
export type IntlPage = (typeof intlPages)[number];

/** Link to one of the edition's pages in a language: intlHref("ar", "/contact"). */
export const intlHref = (lang: Locale, page: string = "") => `/${lang}${page}`;

export const intlUrl = (lang: Locale, page: string = "") => absoluteUrl(intlHref(lang, page));
