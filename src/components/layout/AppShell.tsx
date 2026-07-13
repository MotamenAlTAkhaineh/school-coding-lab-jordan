"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n/client";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";
import type { SessionUser } from "@/types";

interface NavItem {
  href: string;
  labelKey: string;
  icon: React.ComponentType<{ className?: string }>;
}

function navFor(role: SessionUser["role"]): NavItem[] {
  const dashboard: NavItem = {
    href: role === "admin" ? "/admin" : role === "teacher" ? "/teacher" : "/student",
    labelKey: "app.nav.dashboard",
    icon: LayoutDashboard,
  };

  const shared: NavItem[] = [
    { href: "/lessons", labelKey: "app.nav.lessons", icon: BookOpen },
    { href: "/competitions", labelKey: "app.nav.competitions", icon: Trophy },
    { href: "/leaderboard", labelKey: "app.nav.leaderboard", icon: Users },
  ];

  // Reports are a staff surface — a student has no business seeing the class
  // performance table.
  const staff: NavItem[] = role === "student" ? [] : [{ href: "/reports", labelKey: "app.nav.reports", icon: BarChart3 }];

  return [dashboard, ...shared, ...staff];
}

export function AppShell({
  user,
  signOutAction,
  children,
}: {
  user: SessionUser;
  signOutAction: () => Promise<void>;
  children: React.ReactNode;
}) {
  const { t } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const items = navFor(user.role);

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

      <nav className="flex-1 space-y-1 px-3">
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
            <LanguageSwitch />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
