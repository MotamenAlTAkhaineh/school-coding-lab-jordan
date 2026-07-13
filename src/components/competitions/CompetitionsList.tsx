"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Clock, Plus, Trophy, Users, X } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, Chip, EmptyState, PageHeader } from "@/components/ui";
import { cn, formatDate, timeUntil } from "@/lib/utils";
import type { Competition } from "@/types";

interface Item {
  competition: Competition;
  participants: number;
  joined: boolean;
}

export function CompetitionsList({
  items,
  canCreate,
  createCompetition,
}: {
  items: Item[];
  canCreate: boolean;
  createCompetition: (formData: FormData) => Promise<void>;
}) {
  const { t, lang, pick } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const groups = [
    { status: "active" as const, tone: "emerald" as const },
    { status: "upcoming" as const, tone: "amber" as const },
    { status: "ended" as const, tone: "slate" as const },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("comp.title")}
        subtitle={t("comp.subtitle")}
        action={
          canCreate ? (
            <button onClick={() => setOpen(true)} className="btn-primary">
              <Plus className="h-4 w-4" />
              {t("comp.create")}
            </button>
          ) : undefined
        }
      />

      {items.length === 0 ? (
        <Card>
          <EmptyState icon="🏆" message={t("student.noCompetitions")} />
        </Card>
      ) : (
        groups.map(({ status, tone }) => {
          const group = items.filter((i) => i.competition.status === status);
          if (group.length === 0) return null;

          return (
            <section key={status} className="space-y-3">
              <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-slate-400">
                <Chip tone={tone}>{t(`comp.${status}`)}</Chip>
                <span className="text-slate-300">({group.length})</span>
              </h2>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.map(({ competition: c, participants, joined }) => (
                  <Link key={c.id} href={`/competitions/${c.id}`}>
                    <Card
                      hover
                      className={cn(
                        "h-full",
                        status === "active" && "border-emerald-200 bg-emerald-50/30",
                        status === "ended" && "opacity-70",
                      )}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-2xl">
                          🏆
                        </span>
                        <Chip tone={tone}>{t(`comp.${status}`)}</Chip>
                      </div>

                      <h3 className="mt-4 font-bold leading-snug text-slate-900">
                        {pick(c.title_ar, c.title_en)}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
                        {pick(c.description_ar, c.description_en)}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <Chip tone="amber">
                          <Trophy className="h-3 w-3" />
                          {c.base_points} {t("common.points")}
                        </Chip>
                        <Chip>
                          <Users className="h-3 w-3" />
                          {participants} {t("comp.participants")}
                        </Chip>
                        {joined && <Chip tone="brand">{t("comp.joined")}</Chip>}
                      </div>

                      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock className="h-3.5 w-3.5" />
                        {status === "active"
                          ? `${t("comp.timeLeft")}: ${timeUntil(c.ends_at, lang)}`
                          : status === "upcoming"
                            ? `${t("comp.starts")}: ${formatDate(c.starts_at, lang)}`
                            : `${t("comp.ends")}: ${formatDate(c.ends_at, lang)}`}
                      </p>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          );
        })
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-900/40 p-4 py-10">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{t("comp.create")}</h3>
              <button onClick={() => setOpen(false)} className="btn-ghost p-2" aria-label="close">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              action={async (fd) => {
                await createCompetition(fd);
                setOpen(false);
                router.refresh();
              }}
              className="space-y-4"
            >
              <div>
                <label className="label" htmlFor="title_ar">
                  العنوان (عربي)
                </label>
                <input id="title_ar" name="title_ar" required className="field" />
              </div>

              <div>
                <label className="label" htmlFor="title_en">
                  Title (English)
                </label>
                <input id="title_en" name="title_en" required className="field" dir="ltr" />
              </div>

              <div>
                <label className="label" htmlFor="description_ar">
                  الوصف
                </label>
                <textarea id="description_ar" name="description_ar" rows={3} className="field resize-none" />
              </div>

              <input type="hidden" name="description_en" value="" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label" htmlFor="base_points">
                    {t("lb.points")}
                  </label>
                  <input
                    id="base_points"
                    name="base_points"
                    type="number"
                    defaultValue={100}
                    min={10}
                    className="field"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="days">
                    {t("comp.timeLeft")}
                  </label>
                  <select id="days" name="days" className="field" defaultValue="7">
                    {[1, 3, 7, 14].map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* The MVP creates a standard HTML card challenge. Custom checks per
                  competition are a fast follow, not a demo blocker. */}
              <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                {t("comp.scoring", { base: 100 })}
              </p>

              <button type="submit" className="btn-primary w-full">
                {t("common.create")}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
