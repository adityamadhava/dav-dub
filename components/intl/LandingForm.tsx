"use client";

import { type FormEvent, useEffect, useState } from "react";
import { landingPage } from "@/lib/intl/pages";
import { useParams, useRouter } from "next/navigation";
import { intlHref } from "@/lib/intl/config";
import type { Locale } from "@/lib/intl/locales";
import { trackLead } from "@/lib/track";
import { isValidEmail, isValidPhone } from "@/lib/validation";

const keys = ["fullName", "phone", "email", "company", "location", "height", "message"] as const;
type Key = (typeof keys)[number];
type Fields = Record<Key, string>;
const empty = Object.fromEntries(keys.map((key) => [key, ""])) as Fields;
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];

/**
 * The short quote form on the ads landing page. It also keeps the campaign
 * the visitor arrived from (the utm_ values in the address) with the lead.
 */
export default function LandingForm({ language }: { language: string }) {
  const t = landingPage.form;
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<Key | "form", string>>>({});
  const [campaign, setCampaign] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const router = useRouter();
  const { lang } = useParams<{ lang: Locale }>();

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setCampaign(
      campaignKeys
        .filter((key) => query.get(key))
        .map((key) => `${key}=${query.get(key)}`)
        .join(", "),
    );
  }, []);

  const set = (key: Key, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found: Partial<Record<Key, string>> = {};
    for (const key of ["fullName", "phone", "email", "company", "location", "height"] as const) if (!fields[key].trim()) found[key] = t.required;
    if (fields.email.trim() && !isValidEmail(fields.email)) found.email = t.badEmail;
    if (fields.phone.trim() && !isValidPhone(fields.phone)) found.phone = t.badPhone;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`quote-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "quote",
          fullName: fields.fullName,
          companyName: fields.company,
          email: fields.email,
          phone: fields.phone,
          location: fields.location,
          buildingHeight: fields.height,
          message: [fields.message.trim(), `Page language: ${language}.`].filter(Boolean).join("\n\n"),
          campaign,
        }),
      });
      if (!res.ok) {
        setErrors({ form: t.failed });
        return;
      }
      trackLead("quote");
      setSent(true);
      setFields(empty);
      // one page for every form, so a visit to it is a lead
      router.push(intlHref(lang, "/thank-you"));
    } catch {
      setErrors({ form: t.failed });
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="py-10 text-center">
        <p className="intl-headline text-3xl text-dark">{t.sentTitle}</p>
        <p className="mt-3 text-base leading-relaxed text-dark/70">{t.sentBody}</p>
      </div>
    );
  }

  const label = "mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-dark/70";
  const input = (bad?: boolean) =>
    `h-12 w-full rounded-xl border bg-[#faf7f4] px-4 text-[15px] text-dark outline-none transition placeholder:text-dark/35 focus:bg-white focus:ring-4 ${
      bad ? "border-red-500 focus:ring-red-500/10" : "border-dark/10 focus:border-[#7b1830] focus:ring-[#7b1830]/10"
    }`;

  const text = (key: Key, name: string, required: boolean, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`quote-${key}`} className={label}>
        {name} {required ? <span className="text-[#b3263f]">*</span> : null}
      </label>
      <input
        id={`quote-${key}`}
        value={fields[key]}
        onChange={(e) => set(key, e.target.value)}
        className={input(!!errors[key])}
        aria-invalid={!!errors[key]}
        aria-required={required}
        aria-describedby={errors[key] ? `quote-${key}-error` : undefined}
        {...props}
      />
      {errors[key] ? (
        <p id={`quote-${key}-error`} className="mt-1.5 text-xs text-red-600">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        {text("fullName", t.fullName, true, { autoComplete: "name" })}
        {text("company", t.company, true, { autoComplete: "organization" })}
        {text("phone", t.phone, true, { type: "tel", autoComplete: "tel", inputMode: "tel", dir: "ltr", placeholder: t.phonePlaceholder })}
        {text("email", t.email, true, { type: "email", autoComplete: "email", inputMode: "email", dir: "ltr", placeholder: "you@example.com" })}
        {text("location", t.location, true)}
        {text("height", t.height, true)}
      </div>
      <div className="mt-4">
        <label htmlFor="quote-message" className={label}>
          {t.message}
        </label>
        <textarea id="quote-message" rows={3} value={fields.message} onChange={(e) => set("message", e.target.value)} placeholder={t.messagePlaceholder} className={`${input()} !h-auto py-3`} />
      </div>
      {errors.form ? (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {errors.form}
        </p>
      ) : null}
      <button type="submit" disabled={submitting} className="mt-5 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#7b1830] px-8 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_30px_-12px_rgba(123,24,48,0.8)] transition-colors hover:bg-[#55101f] disabled:opacity-60">
        {submitting ? t.sending : t.submit}
        <span aria-hidden="true" className="rtl:-scale-x-100">
          &rarr;
        </span>
      </button>
      <p className="mt-3 text-center text-xs text-dark/50">{t.note}</p>
    </form>
  );
}
