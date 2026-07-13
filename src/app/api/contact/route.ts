import { NextResponse } from "next/server";

/**
 * Demo-request form on the landing page.
 *
 * In the MVP we log the lead server-side and return success — there's no CRM to
 * post to yet. Wire this to email/Supabase when you have one; the shape below is
 * what the form sends.
 */
export async function POST(request: Request) {
  let payload: Record<string, unknown>;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const school = String(payload.school ?? "").trim();
  const person = String(payload.person ?? "").trim();
  const email = String(payload.email ?? "").trim();

  if (!school || !person || !email) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  // TODO: persist to a `demo_requests` table and/or send an email to sales.
  console.info("[demo-request]", {
    school,
    person,
    email,
    phone: payload.phone,
    city: payload.city,
    students: payload.students,
    message: payload.message,
    received_at: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
