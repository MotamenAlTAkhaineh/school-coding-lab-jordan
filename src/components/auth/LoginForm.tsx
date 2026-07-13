"use client";

import Link from "next/link";
import { useActionState } from "react";
import { ArrowLeft, ArrowRight, GraduationCap, Lock, ShieldCheck, UserCog, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import type { Role } from "@/types";

interface Props {
  signInAction: (prev: { error?: string } | null, formData: FormData) => Promise<{ error?: string }>;
  demoLoginAction: (role: Role) => Promise<void>;
  /** The already-signed-in user, if any — shown as a "continue" banner. */
  current?: { name: string; role: Role; dashboard: string } | null;
}

export function LoginForm({ signInAction, demoLoginAction, current }: Props) {
  const { t, dir } = useI18n();
  const [state, formAction, pending] = useActionState(signInAction, null);
  const Back = dir === "rtl" ? ArrowRight : ArrowLeft;

  const demoAccounts: { role: Role; email: string; labelKey: string; icon: typeof Users; tone: string }[] = [
    { role: "admin", email: "admin@demo.com", labelKey: "login.demo.admin", icon: UserCog, tone: "violet" },
    { role: "teacher", email: "teacher@demo.com", labelKey: "login.demo.teacher", icon: Users, tone: "brand" },
    {
      role: "student",
      email: "student@demo.com",
      labelKey: "login.demo.student",
      icon: GraduationCap,
      tone: "emerald",
    },
  ];

  const tones: Record<string, string> = {
    violet: "bg-violet-50 text-violet-600 group-hover:bg-violet-100",
    brand: "bg-brand-50 text-brand-600 group-hover:bg-brand-100",
    emerald: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100",
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-brand-50/60 to-white">
      <header className="flex items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-brand-700">
          <Back className="h-4 w-4" />
          {t("login.backHome")}
        </Link>
        <LanguageSwitch />
      </header>

      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <h1 className="mt-4 text-2xl font-bold text-slate-900">{t("login.title")}</h1>
            <p className="mt-1.5 text-slate-500">{t("login.subtitle")}</p>
          </div>

          {current && (
            <Link
              href={current.dashboard}
              className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 transition hover:border-emerald-300"
            >
              <span className="text-sm text-emerald-800">
                {t("login.currentlyAs")}{" "}
                <strong>
                  {current.name} ({t(`role.${current.role}`)})
                </strong>
              </span>
              <span className="chip shrink-0 bg-emerald-600 text-white">{t("login.continue")}</span>
            </Link>
          )}

          <div className="card">
            <form action={formAction} className="space-y-4">
              <div>
                <label className="label" htmlFor="identifier">
                  {t("login.email")}
                </label>
                <input
                  id="identifier"
                  name="identifier"
                  required
                  dir="ltr"
                  autoComplete="username"
                  placeholder="teacher@demo.com"
                  className="field"
                />
              </div>

              <div>
                <label className="label" htmlFor="password">
                  {t("login.password")}
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="field"
                />
              </div>

              {state?.error && (
                <p className="rounded-xl bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700">
                  {t("login.error")}
                </p>
              )}

              <button type="submit" disabled={pending} className="btn-primary w-full py-3">
                <Lock className="h-4 w-4" />
                {pending ? t("common.loading") : t("login.submit")}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-slate-100" />
              <span className="text-xs font-medium text-slate-400">{t("login.demo.title")}</span>
              <span className="h-px flex-1 bg-slate-100" />
            </div>

            <div className="space-y-2">
              {demoAccounts.map(({ role, email, labelKey, icon: Icon, tone }) => (
                <form key={role} action={demoLoginAction.bind(null, role)}>
                  <button
                    type="submit"
                    className="group flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-start transition hover:border-brand-300 hover:shadow-card"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${tones[tone]}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-800">{t(labelKey)}</span>
                      <span className="block truncate text-xs text-slate-400" dir="ltr">
                        {email}
                      </span>
                    </span>
                  </button>
                </form>
              ))}
            </div>
          </div>

          <p className="mt-6 flex items-start gap-2 rounded-xl bg-white/60 px-4 py-3 text-xs leading-relaxed text-slate-500">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
            {t("login.privacy")}
          </p>
        </div>
      </main>
    </div>
  );
}
