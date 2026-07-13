import { LoginForm } from "@/components/auth/LoginForm";
import { getSession, dashboardPathFor } from "@/lib/auth/session";
import { signIn, signInAsDemo } from "@/lib/auth/actions";
import type { Role } from "@/types";

export default async function LoginPage() {
  // Deliberately NO redirect for signed-in users: this product is demoed by
  // switching between three roles constantly, so /login must stay reachable.
  // Picking a demo card simply overwrites the session cookie. A banner offers
  // "continue as current account" instead.
  const session = await getSession();

  async function demoLogin(role: Role) {
    "use server";
    await signInAsDemo(role);
  }

  return (
    <LoginForm
      signInAction={signIn}
      demoLoginAction={demoLogin}
      current={
        session
          ? { name: session.first_name, role: session.role, dashboard: dashboardPathFor(session.role) }
          : null
      }
    />
  );
}
