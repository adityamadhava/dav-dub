import IntlFooter from "@/components/intl/IntlFooter";
import IntlHeader from "@/components/intl/IntlHeader";
import IntlMotion from "@/components/intl/IntlMotion";
import { SocialRail } from "@/components/intl/SocialLinks";
import { getDictionary } from "@/lib/intl/dictionary";
import type { Locale } from "@/lib/intl/locales";

/** The frame of the site's own pages: header, menus, social rail and footer. */
export default async function SiteLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ lang: string }> }>) {
  const { lang } = (await params) as { lang: Locale };
  const dict = await getDictionary(lang);
  return (
    <>
      <IntlHeader lang={lang} t={dict.nav} />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <IntlMotion />
      <SocialRail />
      <IntlFooter lang={lang} dict={dict} />
    </>
  );
}
