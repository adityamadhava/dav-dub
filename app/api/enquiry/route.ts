import { NextRequest, NextResponse } from "next/server";
import { saveLead } from "@/lib/leads";
import { emailEnquiry, postEnquiry } from "@/lib/notify";
import { isValidEmail, isValidPhone } from "@/lib/validation";

// The forms' endpoint. The enquiry is stored as JSON (see lib/leads.ts), and
// emailed and/or posted to a webhook where those are set up (lib/notify.ts).
// If none of the three takes it, the visitor is told it failed rather than
// shown a false "sent".
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
    const name = text(body.fullName);
    const email = text(body.email);
    const phone = text(body.phone) || null;
    const company = text(body.companyName) || null;
    const buildingType = text(body.buildingType) || null;
    const buildingHeight = text(body.buildingHeight) || null;
    const location = text(body.location) || null;
    const message = text(body.message) || null;
    const campaign = text(body.campaign).slice(0, 500) || null;

    // "sales" / "service" come from the drone sales page, where there is no building to describe.
    const kind: "survey" | "sales" | "service" | "quote" = body.kind === "sales" || body.kind === "service" || body.kind === "quote" ? body.kind : "survey";

    const errors: Record<string, string> = {};
    if (!name) errors.fullName = "Full name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!isValidEmail(email)) errors.email = "Invalid email format.";
    if (phone && !isValidPhone(phone)) errors.phone = "Invalid phone number.";
    if (!company) errors.companyName = "Company or building name is required.";
    if (kind === "survey" && !buildingType) errors.buildingType = "Building type is required.";
    if ((kind === "survey" || kind === "quote") && !buildingHeight) errors.buildingHeight = "Building height or floors is required.";
    if (!location) errors.location = "Location is required.";
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }

    const enquiry = { kind, name, email, phone, company, buildingType, buildingHeight, location, message, campaign };
    const [saved, emailed, posted] = await Promise.all([saveLead(enquiry), emailEnquiry(enquiry), postEnquiry(enquiry)]);
    if (!saved && !emailed && !posted) {
      console.error("Enquiry not kept: it could not be stored, emailed or posted.");
      return NextResponse.json({ error: "Submission failed" }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
