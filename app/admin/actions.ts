"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminCookie, tokenFor } from "@/lib/admin";

export async function signIn(formData: FormData) {
  const token = tokenFor(String(formData.get("password") ?? ""));
  if (!token) {
    // A short pause makes guessing passwords slow.
    await new Promise((resolve) => setTimeout(resolve, 1200));
    redirect("/admin?error=1");
  }
  (await cookies()).set(adminCookie, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/", maxAge: 60 * 60 * 12 });
  redirect("/admin");
}

export async function signOut() {
  (await cookies()).delete(adminCookie);
  redirect("/admin");
}
