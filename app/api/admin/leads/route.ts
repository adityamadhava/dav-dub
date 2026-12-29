import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";

/** Every lead as one JSON file, for a signed-in admin only. */
export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Not signed in" }, { status: 401 });
  const leads = await listLeads();
  return new NextResponse(JSON.stringify(leads, null, 2), {
    headers: { "Content-Type": "application/json", "Content-Disposition": `attachment; filename="oneglyde-leads-${new Date().toISOString().slice(0, 10)}.json"`, "Cache-Control": "no-store" },
  });
}
