"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Field, inputClass } from "../forms/FormParts";
import { salesPage } from "@/lib/intl/pages";
import { useParams, useRouter } from "next/navigation";
import { intlHref } from "@/lib/intl/config";
import type { Locale } from "@/lib/intl/locales";
import { trackLead } from "@/lib/track";
import { isValidEmail, isValidPhone } from "@/lib/validation";

type Intent = "sales" | "service";
const keys = ["fullName", "company", "email", "phone", "country", "detail", "message"] as const;
type Key = (typeof keys)[number];
type Fields = Record<Key, string>;
const empty = Object.fromEntries(keys.map((key) => [key, ""])) as Fields;

/**
 * The enquiry form for buying or servicing a drone. It is separate from the
 * site-survey form because a buyer has no building to describe; the one
 * question in the middle changes with what they chose at the top.
 */
export default function SalesEnquiryForm({ language }: { language: string }) {
  const t = salesPage.form;
  const [intent, setIntent] = useState<Intent>("sales");
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<Key | "form", string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const router = useRouter();
  const { lang } = useParams<{ lang: Locale }>();

  // The cards on the sales page link here as ?intent=sales / ?intent=service.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("intent") === "service") setIntent("service");
  }, []);

  const set = (key: Key, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found: Partial<Record<Key, string>> = {};
    for (const key of ["fullName", "company", "email", "phone", "country", "detail"] as const) if (!fields[key].trim()) found[key] = t.required;
    if (fields.email.trim() && !isValidEmail(fields.email)) found.email = t.badEmail;
    if (fields.phone.trim() && !isValidPhone(fields.phone)) found.phone = t.badPhone;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`sales-${first}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: intent,
          fullName: fields.fullName,
          companyName: fields.company,
          email: fields.email,
          phone: fields.phone,
          location: fields.country,
          message: [
            intent === "sales" ? `Wants to buy a drone. Work: ${fields.detail.trim()}` : `Wants a drone serviced. Needs: ${fields.detail.trim()}`,
            fields.message.trim(),
            `Page language: ${language}.`,
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });
      if (!res.ok) {
        setErrors({ form: t.failed });
        return;
      }
      trackLead(intent);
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
      <div role="status" className="p-8 sm:p-10">
        <p className="intl-headline text-2xl md:text-3xl">{t.sentTitle}</p>
        <p className="mt-3 max-w-lg text-base leading-relaxed">{t.sentBody}</p>
        <button type="button" onClick={() => setSent(false)} className="intl-label mt-8 border-b border-white/60 pb-1 text-white">
          {t.again}
        </button>
      </div>
    );
  }

  const text = (key: Key, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={`sales-${key}`} label={label} error={errors[key]} hint={hint}>
      <input
        id={`sales-${key}`}
        value={fields[key]}
        onChange={(e) => set(key, e.target.value)}
        className={inputClass(!!errors[key])}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `sales-${key}-error` : undefined}
        {...props}
      />
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate>
      <div role="radiogroup" aria-label={salesPage.formLabel} className="grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-1.5">
        {(["sales", "service"] as const).map((id) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={intent === id}
            onClick={() => setIntent(id)}
            className={`min-h-12 rounded-lg px-4 text-sm font-medium transition-colors ${intent === id ? "bg-[#7b1830] !text-white" : "text-white/70 hover:bg-white/[0.06]"}`}
          >
            {id === "sales" ? t.buy : t.service}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {text("fullName", t.fullName, { autoComplete: "name" })}
        {text("company", t.company, { autoComplete: "organization" })}
        {text("email", t.email, { type: "email", autoComplete: "email", inputMode: "email", dir: "ltr" })}
        {text("phone", t.phone, { type: "tel", autoComplete: "tel", inputMode: "tel", dir: "ltr", placeholder: "+971 50 123 4567" }, t.phoneHint)}
        {text("country", t.country, { autoComplete: "country-name" })}
        {text("detail", intent === "sales" ? t.work : t.fault, { placeholder: intent === "sales" ? t.workPlaceholder : t.faultPlaceholder })}
      </div>

      <div className="mt-5">
        <Field id="sales-message" label={t.message} hint={t.optional}>
          <textarea id="sales-message" rows={4} value={fields.message} onChange={(e) => set("message", e.target.value)} className={`${inputClass()} h-auto py-3`} />
        </Field>
      </div>

      {errors.form ? (
        <p role="alert" className="mt-5 rounded-lg px-4 py-3 text-sm">
          {errors.form}
        </p>
      ) : null}

      <div className="mt-7 flex flex-col gap-4">
        <p className="text-sm">{t.note}</p>
        <button type="submit" disabled={submitting} className="intl-label min-h-14 px-8 transition-colors disabled:opacity-60">
          {submitting ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
