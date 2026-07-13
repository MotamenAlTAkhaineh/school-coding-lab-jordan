"use client";

import { AlertTriangle, BarChart3, Download, TrendingUp } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, PageHeader, PlaceholderNote, ProgressBar, StatCard } from "@/components/ui";
import { downloadCsv } from "@/lib/csv";
import type { ClassStats, SchoolStats } from "@/lib/data/analytics";
import type { Difficulty } from "@/types";

interface LessonRow {
  id: string;
  titleAr: string;
  titleEn: string;
  icon: string;
  position: number;
  difficulty: Difficulty;
  attempted: number;
  passed: number;
  passRate: number;
  avgAttempts: number;
}

export function ReportsView({
  stats,
  classes,
  lessons,
}: {
  stats: SchoolStats;
  classes: ClassStats[];
  lessons: LessonRow[];
}) {
  const { t, pick } = useI18n();

  // "Hardest" = attempted by a real number of students and still failing. A
  // lesson two people tried isn't evidence of anything.
  const hardest = lessons
    .filter((l) => l.attempted >= 3)
    .sort((a, b) => a.passRate - b.passRate)
    .slice(0, 3);

  // A real export, not a placeholder: both tables in one Excel-ready file.
  function exportCsv() {
    const rows: (string | number)[][] = [
      [t("reports.classPerf")],
      [t("common.class"), t("common.teacher"), t("common.students"), `${t("reports.completionRate")} %`, `${t("reports.avgScore")} %`, t("admin.lessonsDone")],
      ...classes.map((c) => [c.name, c.teacherName, c.studentCount, c.avgProgress, c.avgQuiz, c.lessonsCompleted]),
      [],
      [t("reports.lessonPerf")],
      [t("app.nav.lessons"), t("lessons.filterDifficulty"), t("reports.attempts"), `${t("reports.passRate")} %`],
      ...lessons.map((l) => [
        `${l.position}. ${pick(l.titleAr, l.titleEn)}`,
        t(`difficulty.${l.difficulty}`),
        l.attempted,
        l.passRate,
      ]),
    ];
    downloadCsv(`school-coding-lab-report-${new Date().toISOString().slice(0, 10)}.csv`, rows);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("reports.title")}
        subtitle={t("reports.subtitle")}
        action={
          <button className="btn-secondary" onClick={exportCsv}>
            <Download className="h-4 w-4" />
            {t("reports.export")} CSV
          </button>
        }
      />

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label={t("admin.totalStudents")} value={stats.totalStudents} tone="brand" icon={<BarChart3 className="h-5 w-5" />} />
        <StatCard label={t("reports.completionRate")} value={`${stats.avgProgress}%`} tone="emerald" icon={<TrendingUp className="h-5 w-5" />} />
        <StatCard label={t("reports.avgScore")} value={`${stats.avgQuiz}%`} tone="amber" icon={<BarChart3 className="h-5 w-5" />} />
        <StatCard label={t("admin.lessonsDone")} value={stats.lessonsCompleted} tone="violet" icon={<TrendingUp className="h-5 w-5" />} />
      </div>

      {hardest.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/40">
          <CardHeader title={t("reports.hardest")} icon={<AlertTriangle className="h-[18px] w-[18px]" />} />

          <div className="grid gap-3 sm:grid-cols-3">
            {hardest.map((l) => (
              <div key={l.id} className="rounded-xl bg-white p-4 shadow-card">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{l.icon}</span>
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-slate-800">
                    {pick(l.titleAr, l.titleEn)}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{t("reports.passRate")}</span>
                  <Chip tone={l.passRate >= 60 ? "amber" : "rose"}>{l.passRate}%</Chip>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500">{t("reports.attempts")}</span>
                  <span className="font-semibold text-slate-700">{l.avgAttempts}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card>
        <CardHeader title={t("reports.classPerf")} icon={<BarChart3 className="h-[18px] w-[18px]" />} />

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="pb-2 text-start font-medium">{t("common.class")}</th>
                <th className="pb-2 text-start font-medium">{t("common.teacher")}</th>
                <th className="pb-2 text-start font-medium">{t("common.students")}</th>
                <th className="pb-2 text-start font-medium">{t("reports.completionRate")}</th>
                <th className="hidden pb-2 text-start font-medium sm:table-cell">{t("reports.avgScore")}</th>
                <th className="hidden pb-2 text-start font-medium lg:table-cell">{t("admin.lessonsDone")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {classes.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60">
                  <td className="py-3 font-semibold text-slate-800">{c.name}</td>
                  <td className="py-3 text-slate-600">{c.teacherName}</td>
                  <td className="py-3 text-slate-600">{c.studentCount}</td>
                  <td className="py-3">
                    <div className="w-32">
                      <ProgressBar percent={c.avgProgress} showLabel />
                    </div>
                  </td>
                  <td className="hidden py-3 sm:table-cell">
                    <Chip tone={c.avgQuiz >= 70 ? "emerald" : c.avgQuiz > 0 ? "amber" : "slate"}>
                      {c.avgQuiz ? `${c.avgQuiz}%` : "—"}
                    </Chip>
                  </td>
                  <td className="hidden py-3 text-slate-600 lg:table-cell">{c.lessonsCompleted}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <CardHeader title={t("reports.lessonPerf")} icon={<BarChart3 className="h-[18px] w-[18px]" />} />

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="pb-2 text-start font-medium">{t("app.nav.lessons")}</th>
                <th className="pb-2 text-start font-medium">{t("lessons.filterDifficulty")}</th>
                <th className="pb-2 text-start font-medium">{t("reports.attempts")}</th>
                <th className="pb-2 text-start font-medium">{t("reports.passRate")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {lessons.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/60">
                  <td className="py-3">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">{l.icon}</span>
                      <span className="font-medium text-slate-800">
                        {l.position}. {pick(l.titleAr, l.titleEn)}
                      </span>
                    </span>
                  </td>
                  <td className="py-3">
                    <Chip tone={l.difficulty === "beginner" ? "emerald" : "amber"}>
                      {t(`difficulty.${l.difficulty}`)}
                    </Chip>
                  </td>
                  <td className="py-3 text-slate-600">
                    {l.attempted} {l.attempted > 0 && <span className="text-xs text-slate-400">({l.avgAttempts}×)</span>}
                  </td>
                  <td className="py-3">
                    <div className="w-28">
                      <ProgressBar percent={l.passRate} showLabel />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <PlaceholderNote>{t("reports.exportNote")}</PlaceholderNote>
      </Card>
    </div>
  );
}
