import { AppShell } from "@/components/layout/AppShell";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { requireSession } from "@/lib/auth/session";
import { signOut } from "@/lib/auth/actions";
import { sendChatMessage } from "@/lib/data/actions";
import { countUnreadNotifications, listNotifications } from "@/lib/data/queries";

/** Every signed-in surface shares this shell. Unauthenticated users bounce to /login. */
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireSession();

  return (
    <AppShell
      user={user}
      signOutAction={signOut}
      notifications={listNotifications(user.id)}
      unreadCount={countUnreadNotifications(user.id)}
    >
      {children}
      {/* The role-scoped educational chatbot, on every signed-in page. The
          per-class kill switch and the ai_logs write both live inside the
          server action, not here. */}
      <ChatWidget role={user.role} sendMessage={sendChatMessage} />
    </AppShell>
  );
}
