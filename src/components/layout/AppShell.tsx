"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Code2,
  Gamepad2,
  GraduationCap,
  Images,
  LayoutDashboard,
  LogOut,
  Menu,
  Sparkles,
  Target,
  Trophy,
  Users,
  Wand2,
  X,
} from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";
import type { Notification, SessionUser } from "@/types";

interface NavItem {
  href: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
}

/**
 * The nav is deliberately flat — no expandable trees, no sub-menus. With v0.3
 * a student sees seven destinations, which is past the point where one
 * undifferentiated list scans well, so the items are split into two groups
 * separated by a rule: places you go to *do the work*, then places you go to
 * see how the work went. Grouping is a visual affordance only; every link is
 * still one click from anywhere.
 */
function navFor(role: SessionUser["role"]): NavItem[][] {
  const isStudent = role === "student";

  const learn: NavItem[] = [
    {
      href: role === "admin" ? "/admin" : role === "teacher" ? "/teacher" : "/student",
      labelKey: "app.nav.dashboard",
      icon: LayoutDashboard,
    },
    { href: "/lessons", labelKey: "app.nav.lessons", icon: BookOpen },
    { href: "/challenges", labelKey: "app.nav.challenges", icon: Gamepad2 },
    ...(isStudent ? [{ href: "/review", labelKey: "app.nav.review", icon: Brain }] : []),
    { href: "/playground", labelKey: "app.nav.playground", icon: Code2 },
    { href: "/gallery", labelKey: "app.nav.gallery", icon: Images },
  ];

  const achieve: NavItem[] = [
    { href: "/skills", labelKey: "app.nav.skills", icon: Target },
    { href: "/competitions", labelKey: "app.nav.competitions", icon: Trophy },
    { href: "/leaderboard", labelKey: "app.nav.leaderboard", icon: Users },
    ...(isStudent ? [{ href: "/certificates", labelKey: "app.nav.certificates", icon: Award }] : []),
    // Reports are a staff surface — a student has no business seeing the class
    // performance table.
    ...(isStudent ? [] : [{ href: "/reports", labelKey: "app.nav.reports", icon: BarChart3 }]),
    // The AI workspace is a teacher's tool; a student has no use for a lesson
    // planner or a parent-message drafter.
    ...(isStudent ? [] : [{ href: "/copilot", labelKey: "app.nav.copilot", icon: Sparkles }]),
    ...(isStudent ? [] : [{ href: "/studio", labelKey: "app.nav.studio", icon: Wand2 }]),
  ];

  return [learn, achieve];
}

export function AppShell({
  user,
  signOutAction,
  notifications,
  unreadCount,
  children,
}: {
  user: SessionUser;
  signOutAction: () => Promise<void>;
  notifications: Notification[];
  unreadCount: number;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const groups = navFor(user.role);

  const roleLabel = t(`role.${user.role}`);

  const sidebar = (
    <div className="flex h-full flex-col">
      <Link href="/" className="flex items-center gap-2.5 px-5 py-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
          <GraduationCap className="h-5 w-5" />
        </span>
        <span className="text-[15px] font-bold leading-tight text-slate-900">
          {t("app.name")}
          <span className="block text-xs font-medium text-slate-400">{t("app.tagline")}</span>
        </span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-3">
        {groups.map((items, groupIndex) => (
          <div
            key={groupIndex}
            className={cn("space-y-1", groupIndex > 0 && "mt-3 border-t border-slate-100 pt-3")}
          >
            {items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-3">
        <div className="mb-2 flex items-center gap-3 rounded-xl px-3 py-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-lg">
            {user.avatar_emoji}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-800">{user.first_name}</p>
            <p className="text-xs text-slate-400">{roleLabel}</p>
          </div>
        </div>

        <form action={signOutAction}>
          <button type="submit" className="btn-ghost w-full justify-start text-sm">
            <LogOut className="h-4 w-4" />
            {t("logout")}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar. `border-e` is a logical property, so it lands on the
          correct side automatically when the document flips to RTL. */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-e border-slate-200 bg-white lg:block">
        {sidebar}
      </aside>

      {/* Mobile / tablet drawer */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 start-0 w-64 bg-white shadow-xl">{sidebar}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur lg:px-8">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost lg:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="ms-auto flex items-center gap-3">
            {user.role === "student" && (
              <span className="chip bg-amber-50 text-amber-700">
                ⭐ {user.points} {t("common.points")}
              </span>
            )}
            <NotificationBell items={notifications} unread={unreadCount} />
            <LanguageSwitch />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
