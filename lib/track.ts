/** Tells Google Tag Manager that a form was sent, so a tag can count it as a lead. */
export function trackLead(form: "survey" | "sales" | "service" | "quote") {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "generate_lead", form });
}
