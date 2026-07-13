"use client";

import { BarChart3, Download, FileText, GraduationCap, Medal, TrendingUp, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";
import { Card, CardHeader, Chip, PageHeader, PlaceholderNote, ProgressBar, StatCard } from "@/components/ui";
import { downloadCsv } from "@/lib/csv";
import type { School } from "@/types";
import type { ClassStats, SchoolStats } from "@/lib/data/analytics";

interface TopStudent {
  rank: number;
  name: string;
  avatar: string;
  points: number;
  badges: number;
  className: string;
}

export function AdminDashboard({
  school,
  stats,
  classes,
  top,
}: {
  school: School;
  stats: SchoolStats;
  classes: ClassStats[];
  top: TopStudent[];
}) {
  const { t, pick } = useI18n();

  const medals = ["🥇", "🥈", "🥉"];

  function exportReport() {
    downloadCsv(`monthly-report-${new Date().toISOString().slice(0, 7)}.csv`, [
      [pick(school.name_ar, school.name_en)],
      [t("admin.totalStudents"), stats.totalStudents],
      [t("admin.totalTeachers"), stats.totalTeachers],
      [t("admin.activeClasses"), stats.activeClasses],
      [`${t("admin.avgProgress")} %`, stats.avgProgress],
      [`${t("admin.avgQuiz")} %`, stats.avgQuiz],
      [t("admin.lessonsDone"), stats.lessonsCompleted],
      [],
      [t("admin.classPerformance")],
      [t("common.class"), t("common.teacher"), t("common.students"), `${t("common.progress")} %`, `${t("admin.avgQuiz")} %`],
      ...classes.map((c) => [c.name, c.teacherName, c.studentCount, c.avgProgress, c.avgQuiz]),
      [],
      [t("admin.topStudents")],
      [t("lb.rank"), t("lb.student"), t("common.class"), t("lb.points"), t("lb.badges")],
      ...top.map((s) => [s.rank, s.name, s.className, s.points, s.badges]),
    ]);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={t("admin.title")}
        subtitle={`${pick(school.name_ar, school.name_en)} — ${t("admin.subtitle")}`}
        action={
          <button className="btn-secondary" onClick={exportReport}>
            <Download className="h-4 w-4" />
            {t("admin.downloadReport")} (CSV)
          </button>
        }
      />

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label={t("admin.totalStudents")}
          value={stats.totalStudents}
          icon={<GraduationCap className="h-5 w-5" />}
          tone="brand"
        />
        <StatCard
          label={t("admin.totalTeachers")}
          value={stats.totalTeachers}
          icon={<Users className="h-5 w-5" />}
          tone="violet"
        />
        <StatCard
          label={t("admin.activeClasses")}
          value={stats.activeClasses}
          icon={<BarChart3 className="h-5 w-5" />}
          tone="amber"
        />
        <StatCard
          label={t("admin.avgProgress")}
          value={`${stats.avgProgress}%`}
          icon={<TrendingUp className="h-5 w-5" />}
          tone="emerald"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title={t("admin.classPerformance")}
            subtitle={`${t("admin.avgQuiz")}: ${stats.avgQuiz}% · ${t("admin.lessonsDone")}: ${stats.lessonsCompleted}`}
            icon={<BarChart3 className="h-[18px] w-[18px]" />}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs text-slate-400">
                  <th className="pb-2 text-start font-medium">{t("common.class")}</th>
                  <th className="pb-2 text-start font-medium">{t("common.teacher")}</th>
                  <th className="pb-2 text-start font-medium">{t("common.students")}</th>
                  <th className="pb-2 text-start font-medium">{t("common.progress")}</th>
                  <th className="hidden pb-2 text-start font-medium sm:table-cell">{t("admin.avgQuiz")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {classes.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/60">
                    <td className="py-3">
                      <span className="font-semibold text-slate-800">{c.name}</span>
                      <span className="ms-2 text-xs text-slate-400">
                        {t("common.grade")} {c.grade_level}
                      </span>
                    </td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader title={t("admin.topStudents")} icon={<Medal className="h-[18px] w-[18px]" />} />

          <div className="space-y-2">
            {top.map((s) => (
              <div
                key={s.rank}
                className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-brand-200"
              >
                <span className="w-6 shrink-0 text-center text-lg font-bold text-slate-400">
                  {medals[s.rank - 1] ?? s.rank}
                </span>
                <span className="text-xl">{s.avatar}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-800">{s.name}</p>
                  <p className="text-xs text-slate-400">{s.className}</p>
                </div>
                <div className="text-end">
                  <p className="text-sm font-bold text-brand-600">{s.points}</p>
                  <p className="text-xs text-slate-400">🏅 {s.badges}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader title={t("admin.monthlyReport")} icon={<FileText className="h-[18px] w-[18px]" />} />

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: t("reports.completionRate"), value: `${stats.avgProgress}%` },
            { label: t("admin.avgQuiz"), value: `${stats.avgQuiz}%` },
            { label: t("admin.lessonsDone"), value: String(stats.lessonsCompleted) },
          ].map((row) => (
            <div key={row.label} className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">{row.label}</p>
              <p className="mt-1 text-2xl font-bold text-slate-900">{row.value}</p>
            </div>
          ))}
        </div>

        {/* Honest about what isn't built yet. A principal who is told "PDF export
            is coming" trusts the rest of the numbers more, not less. */}
        <PlaceholderNote>{t("admin.monthlyReportNote")}</PlaceholderNote>
      </Card>
    </div>
  );
}
