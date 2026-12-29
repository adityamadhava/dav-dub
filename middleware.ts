import { NextResponse, type NextRequest } from "next/server";
import { isLocale, negotiateLocale } from "@/lib/intl/locales";

// Every page's address carries a language (/ar/contact). One without a
// language we have (/, /contact, /xx/...) is sent to the same page in the
// visitor's browser language, or English.
export function middleware(request: NextRequest) {
  const [first, ...rest] = request.nextUrl.pathname.split("/").filter(Boolean);
  if (isLocale(first)) return NextResponse.next();

  const lang = negotiateLocale(request.headers.get("accept-language"));
  // An unknown two/three-letter first segment is a language we don't have; drop it.
  const page = first && !/^[a-z]{2,3}(-[a-z]+)?$/i.test(first) ? [first, ...rest] : rest;
  const url = request.nextUrl.clone();
  url.pathname = `/${[lang, ...page].join("/")}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Pages only: not the API, the admin page, Next's own files, or anything with a file extension.
  matcher: ["/((?!api|admin|_next|.*\\..*).*)"],
};
