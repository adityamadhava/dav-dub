"use client";

import { type FormEvent, useState } from "react";
import { Field, inputClass } from "../forms/FormParts";
import type { Dictionary } from "@/lib/intl/dictionary";
import { useParams, useRouter } from "next/navigation";
import { intlHref } from "@/lib/intl/config";
import type { Locale } from "@/lib/intl/locales";
import { trackLead } from "@/lib/track";
import { isValidEmail, isValidPhone } from "@/lib/validation";

interface Fields {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  country: string;
  location: string;
  buildingType: string;
  buildingHeight: string;
  message: string;
}

type Errors = Partial<Record<keyof Fields | "form", string>>;

const empty: Fields = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "",
  location: "",
  buildingType: "",
  buildingHeight: "",
  message: "",
};

// Sent to the enquiry endpoint in English whatever the page's language, so
// the team's dashboard reads the same for every enquiry.
const buildingTypeValues = ["Residential", "Commercial", "Mixed-use", "Other"] as const;

/**
 * The enquiry form. It posts to /api/enquiry with the country, and the
 * language the visitor was reading in, noted on the enquiry.
 */
export default function IntlEnquiryForm({
  t,
  language,
  countries,
}: {
  t: Dictionary["contact"]["form"];
  /** The page's language in English, for the team: "Arabic". */
  language: string;
  /** Countries in the page's language, with their English names for the team. */
  countries: { code: string; name: string; english: string }[];
}) {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const router = useRouter();
  const { lang } = useParams<{ lang: Locale }>();

  const set = (key: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Errors => {
    const next: Errors = {};
    const required: (keyof Fields)[] = ["fullName", "companyName", "email", "phone", "country", "location", "buildingType", "buildingHeight"];
    for (const key of required) if (!fields[key].trim()) next[key] = t.errors.required;
    if (fields.email.trim() && !isValidEmail(fields.email)) next.email = t.errors.email;
    if (fields.phone.trim() && !isValidPhone(fields.phone)) next.phone = t.errors.phone;
    return next;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`intl-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    setSubmitting(true);
    try {
      const country = countries.find((item) => item.code === fields.country)?.english ?? fields.country;
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fields.fullName,
          companyName: fields.companyName,
          email: fields.email,
          phone: fields.phone,
          buildingType: fields.buildingType,
          buildingHeight: fields.buildingHeight,
          location: `${fields.location.trim()}, ${country}`,
          message: [
            "Site survey request.",
            fields.message.trim(),
            `Country: ${country}. Page language: ${language}.`,
          ]
            .filter(Boolean)
            .join("\n\n"),
        }),
      });
      if (!res.ok) {
        setErrors({ form: t.errors.failed });
        return;
      }
      trackLead("survey");
      setSent(true);
      setFields(empty);
      // one page for every form, so a visit to it is a lead
      router.push(intlHref(lang, "/thank-you"));
    } catch {
      setErrors({ form: t.errors.failed });
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="border border-dark/10 bg-panel p-8 sm:p-10">
        <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center bg-primary text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="intl-headline mt-6 text-2xl text-dark md:text-3xl">{t.successTitle}</p>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-dark/70">{t.successBody}</p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="intl-label mt-8 border-b border-primary pb-1 text-primary"
        >
          {t.again}
        </button>
      </div>
    );
  }

  const text = (key: keyof Fields, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <Field id={`intl-${key}`} label={label} error={errors[key]} hint={hint}>
      <input
        id={`intl-${key}`}
        value={fields[key]}
        onChange={(e) => set(key, e.target.value)}
        className={inputClass(!!errors[key])}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `intl-${key}-error` : undefined}
        {...props}
      />
    </Field>
  );

  return (
    <form onSubmit={submit} noValidate className="border border-dark/10 bg-panel px-6 py-8 sm:px-10 sm:py-10">
      <div className="grid gap-5 sm:grid-cols-2">
        {text("fullName", t.fullName, { autoComplete: "name" })}
        {text("companyName", t.companyName, { autoComplete: "organization" })}
        {text("email", t.email, { type: "email", autoComplete: "email", inputMode: "email", dir: "ltr" })}
        {text("phone", t.phone, { type: "tel", autoComplete: "tel", inputMode: "tel", dir: "ltr", placeholder: "+971 50 123 4567" }, t.phoneHint)}

        <Field id="intl-country" label={t.country} error={errors.country}>
          <select
            id="intl-country"
            value={fields.country}
            onChange={(e) => set("country", e.target.value)}
            className={inputClass(!!errors.country)}
            aria-invalid={!!errors.country}
            aria-describedby={errors.country ? "intl-country-error" : undefined}
          >
            <option value="">{t.choose}</option>
            {countries.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
            <option value="Other">{t.otherCountry}</option>
          </select>
        </Field>
        {text("location", t.location, { autoComplete: "street-address" })}

        <Field id="intl-buildingType" label={t.buildingType} error={errors.buildingType}>
          <select
            id="intl-buildingType"
            value={fields.buildingType}
            onChange={(e) => set("buildingType", e.target.value)}
            className={inputClass(!!errors.buildingType)}
            aria-invalid={!!errors.buildingType}
            aria-describedby={errors.buildingType ? "intl-buildingType-error" : undefined}
          >
            <option value="">{t.choose}</option>
            {buildingTypeValues.map((value, i) => (
              <option key={value} value={value}>
                {t.buildingTypes[i]}
              </option>
            ))}
          </select>
        </Field>
        {text("buildingHeight", t.buildingHeight)}
      </div>

      <div className="mt-5">
        <Field id="intl-message" label={t.message} hint={t.optional}>
          <textarea
            id="intl-message"
            rows={4}
            value={fields.message}
            onChange={(e) => set("message", e.target.value)}
            className={`${inputClass()} h-auto py-3`}
          />
        </Field>
      </div>

      {errors.form ? (
        <p role="alert" className="mt-6 border border-red-500/40 bg-red-50 px-4 py-3 text-sm text-red-700">
          {errors.form}
        </p>
      ) : null}

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-sm leading-relaxed text-dark/55">{t.note}</p>
        <button
          type="submit"
          disabled={submitting}
          className="intl-label inline-flex min-h-12 shrink-0 items-center justify-center bg-primary px-7 py-3 text-white transition-colors hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? t.sending : t.submit}
        </button>
      </div>
    </form>
  );
}
