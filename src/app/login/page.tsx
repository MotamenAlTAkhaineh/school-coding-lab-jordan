import { redirect } from "next/navigation";
import { LoginForm } from "@/components/auth/LoginForm";
import { getSession, dashboardPathFor } from "@/lib/auth/session";
import { signIn, signInAsDemo } from "@/lib/auth/actions";
import type { Role } from "@/types";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect(dashboardPathFor(session.role));

  async function demoLogin(role: Role) {
    "use server";
    await signInAsDemo(role);
  }

  return <LoginForm signInAction={signIn} demoLoginAction={demoLogin} />;
}
