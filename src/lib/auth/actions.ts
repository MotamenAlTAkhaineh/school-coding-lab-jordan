"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getStore } from "@/lib/data/store";
import { SESSION_COOKIE, dashboardPathFor } from "./session";
import type { Role } from "@/types";

const YEAR = 60 * 60 * 24 * 365;

/**
 * Demo sign-in. Accepts an email (teacher/admin) or a school ID (student).
 *
 * The MVP does not check a password in Demo Mode — the whole point is that a
 * salesperson can click "Student" in front of a principal and be inside the
 * product in one second. With Supabase configured, real password auth takes
 * over via supabase.auth.signInWithPassword.
 */
export async function signIn(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string }> {
  const identifier = String(formData.get("identifier") ?? "").trim().toLowerCase();
  if (!identifier) return { error: "empty" };

  const profile = getStore().profiles.find(
    (p) =>
      p.email?.toLowerCase() === identifier ||
      p.school_student_id?.toLowerCase() === identifier,
  );

  if (!profile) return { error: "not_found" };

  const store = await cookies();
  store.set(SESSION_COOKIE, profile.id, { path: "/", maxAge: YEAR, sameSite: "lax", httpOnly: true });

  redirect(dashboardPathFor(profile.role));
}

/** One-click demo login used by the buttons on the login page and the landing CTA. */
export async function signInAsDemo(role: Role): Promise<void> {
  const emails: Record<Role, string> = {
    admin: "admin@demo.com",
    teacher: "teacher@demo.com",
    student: "student@demo.com",
  };

  const profile = getStore().profiles.find((p) => p.email === emails[role]);
  if (!profile) return;

  const store = await cookies();
  store.set(SESSION_COOKIE, profile.id, { path: "/", maxAge: YEAR, sameSite: "lax", httpOnly: true });

  redirect(dashboardPathFor(role));
}

export async function signOut(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/");
}
