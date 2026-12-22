import type { ReactNode } from "react";
import Icon, { type IconName } from "../ui/Icon";

// The building blocks shared by the site's forms (site survey, contact):
// filled inputs with a soft focus ring, sentence-case labels, numbered
// steps, and picture cards for single choices.

export const inputClass = (invalid?: boolean) =>
  `h-14 w-full border bg-studio px-4 text-base text-dark placeholder:text-dark/35 transition focus:bg-canvas focus:outline-none focus:ring-4 ${
    invalid
      ? "border-red-500 focus:border-red-500 focus:ring-red-500/10"
      : "border-transparent hover:border-dark/15 focus:border-primary focus:ring-primary/10"
  }`;

export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-red-600">
      <Icon name="cross" className="h-3.5 w-3.5" strokeWidth={2.5} />
      {children}
    </p>
  );
}

export function Field({
  id,
  label,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-medium text-dark">
        {label}
        {hint ? <span className="text-xs font-normal text-dark/45">{hint}</span> : null}
      </label>
      {children}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

/** A numbered group of fields; the number turns into a tick once it's complete. */
export function Step({
  number,
  title,
  description,
  done,
  children,
}: {
  number: number;
  title: string;
  description: string;
  done: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0 border-t border-dark/10 pt-8 first:border-t-0 first:pt-0">
      <legend className="sr-only">{title}</legend>
      <div className="mb-7 flex items-start gap-4">
        <span
          aria-hidden="true"
          className={`flex h-10 w-10 shrink-0 items-center justify-center font-mono text-sm font-semibold transition-colors duration-300 ${
            done ? "bg-primary text-white" : "border border-dark/15 text-dark/60"
          }`}
        >
          {done ? <Icon name="check" className="h-5 w-5" strokeWidth={2.5} /> : String(number).padStart(2, "0")}
        </span>
        <div>
          <p className="font-headline text-xl font-semibold uppercase tracking-[-0.02em] text-dark md:text-2xl">{title}</p>
          <p className="mt-1 text-sm text-dark/60">{description}</p>
        </div>
      </div>
      {children}
    </fieldset>
  );
}

/** Progress along the top of a form card: a label, a count and a segmented bar. */
export function FormProgress({ label, steps }: { label: string; steps: boolean[] }) {
  const completed = steps.filter(Boolean).length;
  return (
    <div className="border-b border-dark/10 px-6 py-5 sm:px-10">
      <div className="flex items-center justify-between gap-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] sm:text-xs">
        <span className="text-dark/60">{label}</span>
        <span className="text-primary" aria-live="polite">
          {completed} of {steps.length} steps done
        </span>
      </div>
      <div className="mt-3 grid gap-1.5" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }} aria-hidden="true">
        {steps.map((done, i) => (
          <span key={i} className={`h-1 transition-colors duration-500 ${done ? "bg-primary" : "bg-dark/10"}`} />
        ))}
      </div>
    </div>
  );
}

/**
 * One-of-several choice as picture cards (real radio inputs underneath, so
 * it works with the keyboard and screen readers). The first card carries
 * `id` so an error can move focus to the group.
 */
export function ChoiceCards<T extends string>({
  id,
  name,
  label,
  options,
  value,
  onChange,
  error,
}: {
  id: string;
  name: string;
  label: string;
  options: { value: T; label: string; icon: IconName }[];
  value: string;
  onChange: (value: T) => void;
  error?: string;
}) {
  return (
    <div>
      <p id={`${id}-label`} className="mb-3 text-sm font-medium text-dark">
        {label}
      </p>
      <div
        role="radiogroup"
        aria-labelledby={`${id}-label`}
        aria-describedby={error ? `${id}-error` : undefined}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {options.map((option, i) => (
          <label key={option.value} className="relative cursor-pointer">
            <input
              id={i === 0 ? id : undefined}
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              className={`flex h-full flex-col items-start gap-5 border p-4 transition peer-checked:border-primary peer-checked:bg-primary/5 peer-focus-visible:ring-4 peer-focus-visible:ring-primary/20 ${
                error ? "border-red-500" : "border-dark/12 hover:border-dark/30"
              }`}
            >
              <Icon name={option.icon} className="h-6 w-6 text-primary" />
              <span className="text-sm font-medium text-dark">{option.label}</span>
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

/** The bar along the bottom of a form card: a reassurance note and the submit button. */
export function FormFooter({ note, submitting, label }: { note: string; submitting: boolean; label: string }) {
  return (
    <div className="flex flex-col gap-4 border-t border-dark/10 bg-studio/60 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
      <p className="flex items-center gap-2 text-sm text-dark/60">
        <Icon name="shield" className="h-4 w-4 shrink-0 text-primary" />
        {note}
      </p>
      <button
        type="submit"
        disabled={submitting}
        className="group inline-flex h-14 items-center justify-center gap-3 bg-primary px-8 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-dark disabled:cursor-wait disabled:opacity-70"
      >
        {submitting ? "Sending…" : label}
        <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
          &rarr;
        </span>
      </button>
    </div>
  );
}

/** What a form turns into once it's sent. */
export function FormSuccess({
  title,
  message,
  summary,
  again,
  onAgain,
}: {
  title: string;
  message: string;
  summary: [string, string][];
  again: string;
  onAgain: () => void;
}) {
  return (
    <div role="status" className="border border-dark/10 bg-panel p-8 sm:p-12">
      <span className="flex h-14 w-14 items-center justify-center bg-primary text-white">
        <Icon name="check" className="h-7 w-7" strokeWidth={2.5} />
      </span>
      <p className="font-headline mt-8 text-3xl font-semibold uppercase leading-none tracking-[-0.03em] text-dark md:text-4xl">
        {title}
        <span className="text-primary">.</span>
      </p>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-dark/70">{message}</p>
      <dl
        className="mt-8 grid gap-px border border-dark/10 bg-dark/10"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(10rem, 1fr))` }}
      >
        {summary.map(([label, value]) => (
          <div key={label} className="bg-panel p-5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-dark/50">{label}</dt>
            <dd className="mt-2 text-base font-medium text-dark">{value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        onClick={onAgain}
        className="mt-8 font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary underline-offset-8 hover:underline"
      >
        {again} &rarr;
      </button>
    </div>
  );
}

/** Building types with their card icons. */
export const buildingTypeIcons: Record<string, IconName> = {
  Residential: "home",
  Commercial: "highrise",
  "Mixed-use": "layers",
  Other: "more",
};
