import { promises as fs } from "fs";
import path from "path";
import { get, list, put } from "@vercel/blob";
import type { Enquiry } from "./notify";

// Every enquiry from the site's forms is kept as JSON.
//
// On Vercel the server's own disk is read-only and wiped between requests, so
// leads go to a Vercel Blob store: one JSON file per lead under leads/. That
// is used whenever BLOB_READ_WRITE_TOKEN is set (Vercel sets it when a Blob
// store is connected to the project). Without it, on a machine with a real
// disk, leads are kept in one file: data/leads.json, or LEADS_FILE.

export interface Lead extends Enquiry {
  id: string;
  receivedAt: string;
}

const inBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
// The Blob store should be created as Private; set this to "public" only for a public store.
const access = process.env.LEADS_BLOB_ACCESS === "public" ? ("public" as const) : ("private" as const);
const file = () => process.env.LEADS_FILE || path.join(process.cwd(), "data", "leads.json");

async function readFile(): Promise<Lead[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(file(), "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Stores the enquiry as JSON; false when there is nowhere to write it. */
export async function saveLead(enquiry: Enquiry): Promise<boolean> {
  const receivedAt = new Date().toISOString();
  const id = `${receivedAt.replace(/[:.]/g, "-")}-${Math.random().toString(36).slice(2, 8)}`;
  const lead: Lead = { id, receivedAt, ...enquiry };
  try {
    if (inBlob()) {
      await put(`leads/${id}.json`, JSON.stringify(lead, null, 2), { access, contentType: "application/json", addRandomSuffix: false });
      return true;
    }
    const leads = await readFile();
    leads.push(lead);
    await fs.mkdir(path.dirname(file()), { recursive: true });
    await fs.writeFile(file(), JSON.stringify(leads, null, 2));
    return true;
  } catch (error) {
    console.error("Lead not stored:", error instanceof Error ? error.message : error);
    return false;
  }
}

/** Every stored lead, newest first. */
export async function listLeads(): Promise<Lead[]> {
  let leads: Lead[] = [];
  if (inBlob()) {
    const paths: string[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: "leads/", cursor, limit: 1000 });
      paths.push(...page.blobs.map((blob) => blob.pathname));
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    const read = await Promise.all(
      paths.map(async (pathname) => {
        try {
          const found = await get(pathname, { access, useCache: false });
          if (!found || found.statusCode !== 200) return null;
          return JSON.parse(await new Response(found.stream).text()) as Lead;
        } catch {
          return null;
        }
      }),
    );
    leads = read.filter((lead): lead is Lead => lead !== null);
  } else {
    leads = await readFile();
  }
  return leads.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt));
}
