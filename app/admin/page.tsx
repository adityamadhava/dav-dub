import { signIn, signOut } from "./actions";
import { adminConfigured, isAdmin } from "@/lib/admin";
import { listLeads, type Lead } from "@/lib/leads";

export const dynamic = "force-dynamic";

const kinds = { survey: "Site survey", sales: "Buy a drone", service: "Service a drone", quote: "Quote (landing page)" };
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Dubai" });

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-[1400px] px-5 py-10 sm:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#7b1830]">One Glyde admin</p>
      {children}
    </main>
  );
}

function Row({ label, value }: { label: string; value: string | null }) {
  if (!value) return null;
  return (
    <div className="flex gap-3 text-sm">
      <dt className="w-24 shrink-0 text-black/50">{label}</dt>
      <dd className="min-w-0 break-words">{value}</dd>
    </div>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  return (
    <li className="rounded-2xl border border-black/10 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="rounded-full bg-[#7b1830] px-3 py-1 text-xs font-medium text-white">{kinds[lead.kind] ?? lead.kind}</span>
        <time dateTime={lead.receivedAt} className="text-xs text-black/50">
          {when(lead.receivedAt)}
        </time>
      </div>
      <h2 className="mt-4 text-xl font-semibold">{lead.name}</h2>
      <p className="mt-1 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <a href={`mailto:${lead.email}`} className="text-[#7b1830] underline underline-offset-4">
          {lead.email}
        </a>
        {lead.phone ? (
          <a href={`tel:${lead.phone.replace(/\s/g, "")}`} className="text-[#7b1830] underline underline-offset-4">
            {lead.phone}
          </a>
        ) : null}
      </p>
      <dl className="mt-4 space-y-1.5">
        <Row label="Company" value={lead.company} />
        <Row label="Location" value={lead.location} />
        <Row label="Building" value={lead.buildingType} />
        <Row label="Height" value={lead.buildingHeight} />
        <Row label="Campaign" value={lead.campaign ?? null} />
      </dl>
      {lead.message ? <p className="mt-4 whitespace-pre-line rounded-xl bg-[#f6f1ec] p-4 text-sm leading-relaxed">{lead.message}</p> : null}
    </li>
  );
}

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (!adminConfigured()) {
    return (
      <Shell>
        <h1 className="mt-4 text-3xl font-semibold">Admin is not set up</h1>
        <p className="mt-4 max-w-xl text-black/70">Set the ADMIN_PASSWORD environment variable for this site, then redeploy.</p>
      </Shell>
    );
  }

  if (!(await isAdmin())) {
    const { error } = await searchParams;
    return (
      <Shell>
        <h1 className="mt-4 text-3xl font-semibold">Sign in</h1>
        <form action={signIn} className="mt-8 max-w-sm space-y-4">
          <label htmlFor="password" className="block text-sm font-medium">
            Password
          </label>
          <input id="password" name="password" type="password" required autoComplete="current-password" className="h-12 w-full rounded-xl border border-black/15 bg-white px-4 outline-none focus:border-[#7b1830]" />
          {error ? (
            <p role="alert" className="text-sm text-red-700">
              That password is not right.
            </p>
          ) : null}
          <button type="submit" className="h-12 rounded-xl bg-[#7b1830] px-6 text-sm font-medium text-white hover:bg-[#55101f]">
            Sign in
          </button>
        </form>
      </Shell>
    );
  }

  let leads: Lead[] = [];
  let failed = false;
  try {
    leads = await listLeads();
  } catch {
    failed = true;
  }

  return (
    <Shell>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-3xl font-semibold">
          Leads <span className="text-black/40">({leads.length})</span>
        </h1>
        <div className="flex items-center gap-3">
          <a href="/api/admin/leads" download className="rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm font-medium hover:border-[#7b1830]">
            Download JSON
          </a>
          <form action={signOut}>
            <button type="submit" className="rounded-xl px-4 py-2.5 text-sm text-black/60 hover:text-black">
              Sign out
            </button>
          </form>
        </div>
      </div>
      {failed ? (
        <p role="alert" className="mt-8 rounded-xl bg-red-50 p-4 text-sm text-red-800">
          The leads could not be read. Check that the Blob store is connected to this project.
        </p>
      ) : leads.length === 0 ? (
        <p className="mt-8 text-black/60">No leads yet. Enquiries from the site&apos;s forms will appear here.</p>
      ) : (
        <ul className="mt-8 grid gap-4 lg:grid-cols-2">
          {leads.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </ul>
      )}
    </Shell>
  );
}
