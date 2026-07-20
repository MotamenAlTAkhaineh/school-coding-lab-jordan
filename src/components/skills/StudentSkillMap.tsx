"use client";

import Link from "next/link";
import { CircleHelp, Dumbbell, Info, Sparkles, Target } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, EmptyState, PageHeader, StatCard } from "@/components/ui";
import { BandChip, MasteryBar, UnprovenTrack, bandOf, evidenceLabel, partition } from "./shared";
import type { SkillRow } from "./shared";
import type { SkillCode } from "@/types";

/**
 * One student's own map.
 *
 * Structure follows the honesty rule: measured skills and unmeasured skills are
 * two separate lists with two separate headings. A single list sorted by score
 * would put "we never taught you this" at the bottom next to "you struggled
 * here", and a 12-year-old reads adjacency as equivalence.
 */
export function StudentSkillMap({ rows, focus }: { rows: SkillRow[]; focus: SkillCode[] }) {
  const { t, pick, dir } = useI18n();
  const { measured, unproven } = partition(rows);

  // "Forward" points at the start edge in Arabic and the end edge in English;
  // a hardcoded arrow would point back out of the page in one of the two.
  const arrow = dir === "rtl" ? "←" : "→";

  const strongCount = measured.filter((r) => bandOf(r.mastery) === "strong").length;
  const focusRows = focus
    .map((code) => rows.find((r) => r.skill === code))
    .filter((r): r is SkillRow => Boolean(r));

  return (
    <div className="space-y-6">
      <PageHeader title={t("sk.title")} subtitle={t("sk.subtitle.student")} />

      <div className="stagger grid gap-4 sm:grid-cols-3">
        <StatCard label={t("sk.you.measured")} value={measured.length} tone="brand" icon={<Target className="h-5 w-5" />} />
        <StatCard label={t("sk.you.strong")} value={strongCount} tone="emerald" icon={<Sparkles className="h-5 w-5" />} />
        {/* Shown as a neutral stat, not a shortfall: it's a queue, not a debt. */}
        <StatCard label={t("sk.you.waiting")} value={unproven.length} tone="violet" icon={<CircleHelp className="h-5 w-5" />} />
      </div>

      {focusRows.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/40">
          <CardHeader title={t("sk.focus.title")} subtitle={t("sk.focus.body")} icon={<Dumbbell className="h-[18px] w-[18px]" />} />

          <div className="grid gap-3 sm:grid-cols-3">
            {focusRows.map((row) => (
              <Link
                key={row.skill}
                href={`/challenges?skill=${row.skill}`}
                className="group rounded-xl bg-white p-4 text-start shadow-card transition hover:-translate-y-0.5 hover:shadow-lift motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{row.icon}</span>
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">
                    {pick(row.name_ar, row.name_en)}
                  </p>
                </div>
                <p className="mt-3 text-xs font-semibold text-amber-700 group-hover:underline">
                  {t("sk.practice.cta")} <span aria-hidden>{arrow}</span>
                </p>
              </Link>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <CardHeader title={t("sk.you.section")} icon={<Target className="h-[18px] w-[18px]" />} />

        {measured.length === 0 ? (
          <EmptyState icon="🗺️" message={t("sk.you.empty")} />
        ) : (
          <ul className="stagger space-y-4">
            {measured.map((row) => {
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
                    <span>{evidenceLabel(t, row.attempts)}</span>
                    {/* The map always offers a next action, never only a verdict. */}
                    {band === "practice" && (
                      <Link href={`/challenges?skill=${row.skill}`} className="font-semibold text-brand-600 hover:underline">
                        {t("sk.practice.cta")} <span aria-hidden>{arrow}</span>
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </Card>

      {unproven.length > 0 && (
        <Card className="border-slate-200 bg-slate-50/60">
          <CardHeader title={t("sk.unproven.section")} subtitle={t("sk.unproven.note")} icon={<CircleHelp className="h-[18px] w-[18px]" />} />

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

      <Card>
        <CardHeader title={t("sk.explainer.title")} icon={<Info className="h-[18px] w-[18px]" />} />

        <p className="text-sm leading-relaxed text-slate-600">{t("sk.explainer.body")}</p>

        <p className="mt-4 text-sm font-semibold text-slate-700">{t("sk.explainer.sources")}</p>
        <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600">
          {["exercises", "quizzes", "challenges"].map((source) => (
            <li key={source} className="flex gap-2">
              <span className="text-slate-300" aria-hidden>•</span>
              <span className="text-start">{t(`sk.explainer.${source}`)}</span>
            </li>
          ))}
        </ul>

        <p className="mt-4 rounded-xl bg-slate-50 px-3 py-2 text-xs leading-relaxed text-slate-500">
          {t("sk.explainer.recency")} {t("sk.explainer.unproven")}
        </p>
      </Card>
    </div>
  );
}
