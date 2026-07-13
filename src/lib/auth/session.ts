import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getStore } from "@/lib/data/store";
import { createClient } from "@/lib/supabase/server";
import { isDemoMode } from "@/lib/supabase/config";
import type { Profile, Role, SessionUser } from "@/types";

export const SESSION_COOKIE = "scl_session";

function toSessionUser(profile: Profile): SessionUser {
  return {
    id: profile.id,
    role: profile.role,
    first_name: profile.first_name,
    last_name: profile.last_name,
    school_id: profile.school_id,
    avatar_emoji: profile.avatar_emoji,
    points: profile.points,
    grade_level: profile.grade_level,
  };
}

/**
 * Resolves the current user.
 *
 * In Demo Mode the session is just a signed-in profile id in a cookie. With
 * Supabase configured we read the real auth user and look up their profile row,
 * which is the record RLS keys off.
 */
export async function getSession(): Promise<SessionUser | null> {
  if (!isDemoMode()) {
    const supabase = await createClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single();
        if (profile) return toSessionUser(profile as Profile);
      }
      return null;
    }
  }

  const store = getStore();
  const cookieStore = await cookies();
  const id = cookieStore.get(SESSION_COOKIE)?.value;
  if (!id) return null;

  const profile = store.profiles.find((p) => p.id === id);
  return profile ? toSessionUser(profile) : null;
}

/** Guards a page. Redirects to /login when signed out. */
export async function requireSession(): Promise<SessionUser> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}

/**
 * Guards a page by role. Rather than showing a 403, we bounce the user to the
 * dashboard that *is* theirs — a student who lands on /teacher should just end
 * up somewhere useful.
 */
export async function requireRole(...roles: Role[]): Promise<SessionUser> {
  const session = await requireSession();
  if (!roles.includes(session.role)) redirect(dashboardPathFor(session.role));
  return session;
}

export function dashboardPathFor(role: Role): string {
  switch (role) {
    case "admin":
      return "/admin";
    case "teacher":
      return "/teacher";
    default:
      return "/student";
  }
}
