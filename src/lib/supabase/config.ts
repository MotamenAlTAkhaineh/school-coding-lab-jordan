/**
 * The app has two interchangeable back ends:
 *
 *   Demo Mode  — in-memory seed data (src/lib/seed). No setup, no network.
 *   Supabase   — real Postgres + Auth, with the RLS policies in supabase/schema.sql.
 *
 * Which one is live is decided here, in one place.
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

/**
 * Demo Mode is on when explicitly requested, or whenever Supabase isn't
 * configured — so a fresh `npm run dev` with no .env file still gives you a
 * complete, clickable product.
 */
export function isDemoMode(): boolean {
  const flag = process.env.NEXT_PUBLIC_DEMO_MODE;
  if (flag === "true") return true;
  if (flag === "false") return !isSupabaseConfigured();
  return !isSupabaseConfigured();
}
