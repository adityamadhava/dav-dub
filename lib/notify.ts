// Where a site-survey request goes. Sending uses a provider's HTTPS API, so
// there is nothing extra to install: set RESEND_API_KEY or SENDGRID_API_KEY
// and ENQUIRY_NOTIFY_FROM (an address on a domain verified with that
// provider). ENQUIRY_WEBHOOK_URL, if set, receives the same enquiry as JSON.

const to = process.env.ENQUIRY_NOTIFY_TO || "oneglyde.drones@gmail.com";
const from = process.env.ENQUIRY_NOTIFY_FROM || "";

export interface Enquiry {
  /** A site survey, a drone to buy or service, or a quote asked for on the ads landing page. */
  kind: "survey" | "sales" | "service" | "quote";
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  buildingType: string | null;
  buildingHeight: string | null;
  location: string | null;
  message: string | null;
  /** Where an ad click came from (utm_source and the like), when the address carried it. */
  campaign: string | null;
}

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const subjects = { survey: "Site survey request", sales: "Drone purchase enquiry", service: "Drone service request", quote: "Quote request (landing page)" };

const subjectOf = (enquiry: Enquiry) => `${subjects[enquiry.kind]} — ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}`;

/** Emails the enquiry; false (and a log line) when it could not be sent. */
export async function emailEnquiry(enquiry: Enquiry): Promise<boolean> {
  const resend = process.env.RESEND_API_KEY;
  const sendgrid = process.env.SENDGRID_API_KEY;
  if ((!resend && !sendgrid) || !from) return false;

  const lines: [string, string][] = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone ?? "—"],
    ["Company or building", enquiry.company ?? "—"],
    ["Building type", enquiry.buildingType ?? "—"],
    ["Height or floors", enquiry.buildingHeight ?? "—"],
    [enquiry.kind === "survey" ? "Address" : "Country", enquiry.location ?? "—"],
    ["Message", enquiry.message ?? "—"],
    ["Campaign", enquiry.campaign ?? "—"],
  ];
  const subject = subjectOf(enquiry);
  const text = lines.map(([label, value]) => `${label}: ${value}`).join("\n");
  const html = `<table cellpadding="6" style="font:14px/1.5 system-ui,sans-serif;border-collapse:collapse">${lines
    .map(([label, value]) => `<tr><td style="color:#666;white-space:nowrap;vertical-align:top">${escapeHtml(label)}</td><td>${escapeHtml(value).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  try {
    const response = resend
      ? await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
          body: JSON.stringify({ from, to: [to], subject, text, html, reply_to: enquiry.email }),
        })
      : await fetch("https://api.sendgrid.com/v3/mail/send", {
          method: "POST",
          headers: { Authorization: `Bearer ${sendgrid}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: to }] }],
            from: { email: from },
            reply_to: { email: enquiry.email },
            subject,
            content: [
              { type: "text/plain", value: text },
              { type: "text/html", value: html },
            ],
          }),
        });
    if (!response.ok) {
      console.error("Enquiry email not sent:", response.status, (await response.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (error) {
    console.error("Enquiry email not sent:", error);
    return false;
  }
}

/** Posts the enquiry to ENQUIRY_WEBHOOK_URL as JSON; false when unset or refused. */
export async function postEnquiry(enquiry: Enquiry): Promise<boolean> {
  const url = process.env.ENQUIRY_WEBHOOK_URL;
  if (!url) return false;
  const token = process.env.ENQUIRY_WEBHOOK_TOKEN;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ source: "oneglyde.com", receivedAt: new Date().toISOString(), title: subjectOf(enquiry), ...enquiry }),
    });
    if (!response.ok) {
      console.error("Enquiry webhook refused:", response.status, (await response.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (error) {
    console.error("Enquiry webhook failed:", error);
    return false;
  }
}
