"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { intlHref } from "@/lib/intl/config";
import { locales, localeCodes, type Locale } from "@/lib/intl/locales";

/**
 * The language menu in the header: the current language's own name, opening
 * a list of all of them. Each entry leads to the same page in that language.
 */
export default function LanguageSwitcher({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // The part of the address after the language: "/regulations", or "" at home.
  const segments = pathname.split("/").filter(Boolean);
  const at = segments.findIndex((segment) => (localeCodes as string[]).includes(segment));
  const page = at >= 0 && segments.length > at + 1 ? `/${segments.slice(at + 1).join("/")}` : "";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onClick = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const current = locales.find((locale) => locale.code === lang)!;

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${label}: ${current.name}`}
        className="og-tone flex h-11 items-center gap-2.5 border border-dark/20 px-3.5 text-sm font-medium text-dark transition-colors hover:border-primary"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[18px] w-[18px] text-primary" fill="none" stroke="currentColor" strokeWidth={1.6}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z" />
        </svg>
        <span lang={current.htmlLang}>{current.name}</span>
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`h-2.5 w-2.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M2 4l4 4 4-4" />
        </svg>
      </button>

      {open ? (
        <div className="absolute end-0 top-full z-50 mt-2 w-[min(22rem,calc(100vw-2.5rem))] border border-dark/10 bg-panel p-2 text-dark shadow-2xl">
          <p className="intl-label px-3 pb-2 pt-2 text-dark/50">{label}</p>
          <ul className="grid grid-cols-2 gap-0.5">
            {locales.map((locale) => (
              <li key={locale.code}>
                <Link
                  href={intlHref(locale.code, page)}
                  hrefLang={locale.htmlLang}
                  lang={locale.htmlLang}
                  dir={locale.dir}
                  aria-current={locale.code === lang ? "true" : undefined}
                  className={`flex min-h-11 items-center justify-between gap-2 px-3 py-2 text-[15px] transition-colors hover:bg-studio ${
                    locale.code === lang ? "font-semibold text-primary" : "text-dark"
                  }`}
                >
                  <span>{locale.name}</span>
                  {locale.code === lang ? <span aria-hidden="true" className="h-1.5 w-1.5 bg-primary" /> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
