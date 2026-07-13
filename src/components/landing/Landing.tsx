"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  ClipboardCheck,
  Code2,
  GraduationCap,
  LayoutList,
  Lock,
  Medal,
  School,
  Sparkles,
  Trophy,
  UserCheck,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { LanguageSwitch } from "@/components/layout/LanguageSwitch";
import { cn } from "@/lib/utils";

/**
 * The landing page is the sales tool: it has to convince a Jordanian school
 * principal, in Arabic, in about ninety seconds, that this solves a problem they
 * already have. Every section answers a question they will actually ask.
 */
export function Landing({ tryStudentDemo }: { tryStudentDemo: () => Promise<void> }) {
  const { t, lang, dir } = useI18n();
  const Arrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-white">
      <TopNav />

      <Hero tryStudentDemo={tryStudentDemo} Arrow={Arrow} />

      <Benefits />
      <Features />
      <Audiences />
      <AiSection />
      <Pricing />
      <Contact />

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="font-semibold text-slate-700">{t("app.name")}</span>
          </div>
          <p>{t("footer.built")}</p>
          <p>
            © {new Date().getFullYear()} — {t("footer.rights")}
          </p>
        </div>
      </footer>

      {/* Arabic is the default; the English switch lives in the nav. */}
      <span className="sr-only">{lang}</span>
    </div>
  );
}

