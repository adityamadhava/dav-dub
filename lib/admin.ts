import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

// The admin page is protected by one password, ADMIN_PASSWORD. Signing in
// sets a cookie holding a hash of it, never the password itself; changing
// the password signs everyone out.

export const adminCookie = "og_admin";
const hash = (value: string) => createHash("sha256").update(`oneglyde-admin:${value}`).digest("hex");
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

/** The cookie value for a correct password, or null when it is wrong or none is set. */
export function tokenFor(password: string): string | null {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return null;
  return same(hash(password), hash(expected)) ? hash(expected) : null;
}

export async function isAdmin(): Promise<boolean> {
  const expected = process.env.ADMIN_PASSWORD;
  const value = (await cookies()).get(adminCookie)?.value;
  return Boolean(expected && value && same(value, hash(expected)));
}
