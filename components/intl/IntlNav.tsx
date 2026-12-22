"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

export interface Menu {
  label: string;
  href: string;
  links: { href: string; label: string; description?: string }[];
}

const pathOf = (href: string) => href.split(/[?#]/)[0];

/**
 * The header's menus. On the widest screens each opens a panel of its links
 * on hover or keyboard focus; below that, one button opens them all as a
 * list. The language menu (children) and the contact button sit at the end.
 */
export default function IntlNav({
  menus,
  label,
  openLabel,
  contact,
  children,
}: {
  menus: Menu[];
  label: string;
  openLabel: string;
  contact: { href: string; label: string };
  children: ReactNode;
}) {
  const pathname = usePathname().replace(/\/$/, "");
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Addresses may or may not carry the /intl prefix, so compare their ends.
  const here = (href: string) => {
    const path = pathOf(href).replace(/^\/intl/, "");
    const at = pathname.replace(/^\/intl/, "");
    return at === path || at.startsWith(`${path}/`);
  };
  const current = (menu: Menu) => here(menu.href) || menu.links.some((link) => pathOf(link.href) !== pathOf(menu.href) && here(link.href));

  return (
    <>
      <nav aria-label={label} className="ms-auto hidden xl:block">
        <ul className="flex items-center gap-8">
          {menus.map((menu) => (
            <li key={menu.label} className="group relative">
              <Link
                href={menu.href}
                aria-current={current(menu) ? "page" : undefined}
                className={`intl-label inline-flex min-h-11 items-center gap-2 border-b-2 transition-colors ${
                  current(menu) ? "border-primary text-primary" : "border-transparent text-dark/70 hover:text-primary group-focus-within:text-primary"
                }`}
              >
                {menu.label}
                {menu.links.length > 0 && (
                  <svg aria-hidden="true" viewBox="0 0 10 6" className="h-1.5 w-2.5 transition-transform duration-300 group-hover:rotate-180">
                    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                )}
              </Link>
              {menu.links.length > 0 && (
                <div className="invisible absolute start-0 top-full z-50 w-[22rem] translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <ul className="border border-dark/10 border-t-2 border-t-primary bg-white p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.35)]">
                    {menu.links.map((link) => (
                      <li key={link.href + link.label}>
                        <Link href={link.href} className="group/item block px-4 py-3 transition-colors hover:bg-studio">
                          <span className="block text-[15px] font-medium text-dark group-hover/item:text-primary">{link.label}</span>
                          {link.description && <span className="mt-1 block text-[13px] leading-snug text-dark/55">{link.description}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="ms-auto flex items-center gap-3 xl:ms-0">
        {children}
        <Link href={contact.href} className="intl-label group hidden min-h-11 items-center gap-3 bg-primary px-5 py-2 text-white transition-colors hover:bg-primary-light sm:inline-flex">
          {contact.label}
          <span aria-hidden="true" className="rtl:-scale-x-100">
            &rarr;
          </span>
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="intl-menu"
          aria-label={openLabel}
          onClick={() => setOpen((value) => !value)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 border border-dark/20 xl:hidden"
        >
          <span className={`h-px w-5 bg-dark transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`h-px w-5 bg-dark transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav id="intl-menu" aria-label={label} className="absolute inset-x-0 top-full z-50 h-[calc(100dvh-100%)] overflow-y-auto border-t border-dark/10 bg-white px-5 pb-16 pt-2 sm:px-8 xl:hidden">
          <ul>
            {menus.map((menu) => (
              <li key={menu.label} className="border-b border-dark/10">
                {menu.links.length > 0 ? (
                  <details className="group">
                    <summary className="intl-headline flex cursor-pointer list-none items-center justify-between py-5 text-2xl marker:content-none [&::-webkit-details-marker]:hidden">
                      {menu.label}
                      <span aria-hidden="true" className="text-xl font-light text-primary transition-transform duration-300 group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <ul className="pb-5">
                      <li>
                        <Link href={menu.href} className="intl-label block py-3 text-primary">
                          {menu.label} &rarr;
                        </Link>
                      </li>
                      {menu.links.map((link) => (
                        <li key={link.href + link.label}>
                          <Link href={link.href} className="block py-2.5 text-base text-dark/75">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={menu.href} className="intl-headline block py-5 text-2xl">
                    {menu.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <Link href={contact.href} className="intl-label mt-8 flex min-h-12 items-center justify-center bg-primary px-6 text-white">
            {contact.label}
          </Link>
        </nav>
      )}
    </>
  );
}
