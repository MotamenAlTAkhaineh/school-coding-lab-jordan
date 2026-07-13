import { AppShell } from "@/components/layout/AppShell";
import { requireSession } from "@/lib/auth/session";
import { signOut } from "@/lib/auth/actions";

/** Every signed-in surface shares this shell. Unauthenticated users bounce to /login. */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSession();

  return (
    <AppShell user={user} signOutAction={signOut}>
      {children}
    </AppShell>
  );
}
