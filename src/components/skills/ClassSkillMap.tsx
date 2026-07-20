"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleHelp, Info, Layers, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { BandChip, MasteryBar, UnprovenTrack, bandOf, partition, studentsLabel } from "./shared";
import type { SkillRow } from "./shared";

export interface ClassSkillMapData {
  id: string;
  name: string;
  studentCount: number;
  /** One row per skill, already averaged across students who have evidence. */
  rows: (SkillRow & { students: number })[];
}

/**
 * The teacher's "what do I reteach on Sunday?" view.
 *
 * Sorted weakest first rather than in curriculum order, because a map read
 * top-to-bottom should hand over the priority list without the teacher having
 * to scan for it. Skills with no evidence anywhere in the class are pulled out
 * entirely: shown inline they'd sort to the very top and turn "not taught yet"
 * into the loudest crisis on the screen.
 */
export function ClassSkillMap({ classes }: { classes: ClassSkillMapData[] }) {
  const { t, dir, pick } = useI18n();
  const [activeId, setActiveId] = useState(classes[0]?.id ?? "");
  const arrow = dir === "rtl" ? "←" : "→";

  const active = classes.find((c) => c.id === activeId) ?? classes[0];

  if (!active) {
    return (
      <div className="space-y-6">
        <PageHeader title={t("sk.title")} subtitle={t("sk.subtitle.staff")} />
        <Card>
          <EmptyState icon="🏫" message={t("sk.class.noClasses")} />
        </Card>
      </div>
    );
  }

  const { measured, unproven } = partition(active.rows);
  const weakestFirst = [...measured].sort((a, b) => a.mastery - b.mastery);
  const needsWork = weakestFirst.filter((r) => bandOf(r.mastery) === "practice").length;
  const avg = measured.length
    ? Math.round(measured.reduce((sum, r) => sum + r.mastery, 0) / measured.length)
    : 0;

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("sk.title")}
        subtitle={t("sk.subtitle.staff")}
        action={
          classes.length > 1 ? (
            <label className="flex items-center gap-2 text-sm">
              <span className="text-slate-500">{t("sk.class.pick")}</span>
              <select className="field w-auto" value={active.id} onChange={(e) => setActiveId(e.target.value)}>
                {classes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          ) : undefined
        }
      />

      <div className="stagger grid gap-4 sm:grid-cols-3">
        <StatCard label={t("common.students")} value={active.studentCount} tone="brand" icon={<Layers className="h-5 w-5" />} />
        <StatCard label={t("sk.class.avg")} value={measured.length ? `${avg}%` : "—"} tone="emerald" icon={<Target className="h-5 w-5" />} />
        <StatCard label={t("sk.class.needsWork")} value={needsWork} tone="amber" icon={<Info className="h-5 w-5" />} />
      </div>

      <Card>
        <CardHeader title={t("sk.class.section")} subtitle={t("sk.class.sectionNote")} icon={<Target className="h-[18px] w-[18px]" />} />

        {active.studentCount === 0 ? (
          <EmptyState icon="🪑" message={t("sk.class.empty")} />
        ) : measured.length === 0 ? (
          <EmptyState icon="🗺️" message={t("sk.class.noEvidence")} />
        ) : (
          <>
            <ul className="stagger space-y-4">
              {weakestFirst.map((row) => {
                const band = bandOf(row.mastery);

                return (
                  <li key={row.skill} className="rounded-xl border border-slate-100 p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xl" aria-hidden>{row.icon}</span>
                      <span className="min-w-0 flex-1 truncate text-start font-semibold text-slate-800">
                        {pick(row.name_ar, row.name_en)}
                      </span>
                      <BandChip mastery={row.mastery} label={t(`sk.band.${band}`)} />
                    </div>

                    <MasteryBar className="mt-3" mastery={row.mastery} label={t(`sk.band.${band}`)} />

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{studentsLabel(t, row.students)}</span>
                      {/* The diagnosis hands off to the thing that fixes it. */}
                      {band === "practice" && (
                        <Link
                          href={`/copilot?skill=${row.skill}&class=${active.id}`}
                          className="font-semibold text-brand-600 hover:underline"
                        >
                          {t("sk.class.planCta")} <span aria-hidden>{arrow}</span>
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>

            <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">
              {t("sk.class.coverageNote")}
            </p>
          </>
        )}
      </Card>

      {unproven.length > 0 && (
        <Card className="border-slate-200 bg-slate-50/60">
          <CardHeader title={t("sk.class.untaught")} subtitle={t("sk.class.untaughtNote")} icon={<CircleHelp className="h-[18px] w-[18px]" />} />

          <ul className="grid gap-3 sm:grid-cols-2">
            {unproven.map((row) => (
              <li key={row.skill} className="rounded-xl border border-dashed border-slate-300 bg-white/70 p-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl opacity-60" aria-hidden>{row.icon}</span>
                  <span className="min-w-0 flex-1 truncate text-start font-medium text-slate-600">
                    {pick(row.name_ar, row.name_en)}
                  </span>
                </div>
                <UnprovenTrack label={t("sk.band.unproven")} />
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
