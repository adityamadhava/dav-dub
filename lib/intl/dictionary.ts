import type en from "./dictionaries/en";
import type { Locale } from "./locales";

/** Every string of the edition, in one language. English is the reference. */
export type Dictionary = typeof en;

const loaders: Record<Locale, () => Promise<{ default: Dictionary }>> = {
  en: () => import("./dictionaries/en"),
  ar: () => import("./dictionaries/ar"),
  fa: () => import("./dictionaries/fa"),
  ur: () => import("./dictionaries/ur"),
  hi: () => import("./dictionaries/hi"),
};

export const getDictionary = async (lang: Locale): Promise<Dictionary> => (await loaders[lang]()).default;
