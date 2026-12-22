import { NextRequest, NextResponse } from "next/server";
import { emailEnquiry, postEnquiry } from "@/lib/notify";
import { isValidEmail, isValidPhone } from "@/lib/validation";

// The contact form's endpoint. The enquiry is emailed and/or posted to a
// webhook (see lib/notify.ts). Nothing is stored here, so if neither route
// takes it the visitor is told it failed rather than shown a false "sent".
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

    const errors: Record<string, string> = {};
    if (!name) errors.fullName = "Full name is required.";
    if (!email) errors.email = "Email is required.";
    else if (!isValidEmail(email)) errors.email = "Invalid email format.";
    if (phone && !isValidPhone(phone)) errors.phone = "Invalid phone number.";
    if (!company) errors.companyName = "Company or building name is required.";
    if (!buildingType) errors.buildingType = "Building type is required.";
    if (!buildingHeight) errors.buildingHeight = "Building height or floors is required.";
    if (!location) errors.location = "Location is required.";
    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ error: "Validation failed", errors }, { status: 400 });
    }

    const enquiry = { name, email, phone, company, buildingType, buildingHeight, location, message };
    const [emailed, posted] = await Promise.all([emailEnquiry(enquiry), postEnquiry(enquiry)]);
    if (!emailed && !posted) {
      console.error("Enquiry not delivered: no email provider or webhook is set up, or both refused it.");
      return NextResponse.json({ error: "Submission failed" }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
