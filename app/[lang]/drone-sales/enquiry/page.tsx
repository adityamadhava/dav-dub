import type { Metadata } from "next";
import Link from "next/link";
import Decor from "@/components/intl/Decor";
import SalesEnquiryForm from "@/components/intl/SalesEnquiryForm";
import { container, Heading, Label } from "@/components/intl/parts";
import { intlHref } from "@/lib/intl/config";
import { localeInfo, type Locale } from "@/lib/intl/locales";
import { salesPage } from "@/lib/intl/pages";
import { intlMetadata } from "@/lib/intl/seo";
import { intlEmail, intlPhone } from "@/lib/intl/regions";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return intlMetadata({ lang, page: "/drone-sales/enquiry", title: salesPage.enquiryMetaTitle, description: salesPage.enquiryMetaDescription });
}

/** The enquiry form for buying or servicing a drone, on a page of its own. */
export default async function DroneSalesEnquiry({ params }: Props) {
  const { lang } = await params;
  const t = salesPage;

  return (
    <section className="relative isolate bg-night pb-24 pt-16 text-white md:pb-32 md:pt-24">
      <Decor kind="radar" at="bl" />
      <div className={`${container} grid gap-12 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Link href={intlHref(lang, "/drone-sales")} className="intl-label inline-flex items-center gap-3 text-white/60 transition-colors hover:text-white">
            <span aria-hidden="true" className="rtl:-scale-x-100">
              &larr;
            </span>
            {t.back}
          </Link>
          <Label className="mt-10">{t.formLabel}</Label>
          <Heading as="h1" className="mt-7 text-white">
            {t.formTitle}
          </Heading>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-white/70">{t.formLede}</p>
          <p className="mt-10 border-t border-white/15 pt-6 text-sm leading-loose text-white/70">
            <a href={`mailto:${intlEmail}`} className="block hover:text-white">
              {intlEmail}
            </a>
            <a href={intlPhone.href} dir="ltr" className="block hover:text-white">
              {intlPhone.display}
            </a>
          </p>
        </div>
        <div className="intl-glassform rounded-3xl border border-white/10 bg-white/[0.04] p-2 backdrop-blur lg:col-span-7 lg:col-start-6">
          <SalesEnquiryForm language={localeInfo(lang).english} />
        </div>
      </div>
    </section>
  );
}
