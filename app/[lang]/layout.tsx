import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter, Newsreader, Noto_Naskh_Arabic, Noto_Sans_Arabic, Outfit, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import TagManager from "@/components/TagManager";
import Tracking from "@/components/Tracking";
import { getDictionary } from "@/lib/intl/dictionary";
import { isLocale, localeCodes, localeInfo } from "@/lib/intl/locales";
import { getSiteUrl, isPreviewDeployment } from "@/lib/site";
import { theme } from "@/lib/theme";
import "../globals.css";

// The site's root layout. It sits under [lang] so that each page can declare
// its own language and direction on <html> (Arabic, Persian and Urdu read
// right to left).

// Latin text in every language, including Vietnamese's stacked accents.
const inter = Inter({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-inter", display: "swap" });
// The edition's headline face: a high-contrast editorial serif.
// Used by the pages shared with the main site.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap", preload: false });
const playfair = Playfair_Display({ subsets: ["latin", "latin-ext", "vietnamese"], variable: "--font-playfair", display: "swap" });
// the name "One Glyde" set large: a softer serif, upright and italic
// loaded with its optical-size axis: at this size it needs the fine display cut, not the sturdy text cut
const newsreader = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-wordmark", display: "swap", preload: false });
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});
// Arabic, Persian and Urdu. The other scripts (Devanagari, Bengali, Malayalam,
// Tamil, Thai, Chinese, Japanese, Korean) use the reader's own system font.
const notoArabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-noto-arabic", display: "swap", preload: false });
// ...and their headlines, in a traditional naskh hand to sit with the serif.
const naskh = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["600", "700"], variable: "--font-naskh", display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#0a0607", width: "device-width", initialScale: 1 };

export const dynamicParams = false;
export const generateStaticParams = () => localeCodes.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: new URL(getSiteUrl()),
    title: { default: dict.meta.homeTitle, template: `%s | ${dict.meta.siteName}` },
    description: dict.meta.homeDescription,
    applicationName: dict.meta.siteName,
    formatDetection: { email: false, telephone: false, address: false },
    icons: { icon: "/oneglyde-mark.svg", apple: "/oneglyde-mark.svg" },
    robots: isPreviewDeployment() ? { index: false, follow: false } : { index: true, follow: true },
  };
}

export default async function IntlLayout({
  children,
  params,
}: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const info = localeInfo(lang);
  const dict = await getDictionary(lang);

  return (
    <html lang={info.htmlLang} dir={info.dir} data-theme={theme} data-latin={info.latin} data-edition="intl">
      <body className={`${inter.variable} ${playfair.variable} ${newsreader.variable} ${outfit.variable} ${plexMono.variable} ${notoArabic.variable} ${naskh.variable} font-sans`}>
        <TagManager />
        <Tracking />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[100] focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-dark focus:shadow-lg"
        >
          {dict.nav.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