function TopNav() {
  const { t } = useI18n();

  const links = [
    { href: "#features", key: "nav.features" },
    { href: "#teachers", key: "nav.teachers" },
    { href: "#students", key: "nav.students" },
    { href: "#management", key: "nav.management" },
    { href: "#ai", key: "nav.ai" },
    { href: "#pricing", key: "nav.pricing" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="text-[15px] font-bold leading-tight text-slate-900">
            {t("app.name")}
            <span className="block text-xs font-medium text-slate-400">{t("app.tagline")}</span>
          </span>
        </Link>

        <nav className="mx-auto hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-brand-700"
            >
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <LanguageSwitch />
          <Link href="/login" className="btn-primary">
            {t("nav.login")}
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero({
  tryStudentDemo,
  Arrow,
}: {
  tryStudentDemo: () => Promise<void>;
  Arrow: React.ComponentType<{ className?: string }>;
}) {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-50/60 to-white">
      <div className="pointer-events-none absolute -top-24 start-1/4 h-72 w-72 rounded-full bg-brand-200/30 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div className="animate-fade-up">
          <span className="chip bg-brand-100 text-brand-700">
            <School className="h-3.5 w-3.5" />
            {t("hero.badge")}
          </span>

          <h1 className="mt-5 text-3xl font-extrabold leading-[1.25] text-slate-900 sm:text-4xl lg:text-[2.75rem]">
            {t("hero.title")}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-slate-600">{t("hero.subtitle")}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary px-6 py-3 text-base">
              {t("hero.cta.demo")}
              <Arrow className="h-4 w-4" />
            </a>

            {/* One click and the principal is inside the student experience. */}
            <form action={tryStudentDemo}>
              <button type="submit" className="btn-secondary px-6 py-3 text-base">
                <Sparkles className="h-4 w-4 text-brand-500" />
                {t("hero.cta.student")}
              </button>
            </form>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6">
            <Stat value="10" label={t("hero.stat.lessons")} />
            <Stat value="5–10" label={t("hero.stat.grades")} />
            <Stat value="15" label={t("hero.stat.setup")} />
          </dl>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="text-2xl font-bold text-brand-600">{value}</dt>
      <dd className="mt-0.5 text-xs text-slate-500">{label}</dd>
    </div>
  );
}

/** A miniature of the real exercise screen — the product sells itself better than a stock photo. */
function HeroPreview() {
  const { t } = useI18n();

  return (
    <div className="animate-fade-up animate-float rounded-2xl border border-slate-200 bg-white p-2 shadow-lift lg:p-3">
      <div className="flex items-center gap-1.5 px-2 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
        <span className="ms-2 truncate text-xs font-medium text-slate-400">{t("hero.preview.title")}</span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <div className="code-ltr overflow-hidden rounded-xl bg-slate-900 p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:text-xs">
          <div>
            <span className="text-slate-500">1</span> <span className="text-rose-300">&lt;h1&gt;</span>
            <span className="text-slate-100">صفحتي الأولى</span>
            <span className="text-rose-300">&lt;/h1&gt;</span>
          </div>
          <div>
            <span className="text-slate-500">2</span> <span className="text-rose-300">&lt;p&gt;</span>
            <span className="text-slate-100">مرحباً! أنا في الصف السادس.</span>
            <span className="text-rose-300">&lt;/p&gt;</span>
          </div>
          <div>
            <span className="text-slate-500">3</span>
          </div>
          <div>
            <span className="text-slate-500">4</span> <span className="text-rose-300">&lt;ul&gt;</span>
          </div>
          <div>
            <span className="text-slate-500">5</span> &nbsp;&nbsp;
            <span className="text-rose-300">&lt;li&gt;</span>
            <span className="text-slate-100">القراءة</span>
            <span className="text-rose-300">&lt;/li&gt;</span>
          </div>
          <div>
            <span className="text-slate-500">6</span> <span className="text-rose-300">&lt;/ul&gt;</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-100 bg-white p-4">
          <h4 className="text-lg font-bold text-slate-900">صفحتي الأولى</h4>
          <p className="mt-1.5 text-sm text-slate-600">مرحباً! أنا في الصف السادس.</p>
          <ul className="mt-3 space-y-1 ps-4 text-sm text-slate-600">
            <li className="list-disc">القراءة</li>
          </ul>

          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
            <Check className="h-4 w-4" />
            ممتاز! 🎉
          </div>
        </div>
      </div>
    </div>
  );
}

function Benefits() {
  const { t } = useI18n();

  const items = [
    { icon: School, key: "ready", tone: "brand" },
    { icon: UserCheck, key: "teacher", tone: "emerald" },
    { icon: Code2, key: "interactive", tone: "violet" },
    { icon: Trophy, key: "quizzes", tone: "amber" },
    { icon: BarChart3, key: "reports", tone: "brand" },
    { icon: GraduationCap, key: "grades", tone: "emerald" },
  ] as const;

  const tones = {
    brand: "bg-brand-50 text-brand-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="section-title">{t("benefits.title")}</h2>
        <p className="mt-3 text-slate-600">{t("benefits.subtitle")}</p>
      </div>

      <div className="stagger mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ icon: Icon, key, tone }) => (
          <div key={key} className="card card-hover">
            <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl", tones[tone])}>
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-bold text-slate-900">{t(`benefits.${key}.title`)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(`benefits.${key}.body`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const { t } = useI18n();

  const items = [
    { icon: LayoutList, key: "lessons" },
    { icon: Code2, key: "editor" },
    { icon: ClipboardCheck, key: "quiz" },
    { icon: Trophy, key: "competitions" },
    { icon: Medal, key: "gamification" },
    { icon: BarChart3, key: "reports" },
  ] as const;

  return (
    <section id="features" className="scroll-mt-20 border-y border-slate-100 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">{t("features.title")}</h2>
          <p className="mt-3 text-slate-600">{t("features.subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, key }) => (
            <div key={key} className="card card-hover bg-white">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-slate-900">{t(`features.${key}.title`)}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(`features.${key}.body`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Audiences() {
  const { t } = useI18n();

  const blocks = [
    { id: "teachers", icon: UserCheck, tone: "brand" },
    { id: "students", icon: GraduationCap, tone: "emerald" },
    { id: "management", icon: BarChart3, tone: "violet" },
  ] as const;

  const tones = {
    brand: "bg-brand-600",
    emerald: "bg-emerald-600",
    violet: "bg-violet-600",
  };

  return (
    <section className="mx-auto max-w-6xl space-y-20 px-5 py-16 lg:py-24">
      {blocks.map(({ id, icon: Icon, tone }, i) => (
        <div
          key={id}
          id={id}
          className={cn(
            "grid scroll-mt-20 items-center gap-10 lg:grid-cols-2",
            // Alternate the image/text sides so the page has rhythm.
            i % 2 === 1 && "lg:[&>*:first-child]:order-2",
          )}
        >
          <div>
            <span
              className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl text-white",
                tones[tone],
              )}
            >
              <Icon className="h-6 w-6" />
            </span>
            <h2 className="mt-5 section-title">{t(`${id}.title`)}</h2>
            <p className="mt-2 text-lg text-slate-600">{t(`${id}.subtitle`)}</p>

            <ul className="mt-6 space-y-3">
              {["p1", "p2", "p3", "p4"].map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="text-slate-600">{t(`${id}.${p}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          <AudienceVisual id={id} />
        </div>
      ))}
    </section>
  );
}

/** Small, honest mock-ups of each dashboard — no fake screenshots. */
function AudienceVisual({ id }: { id: "teachers" | "students" | "management" }) {
  const { t } = useI18n();

  if (id === "teachers") {
    return (
      <div className="card space-y-3 bg-gradient-to-br from-brand-50 to-white">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {t("teacher.commonMistakes")}
        </p>
        {[
          { label: "نسيان وسم الإغلاق </h1>", count: 11 },
          { label: "استخدام <ul> بدل <ol>", count: 7 },
          { label: "نسيان الفاصلة المنقوطة في CSS", count: 5 },
        ].map((m) => (
          <div key={m.label} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-card">
            <span className="text-sm text-slate-700">{m.label}</span>
            <span className="chip bg-rose-50 text-rose-700">{m.count}</span>
          </div>
        ))}
      </div>
    );
  }

  if (id === "students") {
    return (
      <div className="card space-y-4 bg-gradient-to-br from-emerald-50 to-white">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">{t("student.progress")}</span>
          <span className="text-sm font-bold text-emerald-600">72%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white">
          <div className="h-full w-[72%] rounded-full bg-emerald-500" />
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2">
          {[
            { icon: "🏗️", name: "HTML Starter" },
            { icon: "🎨", name: "CSS Designer" },
            { icon: "⚡", name: "JS Beginner" },
          ].map((b) => (
            <div key={b.name} className="rounded-xl bg-white px-2 py-3 text-center shadow-card">
              <div className="text-2xl">{b.icon}</div>
              <div className="mt-1 text-[10px] font-semibold text-slate-500">{b.name}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white px-4 py-3 shadow-card">
          <span className="text-sm text-slate-600">⭐ 240 نقطة</span>
          <span className="chip bg-amber-50 text-amber-700">
            <Medal className="h-3.5 w-3.5" /> #3
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="card space-y-3 bg-gradient-to-br from-violet-50 to-white">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: t("admin.totalStudents"), value: "24" },
          { label: t("admin.activeClasses"), value: "3" },
          { label: t("admin.avgProgress"), value: "61%" },
          { label: t("admin.avgQuiz"), value: "78%" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl bg-white px-4 py-3 shadow-card">
            <p className="truncate text-xs text-slate-400">{s.label}</p>
            <p className="mt-1 text-xl font-bold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      {[
        { name: "السادس - أ", pct: 74 },
        { name: "السابع - ب", pct: 58 },
        { name: "الثامن - أ", pct: 51 },
      ].map((c) => (
        <div key={c.name} className="flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-card">
          <span className="w-20 shrink-0 text-xs font-medium text-slate-600">{c.name}</span>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-violet-500" style={{ width: `${c.pct}%` }} />
          </div>
          <span className="w-8 text-end text-xs font-semibold text-slate-500">{c.pct}%</span>
        </div>
      ))}
    </div>
  );
}

function AiSection() {
  const { t } = useI18n();

  const features = [
    { icon: ClipboardCheck, key: "f1" },
    { icon: Sparkles, key: "f2" },
    { icon: Code2, key: "f3" },
    { icon: LayoutList, key: "f4" },
  ] as const;

  return (
    <section id="ai" className="scroll-mt-20 border-y border-slate-100 bg-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="chip bg-violet-500/20 text-violet-200">
            <Bot className="h-3.5 w-3.5" />
            AI
          </span>
          <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{t("ai.title")}</h2>
          <p className="mt-3 leading-relaxed text-slate-300">{t("ai.subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, key }) => (
            <div key={key} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-bold text-white">{t(`ai.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{t(`ai.${key}.body`)}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="flex items-center gap-2 font-bold text-white">
            <Lock className="h-4 w-4 text-emerald-400" />
            {t("ai.safety.title")}
          </h3>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {["1", "2", "3", "4"].map((n) => (
              <li key={n} className="flex gap-2.5 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {t(`ai.safety.${n}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const { t } = useI18n();

  const tiers = [
    { key: "pilot", features: ["f1", "f2", "f3", "f4"], popular: false },
    { key: "standard", features: ["f1", "f2", "f3", "f4", "f5"], popular: true },
    { key: "premium", features: ["f1", "f2", "f3", "f4"], popular: false },
  ] as const;

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 lg:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="section-title">{t("pricing.title")}</h2>
        <p className="mt-3 text-slate-600">{t("pricing.subtitle")}</p>
      </div>

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <div
            key={tier.key}
            className={cn(
              "card relative",
              tier.popular && "border-brand-300 shadow-lift lg:-mt-4 lg:pb-8 lg:pt-8",
            )}
          >
            {tier.popular && (
              <span className="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white rtl:translate-x-1/2">
                {t("pricing.popular")}
              </span>
            )}

            <h3 className="font-bold text-slate-900">{t(`pricing.${tier.key}.name`)}</h3>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-slate-900">{t(`pricing.${tier.key}.price`)}</span>
              <span className="text-sm text-slate-500">{t(`pricing.${tier.key}.period`)}</span>
            </div>

            <ul className="mt-6 space-y-3">
              {tier.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm text-slate-600">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {t(`pricing.${tier.key}.${f}`)}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className={cn("mt-7 w-full", tier.popular ? "btn-primary" : "btn-secondary")}
            >
              {t("pricing.cta")}
            </a>
          </div>
        ))}
      </div>

      <p className="mt-8 text-center text-xs text-slate-400">{t("pricing.note")}</p>
    </section>
  );
}

function Contact() {
  const { t } = useI18n();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 border-t border-slate-100 bg-slate-50/70">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 className="section-title">{t("contact.title")}</h2>
          <p className="mt-3 text-slate-600">{t("contact.subtitle")}</p>

          <div className="mt-8 space-y-3 text-sm">
            <p className="font-semibold text-slate-700">{t("contact.or")}</p>
            <p className="text-slate-600" dir="ltr">
              📧 hello@schoolcodinglab.jo
            </p>
            <p className="text-slate-600" dir="ltr">
              📱 +962 7 9000 0000
            </p>
            <p className="text-slate-600">📍 عمّان، الأردن</p>
          </div>

          <div className="mt-8 rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
            <p className="text-sm leading-relaxed text-brand-900">{t("ai.safety.2")}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="school">
                {t("contact.school")}
              </label>
              <input id="school" name="school" required className="field" />
            </div>
            <div>
              <label className="label" htmlFor="person">
                {t("contact.person")}
              </label>
              <input id="person" name="person" required className="field" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="email">
                {t("contact.email")}
              </label>
              <input id="email" name="email" type="email" required className="field" dir="ltr" />
            </div>
            <div>
              <label className="label" htmlFor="phone">
                {t("contact.phone")}
              </label>
              <input id="phone" name="phone" required className="field" dir="ltr" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="city">
                {t("contact.city")}
              </label>
              <input id="city" name="city" className="field" />
            </div>
            <div>
              <label className="label" htmlFor="students">
                {t("contact.students")}
              </label>
              <input id="students" name="students" type="number" min="1" className="field" />
            </div>
          </div>

          <div>
            <label className="label" htmlFor="message">
              {t("contact.message")} <span className="text-slate-400">({t("common.optional")})</span>
            </label>
            <textarea id="message" name="message" rows={3} className="field resize-none" />
          </div>

          <button type="submit" disabled={status === "sending"} className="btn-primary w-full py-3">
            {status === "sending" ? t("contact.sending") : t("contact.submit")}
          </button>

          {status === "sent" && (
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
              {t("contact.success")}
            </p>
          )}
          {status === "error" && (
            <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
              {t("contact.error")}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
